# -*- coding: utf-8 -*-
"""Dynamic style for the YouTube videos (video.json "style": "motion"), chosen by build.py automatically.

Why: the owner rejected the slide style (too static, too many words). Here every beat is a shot of at most ~6 s, with
constant motion (moving background, Ken Burns on photos, words that pop in with the voice, diagrams that build one box
per beat, count-ups), a large persistent logo, section markers and a progress bar. Frames are drawn by
templates/motion.html at their exact time and piped into ffmpeg by lib/motion.js (no frame files on disk).

Script format: video.json scenes {id, kind: intro|hero|big|stats|cards|chain|end, sec (section index), photo, goat,
at, mode, kb}; <lang>.json scenes {say: [...], kw: [...] (one short keyword line per beat for hero/big), title,
items, kicker, ch (YouTube chapter title starting at this scene)}, plus "sections": [labels].
"""
import json
import os
import shutil
import time

import build
from build import HERE, OUT, FPS, run, jsave, plain, fr, NODE_PATH
import tts

MAX_SHOT = 6.0  # owner rule: no shot longer than ~6 s without a change


class MotionBuild(build.Build):
    LEAD0, LEAD, TAIL, TAIL_LAST = 0.25, 0.08, 0.22, 0.45

    def scenes(self):
        out = []
        secs = self.L.get('sections')
        for S in self.V['scenes']:
            T = dict(self.L['scenes'].get(S['id']) or {})
            spec = {**S, **{k: v for k, v in T.items() if k not in ('say',)}}
            spec['secs'], spec['sec'] = secs, S.get('sec', -1)
            if S['kind'] == 'end':
                w = self.C['w']
                spec.update({'title': w['title'].replace('<em>', '*').replace('</em>', '*'), 'url': w['url'],
                             'verified': w.get('verifiedShort'), 'note': self.U['disclaimer'],
                             'stores': [w['appStore'], w['googlePlay']] if self.C['live'] else None})
                if w.get('what') and w.get('benefits'):  # 3-beat ending: what it is, the product, the CTA
                    spec.update({'what': w['what'], 'benefits': w['benefits'], 'shots': w['shots']})
                    T['say'] = [w['voWhat'], w['voBenefits'], self.C['vo']]
                else:
                    T['say'] = [self.C['vo']]
            elif out and out[-1][0]['kind'] == 'intro' and self.C and self.C['w'].get('lower'):
                spec['lower'] = self.C['w']['lower']  # 2-s lower third right after the hook: who is speaking
            out.append((spec, T.get('say') or ['']))
        return out

    def plan(self):
        plan, t = [], 0.0
        for si, (spec, say) in enumerate(self.scenes()):
            beats = []
            for bi, text in enumerate(say):
                lead = self.LEAD0 if bi == 0 else self.LEAD
                a = self.beat_audio(text)
                speech = len(a) / tts.SR if a is not None else (self.reading_time(text) if text.strip() else 1.2)
                tail = self.TAIL_LAST if bi == len(say) - 1 else self.TAIL
                if spec['kind'] == 'end':  # closing: tight (owner: about 8-10 s), hold the CTA a moment
                    lead, tail = (0.1, 0.12) if bi < len(say) - 1 else (0.1, 0.9)
                elif spec['kind'] == 'intro' and bi == len(say) - 1:
                    tail += 0.8
                L = fr(lead + speech + tail)
                if L > MAX_SHOT and spec['kind'] != 'end' and self.frames_only is None:
                    raise SystemExit(f'{self.vid}: shot {spec["id"]}#{bi} lasts {L:.1f}s > {MAX_SHOT}s: split the line\n  {text}')
                beats.append({'text': text, 'audio': a, 'lead': lead, 'speech': speech, 'len': L, 'start': t})
                t += L
            plan.append({'spec': spec, 'beats': beats, 'start': plan[-1]['end'] if plan else 0.0, 'end': t})
        self.total = t
        return plan

    def chapters(self, plan):
        ch = [(0.0, self.U['intro'])]
        for sc in plan:
            if sc['spec'].get('ch'):
                ch.append((sc['start'], plain(sc['spec']['ch'])))
            if sc['spec']['kind'] == 'end':
                ch.append((sc['start'], self.U['outro']))
        # YouTube ignores chapters shorter than 10 s: merge them (a short first chapter takes the next one's title)
        bounds = [c[0] for c in ch[1:]] + [self.total]
        out = []
        for (t, title), end in zip(ch, bounds):
            if out and end - t < 10:
                continue
            if not out and end - t < 10 and len(ch) > 1:
                ch[1] = (0.0, ch[1][1])
                continue
            out.append((t, title))
        while len(out) > 1 and self.total - out[-1][0] < 10:
            out.pop()
        return out

    def job(self, plan):
        beats, kbs, frames_done = [], ['kb1', 'kb2', 'kb3'], 0
        for si, sc in enumerate(plan):
            S = sc['spec']
            for bi, b in enumerate(sc['beats']):
                spec = dict(S)
                kw = S.get('kw') or []
                spec.update({'lang': self.lang, 'accent': self.V.get('accent'), 'step': bi,
                             'kw': kw[bi] if bi < len(kw) else (kw[-1] if kw else ''),
                             'sd': round(sc['end'] - sc['start'] + 0.5, 2), 'kb': S.get('kb') or kbs[si % 3],
                             'credit': self.credit(S['photo']) if S.get('photo') else None})
                end_f = round((b['start'] + b['len']) * FPS)
                n = end_f - frames_done
                frames_done = end_f
                beats.append({'spec': spec, 'frames': n, 't0': b['start'], 'ts0': b['start'] - sc['start'], 'peek': min(1.4, b['len'] - 0.1)})
        return beats

    def photos_used(self):
        seen = [s['photo'] for s in self.V['scenes'] if s.get('photo')]
        th = self.V.get('thumb', {}).get('photo')
        return list(dict.fromkeys(seen + ([th] if th else [])))

    def render_video(self, plan, out, only=None, stills=None):
        page = os.path.join(build.WORK, 'motion.html')
        with open(os.path.join(HERE, 'templates/motion.html'), encoding='utf8') as f:
            s = f.read()
        with open(page, 'w', encoding='utf8') as f:
            f.write(s.replace('FONTDIR', 'file://' + build.FONTS).replace('ROOTDIR', 'file://' + build.REPO))
        jp = os.path.join(self.wd, 'job.json')
        jsave(jp, {'page': page, 'fps': FPS, 'out': out, 'total': self.total, 'beats': self.job(plan), 'only': only, 'stills': stills})
        r = run(['node', os.path.join(HERE, 'lib/motion.js'), jp], env={**os.environ, 'NODE_PATH': NODE_PATH})
        if 'OVERFLOW' in r.stdout:
            print(r.stdout.strip())

    def run(self):
        t0 = time.time()
        plan = self.plan()
        od = os.path.join(OUT, self.lang)
        mp4 = os.path.join(od, f'{self.vid}.mp4')
        if self.frames_only is not None:
            st = os.path.join(self.wd, 'stills')
            os.makedirs(st, exist_ok=True)
            n = sum(len(sc['beats']) for sc in plan)
            self.render_video(plan, None, only=[i for i in self.frames_only if i < n] or list(range(n)), stills=st)
            print('stills in', st, f'| total {self.total:.1f}s')
            return
        self.meta(plan, mp4, os.path.join(HERE, 'thumbs', self.lang, f'{self.vid}.jpg'))  # fail early
        if self.meta_only:
            return self.finish(plan, od, mp4, t0)
        vonly = os.path.join(self.wd, 'video.mp4')
        self.render_video(plan, vonly)
        aud = self.audio(plan)
        os.makedirs(od, exist_ok=True)
        tmp = mp4[:-4] + '.part.mp4'
        run(['ffmpeg', '-y', '-loglevel', 'error', '-i', vonly, '-i', aud, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
             '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-shortest', tmp])
        os.replace(tmp, mp4)
        self.finish(plan, od, mp4, t0)
