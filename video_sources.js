/**
 * Источники видео — YouTube.
 *
 * Плейлисты:
 *   52 на 9  — https://www.youtube.com/playlist?list=PLOnQEYIgXBbg-yMFeeDTAH9ErUv6dQmEr
 *   Массаж   — https://www.youtube.com/playlist?list=PLOnQEYIgXBbhjXjPa_pgImtf2ujHhTkzU
 *   9 MOON   — https://www.youtube.com/playlist?list=PLOnQEYIgXBbhINA8GCzJWQQ9fRt5VbZpC
 *
 * Ключ = путь как в приложении (massage_data.js, moons_data.js, app.js).
 * Значение = ID ролика на YouTube (то, что после v= в ссылке watch?v=XXXXXXXXXXX).
 *
 * Сам плеер — в youtube_player.js.
 */
const YOUTUBE_IDS = {
  // ===== 52 на 9 (карты) =====
  'Медиа_52_на_9/РАЗБОР ТЕХНИКИ КАРТ 1-3.mp4': 'qfkpshExhDA',
  'Медиа_52_на_9/РАЗБОР ТЕХНИКИ КАРТ 4-6.mp4': 'k1CdHPlIGVc',
  'Медиа_52_на_9/РАЗБОР ТЕХНИКИ КАРТ 7-9.mp4': '_gFkQM6rRWE',
  'Медиа_52_на_9/РАЗБОР ТЕХНИКИ КАРТ J-Q.mp4': 'KBGsEqErcWU',
  'Медиа_52_на_9/РАЗБОР ТЕХНИКИ КАРТ K-A.mp4': '0RBK1grBsy0',
  'Медиа_52_на_9/ТЕХНИКА БЕЗОПАСНОСТИ.mp4': 'A2b6S_iQNmg',

  // ===== 9 MOON =====
  '9 MOON/[SW.BAND] 00Что такое 9 MOON.mp4': 'EUpm9rGClPQ',
  '9 MOON/[SW.BAND] 1-ая Луна.mp4': '76MFlBgdNlg',
  '9 MOON/[SW.BAND] 2-ая Луна.mp4': 'zI7paJ8hsJw',
  '9 MOON/[SW.BAND] 3-ая Луна.mp4': 'j2UJ2bMSMDY',
  '9 MOON/[SW.BAND] 4-ая Луна.mp4': '-SD_SETkovg',
  '9 MOON/[SW.BAND] 5-ая Луна.mp4': 'Xe6RjprK45U',
  '9 MOON/[SW.BAND] 6-ая Луна.mp4': 'kVDfYIKm5lQ',
  '9 MOON/[SW.BAND] 7-ая Луна.mp4': 'VgW634LDpvc',
  '9 MOON/[SW.BAND] 8-ая Луна.mp4': 'aIdxU0osVg0',
  '9 MOON/[SW.BAND] 9-ая Луна.mp4': 'plJ4SQVa4fo',

  // ===== Массаж =====
  'Массаж/1 САМОТЫК - НАЧАЛО.mp4': '8UGrqbXTzy0',
  'Массаж/2 СТОПЫ (ЧАСТЬ1).mp4': 'mURGmyO07-w',
  'Массаж/3 СТОПЫ (ЧАСТЬ 2).mp4': 'N0wOBF_NWZc',
  'Массаж/4 ГОЛЕНЬ (часть 1).mp4': 'pM_LmrCq7fU',
  'Массаж/5 ГОЛЕНЬ (часть 2).mp4': '8yUgcJJGE5g',
  'Массаж/6 КОЛЕНИ.mp4': 'ZmnqPD0G7y0',
  'Массаж/7 БЁДРА.mp4': 'ub7Vg5PtYbE',
  'Массаж/8 ЗАНИМАТЕЛЬНАЯ АНАТОМИЯ 1.mp4': 'j-6w4mIzR5I',
  'Массаж/9 ЗАНИМАТЕЛЬНАЯ АНАТОМИЯ 2.mp4': 'dUV2JBRT2_E',
  'Массаж/10 ТАЗ И ЯГОДИЦЫ.mp4': 'fkziZnDMKWc',
  'Массаж/11 ПОЯСНИЦА И ЖИВОТ.mp4': 's5X9T_Ndb98',
  'Массаж/12 СПИНА И ЖИВОТ.mp4': 'fmAIjKiWTs8',
  'Массаж/13 РЁБРА И ГРУДЬ.mp4': 'oUnJ1fmT81o',
  'Массаж/14 ПЛЕЧИ И ЛОПАТКИ.mp4': 'yNlSJD1FG70',
  'Массаж/15 АНАТОМИЯ ПОЗВОНОЧНИКА 1.mp4': 'lJKIyhH2I0s',
  'Массаж/16 АНАТОМИЯ ПОЗВОНОЧНИКА 2.mp4': 'WnjDY6381nk',
  'Массаж/17 АНАТОМИЯ ПОЗВОНОЧНИКА 3.mp4': 'YGbPF7h220M',
  'Массаж/18 ПОЗВОНОЧНИК И ШЕЯ.mp4': '0KQz74EeIA8',
  'Массаж/19 ШЕЯ.mp4': '-TsOJaN8_oM',
  'Массаж/20 АНАТОМИЯ ШЕИ.mp4': 'mLJAVmAX464',
  'Массаж/21 РУКИ 1.mp4': 'kySU4CvYRIg',
  'Массаж/22 РУКИ 2.mp4': 'BPqZR3dt3Kw',
  'Массаж/23 ГОЛОВА 1.mp4': 'pSpjX-W0A4E',
  'Массаж/24 ГОЛОВА 2.mp4': 'rMqKJ6bc3ro',
  'Массаж/25 ПОДВЕДЁМ ИТОГИ. ФИНАЛ.mp4': '0NhKCUFdY8I'
};

/** ID ролика на YouTube по пути из данных приложения (или '') */
function getYouTubeId(relativePath) {
  const id = YOUTUBE_IDS[relativePath];
  return id && String(id).trim() ? String(id).trim() : '';
}

/** Ссылка на ролик на самом YouTube (для запасной ссылки «Открыть на YouTube») */
function youTubeWatchUrl(relativePath, startSec) {
  const id = getYouTubeId(relativePath);
  if (!id) return '';
  const t = startSec > 0 ? `&t=${Math.floor(startSec)}s` : '';
  return `https://www.youtube.com/watch?v=${id}${t}`;
}

/** Путь к локальному файлу (используется только для картинок) */
function localMediaUrl(relativePath) {
  return relativePath.split('/').map(encodeURIComponent).join('/');
}

/** URL для <img> — картинки лежат рядом с сайтом */
function resolveMediaUrl(relativePath) {
  if (!relativePath) return '';
  return localMediaUrl(relativePath);
}

function countFilledYouTubeIds() {
  return Object.values(YOUTUBE_IDS).filter((v) => v && String(v).trim()).length;
}

function countTotalYouTubeSlots() {
  return Object.keys(YOUTUBE_IDS).length;
}
