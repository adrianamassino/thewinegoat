#!/usr/bin/env python3
"""
The Wine Goat — automatic Instagram publishing (runs on GitHub Actions, no computer needed).

Reads tools/social/publish/queue.json:
  [{"id": "en-lessons01-01", "account": "the.winegoat", "video": "social/instagram/lessons-01/reels/x.mp4",
    "caption": "...", "not_before": "2026-12-01T11:30:00Z"}, ...]
and tools/social/publish/posted.json (ids already published, with media id and time).

Each run publishes, for every Instagram account the token can reach, at most ONE due item
(not_before <= now, not yet posted), oldest first. Three scheduled runs a day = up to 3 posts/day/account.

Token: the GitHub secret META_SYSTEM_TOKEN (a Meta Business "system user" token with
instagram_basic, instagram_content_publish, pages_show_list, pages_read_engagement, business_management).
The token is never printed. Without it the script only validates the queue (dry run).
"""
import json, os, sys, time, datetime, urllib.request, urllib.parse

GRAPH = "https://graph.facebook.com/v21.0"
SITE = os.environ.get("TWG_SITE", "https://thewinegoat.com")
ROOT = os.path.dirname(os.path.abspath(__file__))
QUEUE = os.path.join(ROOT, "queue.json")
POSTED = os.path.join(ROOT, "posted.json")
TOKEN = os.environ.get("META_SYSTEM_TOKEN", "").strip()
DRY = not TOKEN or os.environ.get("DRY_RUN") == "1"


def api(method, path, params=None):
    params = dict(params or {})
    params["access_token"] = TOKEN
    data = None
    url = f"{GRAPH}/{path}"
    if method == "GET":
        url += "?" + urllib.parse.urlencode(params)
    else:
        data = urllib.parse.urlencode(params).encode()
    req = urllib.request.Request(url, data=data, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf8", "replace").replace(TOKEN, "***") if TOKEN else ""
        raise RuntimeError(f"Graph API {method} {path.split('?')[0]} -> HTTP {e.code}: {body[:500]}")


def accounts():
    """username -> instagram business account id, for every IG account linked to a Page the token sees."""
    out, url = {}, "me/accounts"
    params = {"fields": "instagram_business_account{id,username}", "limit": 100}
    res = api("GET", url, params)
    while True:
        for page in res.get("data", []):
            ig = page.get("instagram_business_account")
            if ig and ig.get("username"):
                out[ig["username"].lower()] = ig["id"]
        nxt = res.get("paging", {}).get("next")
        if not nxt:
            break
        with urllib.request.urlopen(nxt, timeout=60) as r:
            res = json.load(r)
    return out


def publish(ig_id, video_url, caption):
    c = api("POST", f"{ig_id}/media", {"media_type": "REELS", "video_url": video_url,
                                        "caption": caption, "share_to_feed": "true"})
    cid = c["id"]
    for _ in range(60):  # up to ~10 min of processing
        time.sleep(10)
        st = api("GET", cid, {"fields": "status_code,status"})
        if st.get("status_code") == "FINISHED":
            break
        if st.get("status_code") in ("ERROR", "EXPIRED"):
            raise RuntimeError(f"container {st.get('status_code')}: {st.get('status')}")
    else:
        raise RuntimeError("container not ready after 10 minutes")
    return api("POST", f"{ig_id}/media_publish", {"creation_id": cid})["id"]


def main():
    queue = json.load(open(QUEUE, encoding="utf8"))
    posted = json.load(open(POSTED, encoding="utf8")) if os.path.exists(POSTED) else {}
    now = datetime.datetime.now(datetime.timezone.utc)
    problems = 0
    for it in queue:
        for k in ("id", "account", "video", "caption", "not_before"):
            if not it.get(k):
                print(f"queue item missing {k}: {it.get('id')}"); problems += 1
        if len(it.get("caption", "")) > 2200:
            print(f"caption too long ({len(it['caption'])}): {it['id']}"); problems += 1
        if not os.path.exists(os.path.join(ROOT, "..", "..", "..", it.get("video", ""))):
            print(f"video file missing in repo: {it.get('video')}"); problems += 1
    if problems:
        print(f"{problems} problem(s) in the queue"); sys.exit(1)

    due = {}
    for it in sorted(queue, key=lambda x: x["not_before"]):
        if it["id"] in posted:
            continue
        nb = datetime.datetime.fromisoformat(it["not_before"].replace("Z", "+00:00"))
        if nb <= now and it["account"].lower() not in due:
            due[it["account"].lower()] = it
    print(f"{len(queue)} queued, {len(posted)} posted, {len(due)} due now: {', '.join(due) or '-'}")
    if DRY:
        print("dry run (no token or DRY_RUN=1): nothing published")
        return

    ids = accounts()
    print("accounts reachable:", ", ".join(sorted(ids)) or "none")
    failed = 0
    for acc, it in due.items():
        if acc not in ids:
            print(f"skip {it['id']}: account @{acc} not reachable with this token"); continue
        url = f"{SITE}/{urllib.parse.quote(it['video'])}"
        try:
            mid = publish(ids[acc], url, it["caption"])
            posted[it["id"]] = {"media_id": mid, "account": acc, "at": now.isoformat(timespec="seconds")}
            print(f"published {it['id']} on @{acc}")
        except Exception as e:
            failed += 1
            print(f"FAILED {it['id']} on @{acc}: {e}")
        json.dump(posted, open(POSTED, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
