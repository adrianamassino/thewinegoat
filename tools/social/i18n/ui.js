// Template UI strings per language for the localised Instagram builds (render.js setLang()).
// Badges: course + level in the local language, as on the site pages of each language (/de/, /nl/ say "Level").
'use strict';
const HEAD = '<link rel="stylesheet" href="tools/social/i18n/fonts.css"><script src="tools/social/i18n/fit.js"></script>';

const UI = {
  it: { handle: '@thewinegoat.it', swipe: 'Scorri', cta: 'Allenati gratis su thewinegoat.com', mistake: 'Errore', myth: 'Mito', fact: 'Realtà',
    weak: 'Risposta debole', strong: 'Risposta forte', photo: 'Foto', aOrB: 'A o B?', vote: 'Vota, poi tocca per la risposta', answer: 'La risposta',
    watch: 'Guarda', level: 'Livello', course: { wine: 'Vino', spirits: 'Distillati', sake: 'Sake', beer: 'Birra' } },
  fr: { handle: '@thewinegoat.fr', swipe: 'Glissez', cta: 'Entraînez-vous gratuitement sur thewinegoat.com', mistake: 'Erreur', myth: 'Mythe', fact: 'Réalité',
    weak: 'Réponse faible', strong: 'Bonne réponse', photo: 'Photo', aOrB: 'A ou B ?', vote: 'Votez, puis touchez pour la réponse', answer: 'La réponse',
    watch: 'Regarder', level: 'Niveau', course: { wine: 'Vin', spirits: 'Spiritueux', sake: 'Saké', beer: 'Bière' } },
  de: { handle: '@thewinegoat.de', swipe: 'Wischen', cta: 'Kostenlos üben auf thewinegoat.com', mistake: 'Fehler', myth: 'Mythos', fact: 'Fakt',
    weak: 'Schwache Antwort', strong: 'Starke Antwort', photo: 'Foto', aOrB: 'A oder B?', vote: 'Abstimmen, dann tippen für die Antwort', answer: 'Die Antwort',
    watch: 'Ansehen', level: 'Level', course: { wine: 'Wein', spirits: 'Spirituosen', sake: 'Sake', beer: 'Bier' } },
  ru: { handle: '@thewinegoat.ru', swipe: 'Листайте', cta: 'Тренируйтесь бесплатно на thewinegoat.com', mistake: 'Ошибка', myth: 'Миф', fact: 'Факт',
    weak: 'Слабый ответ', strong: 'Сильный ответ', photo: 'Фото', aOrB: 'A или B?', vote: 'Голосуйте, затем нажмите для ответа', answer: 'Ответ',
    watch: 'Смотреть', level: 'Уровень', course: { wine: 'Вино', spirits: 'Крепкие напитки', sake: 'Саке', beer: 'Пиво' } },
  pl: { handle: '@thewinegoat.pl', swipe: 'Przesuń', cta: 'Ćwicz za darmo na thewinegoat.com', mistake: 'Błąd', myth: 'Mit', fact: 'Fakt',
    weak: 'Słaba odpowiedź', strong: 'Mocna odpowiedź', photo: 'Zdjęcie', aOrB: 'A czy B?', vote: 'Zagłosuj, potem stuknij po odpowiedź', answer: 'Odpowiedź',
    watch: 'Obejrzyj', level: 'Poziom', course: { wine: 'Wino', spirits: 'Alkohole mocne', sake: 'Sake', beer: 'Piwo' } },
  es: { handle: '@thewinegoat.es', swipe: 'Desliza', cta: 'Practica gratis en thewinegoat.com', mistake: 'Error', myth: 'Mito', fact: 'Realidad',
    weak: 'Respuesta floja', strong: 'Respuesta sólida', photo: 'Foto', aOrB: '¿A o B?', vote: 'Vota y toca para ver la respuesta', answer: 'La respuesta',
    watch: 'Mira', level: 'Nivel', course: { wine: 'Vino', spirits: 'Destilados', sake: 'Sake', beer: 'Cerveza' } },
  'es-ar': { handle: '@thewinegoat.ar', swipe: 'Deslizá', cta: 'Practicá gratis en thewinegoat.com', mistake: 'Error', myth: 'Mito', fact: 'Realidad',
    weak: 'Respuesta floja', strong: 'Respuesta sólida', photo: 'Foto', aOrB: '¿A o B?', vote: 'Votá y tocá para ver la respuesta', answer: 'La respuesta',
    watch: 'Mirá', level: 'Nivel', course: { wine: 'Vino', spirits: 'Destilados', sake: 'Sake', beer: 'Cerveza' } },
  'pt-br': { handle: '@thewinegoat.br', swipe: 'Arraste', cta: 'Pratique grátis em thewinegoat.com', mistake: 'Erro', myth: 'Mito', fact: 'Fato',
    weak: 'Resposta fraca', strong: 'Resposta forte', photo: 'Foto', aOrB: 'A ou B?', vote: 'Vote e toque para ver a resposta', answer: 'A resposta',
    watch: 'Assista', level: 'Nível', course: { wine: 'Vinho', spirits: 'Destilados', sake: 'Saquê', beer: 'Cerveja' } },
  nl: { handle: '@thewinegoat.nl', swipe: 'Swipe', cta: 'Oefen gratis op thewinegoat.com', mistake: 'Fout', myth: 'Mythe', fact: 'Feit',
    weak: 'Zwak antwoord', strong: 'Sterk antwoord', photo: 'Foto', aOrB: 'A of B?', vote: 'Stem en tik voor het antwoord', answer: 'Het antwoord',
    watch: 'Bekijk', level: 'Level', course: { wine: 'Wijn', spirits: 'Spirits', sake: 'Sake', beer: 'Bier' } },
  pt: { handle: '@thewinegoat.pt', swipe: 'Deslize', cta: 'Pratique grátis em thewinegoat.com', mistake: 'Erro', myth: 'Mito', fact: 'Facto',
    weak: 'Resposta fraca', strong: 'Resposta forte', photo: 'Foto', aOrB: 'A ou B?', vote: 'Vote e toque para ver a resposta', answer: 'A resposta',
    watch: 'Ver', level: 'Nível', course: { wine: 'Vinho', spirits: 'Destilados', sake: 'Saké', beer: 'Cerveja' } },
  el: { handle: '@thewinegoat.gr', swipe: 'Σύρετε', cta: 'Εξασκηθείτε δωρεάν στο thewinegoat.com', mistake: 'Λάθος', myth: 'Μύθος', fact: 'Γεγονός',
    weak: 'Αδύναμη απάντηση', strong: 'Δυνατή απάντηση', photo: 'Φωτογραφία', aOrB: 'Α ή Β;', vote: 'Ψηφίστε και πατήστε για την απάντηση', answer: 'Η απάντηση',
    watch: 'Δείτε', level: 'Επίπεδο', course: { wine: 'Κρασί', spirits: 'Αποστάγματα', sake: 'Σάκε', beer: 'Μπίρα' } },
  tr: { handle: '@thewinegoat.tr', swipe: 'Kaydır', cta: 'thewinegoat.com’da ücretsiz çalış', mistake: 'Hata', myth: 'Efsane', fact: 'Gerçek',
    weak: 'Zayıf cevap', strong: 'Güçlü cevap', photo: 'Fotoğraf', aOrB: 'A mı B mi?', vote: 'Oy ver, cevap için dokun', answer: 'Cevap',
    watch: 'İzle', level: 'Seviye', course: { wine: 'Şarap', spirits: 'Distile içkiler', sake: 'Sake', beer: 'Bira' } },
  ja: { handle: '@thewinegoat.jp', swipe: 'スワイプ', cta: 'thewinegoat.comで無料で練習', mistake: 'ミス', myth: '誤解', fact: '事実',
    weak: '弱い答え', strong: '強い答え', photo: '写真', aOrB: 'AかBか?', vote: '投票してタップで答え', answer: '答え',
    watch: '見る', level: 'レベル', course: { wine: 'ワイン', spirits: 'スピリッツ', sake: '日本酒', beer: 'ビール' } },
  ko: { handle: '@thewinegoat.kr', swipe: '넘겨보기', cta: 'thewinegoat.com에서 무료로 연습하세요', mistake: '실수', myth: '오해', fact: '사실',
    weak: '약한 답', strong: '좋은 답', photo: '사진', aOrB: 'A 아니면 B?', vote: '투표하고 탭해서 정답 확인', answer: '정답',
    watch: '보기', level: '레벨', course: { wine: '와인', spirits: '증류주', sake: '사케', beer: '맥주' } },
  'zh-hant': { handle: '@thewinegoat.tw', swipe: '滑動', cta: '到 thewinegoat.com 免費練習', mistake: '錯誤', myth: '迷思', fact: '事實',
    weak: '較弱的答案', strong: '較好的答案', photo: '照片', aOrB: 'A 還是 B?', vote: '投票後點一下看答案', answer: '答案',
    watch: '觀看', level: '級', badge: (c, l) => `${({ wine: '葡萄酒', spirits: '烈酒', sake: '清酒', beer: '啤酒' })[c]} · 第 ${l} 級`, course: { wine: '葡萄酒', spirits: '烈酒', sake: '清酒', beer: '啤酒' } },
  th: { handle: '@thewinegoat.th', swipe: 'ปัดดู', cta: 'ฝึกฟรีที่ thewinegoat.com', mistake: 'ข้อผิดพลาด', myth: 'ความเชื่อผิด', fact: 'ความจริง',
    weak: 'คำตอบที่อ่อน', strong: 'คำตอบที่ดี', photo: 'ภาพ', aOrB: 'A หรือ B?', vote: 'โหวตแล้วแตะดูคำตอบ', answer: 'คำตอบ',
    watch: 'ดู', level: 'ระดับ', course: { wine: 'ไวน์', spirits: 'สุรากลั่น', sake: 'สาเก', beer: 'เบียร์' } },
};
// html lang attribute (hyphenation, quotes) and the site path of each language (README bio link)
const HTML_LANG = { it: 'it', fr: 'fr', de: 'de', ru: 'ru', pl: 'pl', es: 'es', 'es-ar': 'es-AR', 'pt-br': 'pt-BR', nl: 'nl', pt: 'pt-PT', el: 'el', tr: 'tr', ja: 'ja', ko: 'ko', 'zh-hant': 'zh-Hant', th: 'th' };

module.exports = function ui(lang) {
  const t = UI[lang];
  if (!t) throw new Error(`no UI strings for language ${lang} (have: ${Object.keys(UI).join(', ')})`);
  return { ...t, lang: HTML_LANG[lang], head: HEAD };
};
module.exports.LANGS = Object.keys(UI);
