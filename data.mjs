// Content for tomokoshibata.com redesign sample. Source: existing site (JP/EN), reorganized.
// Every item is {ja, en}. New English copy avoids hyphens and dashes (official names excepted).

export const SITE = {
  repoBase: 'https://silverfoxproductionatl-rgb.github.io/tomoko-shibata/',
  orig: 'http://www.tomokoshibata.com',
  tel: '03-3723-1723',
  telHref: '+81337231723',
  mail: 'info@tspi.co.jp',
  store: 'https://tsproject-international.square.site/',
  tspi: 'https://www.tspi.co.jp/',
  blog: 'http://ameblo.jp/tomokoshibata/',
};

const SRC = 'http://www.tomokoshibata.com';
const TSPI = 'http://www.tspi.co.jp/files/schedule/';

// local file name -> source url (mirrored by scripts/fetch-assets.mjs at deploy time)
export const ASSETS = {};
const asset = (name, url, alt) => { ASSETS[name] = { url, alt: alt || null }; return 'assets/img/' + name; };

export const HERO = [
  { f: 'hero-1.jpg', n: 3, pos: '41% 50%' },
  { f: 'hero-2.jpg', n: 2, pos: '50% 50%' },
  { f: 'hero-3.jpg', n: 5, pos: '42% 50%' },
  { f: 'hero-4.jpg', n: 8, pos: '50% 50%' },
  { f: 'hero-5.jpg', n: 7, pos: '73% 50%' },
  { f: 'hero-6.jpg', n: 6, pos: '50% 50%' },
].map(h => ({ ...h, src: asset(h.f, `${SRC}/images/top/visual${h.n}.jpg`) }));

export const PORTRAIT = asset('portrait.jpg', `${SRC}/biography/shibata.jpg`);

// ---------- News ----------
const nurl = id => `${SRC}/news/detail.asp?id=${id}`;
export const NEWS = [
  { id: 528, date: '2026.10.04',
    title: { ja: 'クリスマスコンサート「Joyful and Profound Holly Spirits」', en: 'Christmas Concert "Joyful and Profound Holly Spirits"' },
    body: {
      ja: ['2026年12月13日（日） 14:30開場／15:00開演', '会場：New York Living Room ＠Opera house', '出演：柴田智子（ソプラノ）with 追川礼章（ピアノ） ゲスト：追川結子 プリプロ：篠崎一孝（ミュージカル俳優）', 'オペラ特集、クリスマスソング、ミュージカルナンバーなど全18曲。', 'チケット（ドリンク・簡単なオードブル付き）：プレミアムシート 11,500円（プチプレゼント付き・少席）／一般 8,500円／学生 4,000円', '主催：（株）TSPI　TEL 03-3723-1723　info@tspi.co.jp'],
      en: ['Sunday, December 13, 2026. Doors 14:30, show 15:00.', 'Venue: New York Living Room at Opera House', 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano). Guest: 追川結子. Also appearing: 篠崎一孝 (musical actor).', 'An evening of opera highlights, Christmas songs and musical numbers, 18 pieces in all.', 'Tickets include a drink and light hors d\'oeuvres. Premium seat ¥11,500 (small gift included, limited seats), general ¥8,500, student ¥4,000.', 'Presented by T.S.P.I. Tel 03-3723-1723, info@tspi.co.jp'] } },
  { id: 524, date: '2026.01.20',
    title: { ja: '文化放送「志の輔ラジオ 落語DEデート。」の収録を終えました', en: 'Recording finished for Bunka Hoso "Shinosuke Radio: Rakugo DE Date"' },
    body: {
      ja: ['文化放送 1月25日（土）7:00〜7:55 ON AIR。', '人気落語家・立川志の輔さんの番組収録を行いました。志の輔さんと柴田智子の落語DEデートは970人目という人気番組です。', 'リリースCD「Songs of Japan」のお話や、ニューヨーク〜ミラノ〜日本〜9.11テロなど、これまであまり語られなかった秘話も聞くことができます。', 'パソコンや携帯で、放送後1週間はradikoでお聴きいただけます。'],
      en: ['On air on Bunka Hoso, Saturday, January 25, 7:00 to 7:55.', 'Tomoko recorded an episode of Tachikawa Shinosuke\'s popular radio show. It is the 970th guest of the series.', 'She talks about her CD "Songs of Japan" and stories rarely told before, from New York and Milan to Japan and the September 11 attacks.', 'You can listen on radiko for one week after the broadcast.'] } },
  { id: 523, date: '2026.01.18',
    title: { ja: 'オペラ『椿姫』〜 Message from Violetta 〜', en: 'Opera "La Traviata": Message from Violetta' },
    body: {
      ja: ['American Theater Company Presents／柴田智子 脚本・演出・主演　改訂版 再々演', '2026年5月22日（金）19:00開演（18:40開場）　豊洲シビックセンターホール', '柴田智子（ソプラノ）ビオレッタ／金山京介（テノール）アルフレード／髙田智士（バリトン）ジェルモン・ヴェルディ／柳瀬亮輔（ミュージカル俳優）マイケル／追川礼章（オーケストラピアノ）', 'チケット：プレミアムシート 11,500円／一般席 8,500円／学生席 4,000円', 'お問い合わせ：（株）T.S.P.I. info@tspi.co.jp／03-3723-1723'],
      en: ['American Theater Company presents a revised production, written, directed and starring Tomoko Shibata.', 'Friday, May 22, 2026. Doors 18:40, show 19:00. Toyosu Civic Center Hall.', 'Cast: Tomoko Shibata (soprano) as Violetta, 金山京介 (tenor) as Alfredo, 髙田智士 (baritone) as Germont and Verdi, 柳瀬亮輔 (musical actor) as Michael, 追川礼章 Ayatoshi Oikawa (orchestra piano).', 'Tickets: premium seat ¥11,500, general ¥8,500, student ¥4,000.', 'Inquiries: T.S.P.I. info@tspi.co.jp, 03-3723-1723'] } },
  { id: 522, date: '2026.01.07',
    title: { ja: 'My eternal songs 〜今、昭和歌謡、アメリカンポップス・ジャズ・ミュージカルが熱い〜', en: 'My eternal songs: Showa kayo, American pop, jazz and musicals' },
    body: {
      ja: ['2026年2月13日（金） Open 17:00／Start 18:30', '会場：JZ Brat SOUND OF TOKYO', '出演：柴田智子（Sop.）with 追川礼章（Pf./Arr./Comp.）& 越川和音（Vc.）& 金山京介（Ten.）'],
      en: ['Friday, February 13, 2026. Open 17:00, start 18:30.', 'Venue: JZ Brat SOUND OF TOKYO', 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano, arrangements, composition), 越川和音 (cello) and 金山京介 (tenor).'] } },
  { id: 527, date: '2025.12.07',
    title: { ja: 'New Operatic and Musical Christmas', en: 'New Operatic and Musical Christmas' },
    body: {
      ja: ['2025年12月7日（日） 14:00開場／14:30開演', '会場：自由が丘オペラハウス', '出演：柴田智子（ソプラノ）with 追川礼章（ピアノ） ゲスト：金山京介（テノール）'],
      en: ['Sunday, December 7, 2025. Doors 14:00, show 14:30.', 'Venue: Jiyugaoka Opera House', 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano). Guest: 金山京介 (tenor).'] } },
  { id: 526, date: '2025.11.03',
    title: { ja: 'LIVE FOR LIFE「音楽彩」出演', en: 'Appearance at LIVE FOR LIFE "Ongaku Irodori"' },
    body: {
      ja: ['2025年11月3日（月・祝） 16:30開場／17:30開演', '会場：COREDO室町 日本橋三井ホール（中央区日本橋室町2-2-1）', '主催：（認定）特定非営利活動法人リブ・フォー・ライフ美奈子基金　後援：公益財団法人 日本骨髄バンク'],
      en: ['Monday, November 3, 2025 (national holiday). Doors 16:30, show 17:30.', 'Venue: COREDO Muromachi, Nihonbashi Mitsui Hall, Chuo Ward, Tokyo.', 'Organized by the Live for Life Minako Fund. Supported by the Japan Marrow Donor Program.'] } },
  { id: 525, date: '2025.10.03',
    title: { ja: '2025 LIVE FOR LIFE「音楽彩」出演決定', en: 'Cast announced for 2025 LIVE FOR LIFE "Ongaku Irodori"' },
    body: {
      ja: ['11月3日（月・祝）、COREDO室町 日本橋三井ホールにて「2025 LIVE FOR LIFE 音楽彩」の開催が決定しました。', '音楽を通して、生きる喜び・感動・愛・勇気・希望・命の尊さを、白血病や難病と闘う方々とご家族に伝える活動です。今年は本田美奈子.没後20年の節目の年の開催です。'],
      en: ['The 2025 LIVE FOR LIFE "Ongaku Irodori" concert is set for Monday, November 3 at COREDO Muromachi, Nihonbashi Mitsui Hall.', 'Through music, the fund shares the joy of living, love, courage, hope and the preciousness of life with people and families facing leukemia and other serious illnesses. This year marks 20 years since the passing of Minako Honda.'] } },
  { id: 521, date: '2025.08.21',
    title: { ja: 'FM NACK5 富澤一誠「Age Free Music!」の収録を終えました', en: 'Recording finished for FM NACK5 "Age Free Music!"' },
    body: {
      ja: ['FM NACK5 8月28日 24:00〜25:00 ON AIR。', '音楽評論家・富澤一誠さんの番組収録を行いました。柴田智子と追川礼章さんとのミュージックトークです。', 'radikoでもお聴きいただけます。'],
      en: ['On air on FM NACK5, August 28, 24:00 to 25:00.', 'Tomoko and Ayatoshi Oikawa joined music critic Kazumasa Tomizawa for a music talk.', 'You can also listen on radiko.'] } },
  { id: 520, date: '2025.08.02',
    title: { ja: 'Yahoo!ニュース等、メディアも注目のCDリリース', en: 'CD release draws attention from Yahoo! News and other media' },
    body: {
      ja: ['Yahoo!ニュース、読売新聞、Music Voice、Webマガジン「ONTOMO」などにCDリリースの記事が掲載されました。', '記事へのリンクは、元のお知らせページでご覧いただけます。'],
      en: ['The CD release was covered by Yahoo! News, the Yomiuri Shimbun, Music Voice, the web magazine ONTOMO and others.', 'Links to the articles are on the original news page.'] } },
  { id: 519, date: '2025.07.31',
    title: { ja: 'bayfm「しまみわのSong of Japan」生放送', en: 'Live on bayfm "Shimamiwa no Song of Japan"' },
    body: {
      ja: ['2025年7月31日（木）25:31〜25:55', '柴田智子と追川礼章さんが深夜の生放送に出演しました。番組名「Song of Japan」とリリースCD「Songs of Japan」の偶然の引き合わせから、CDの話にとどまらず、オペラ界の異端児の話、曲に込めた思いまで、あっという間の生放送でした。'],
      en: ['Thursday, July 31, 2025, 25:31 to 25:55 (1:31 a.m. Friday).', 'Tomoko and Ayatoshi Oikawa appeared on this late night live show. The program name "Song of Japan" and the new CD "Songs of Japan" made a happy coincidence, and the talk went from the CD to the story of an opera maverick and the feelings behind each song.'] } },
  { id: 517, date: '2025.07.29',
    title: { ja: 'ラジオ日本「ハマビジ！」収録終了', en: 'Recording finished for Radio Nippon "Hamabiji!"' },
    body: {
      ja: ['放送日：2025年8月27日（水）25:00〜25:30（深夜1時〜）', '日本語アルバム『Songs of Japan』〜あすへの言葉を紹介しました。', 'ラジオ日本（AM1422kHz／FM94.2MHz／首都圏／radiko.jp 全国）'],
      en: ['Broadcast: Wednesday, August 27, 2025, 25:00 to 25:30 (1:00 a.m. Thursday).', 'Tomoko introduced the Japanese language album "Songs of Japan" (Words for Tomorrow).', 'Radio Nippon: AM 1422 kHz, FM 94.2 MHz in the Tokyo area, and nationwide on radiko.'] } },
  { id: 518, date: '2025.07.22',
    title: { ja: 'FMヨコハマ「Lovely Day」生放送', en: 'Live on FM Yokohama "Lovely Day"' },
    body: {
      ja: ['7月22日（火）10:35〜10:54', '柴田智子・追川礼章のNEWアルバム「Songs of Japan」の紹介。二人の出会い、曲への想い、CDリリース記念ライブのお知らせなど、内容たっぷりの番組でした。'],
      en: ['Tuesday, July 22, 10:35 to 10:54.', 'Tomoko and Ayatoshi Oikawa presented their new album "Songs of Japan", talked about how they met and what each song means to them, and announced the CD release live.'] } },
].map(n => ({ ...n, url: nurl(n.id) }));

// ---------- Concerts ----------
const flyer = f => asset('flyer-' + f.replace(/[^0-9a-z]+/gi, '').slice(0, 14).toLowerCase() + '.jpg', TSPI + 'b_' + encodeURI(f), null);
export const CONCERTS = [
  { id: 323, date: '2026-12-13', dow: { ja: '日', en: 'Sun' }, upcoming: true,
    title: { ja: 'クリスマスコンサート Joyful and profound Holly Spirits', en: 'Christmas Concert "Joyful and Profound Holly Spirits"' },
    time: { ja: '14:30開場／15:00開演', en: 'Doors 14:30, show 15:00' },
    venue: { ja: 'New York Living Room ＠Opera house（東京都）', en: 'New York Living Room at Opera House, Tokyo' },
    cast: { ja: '柴田智子（ソプラノ）with 追川礼章（ピアノ） ゲスト：追川結子 プリプロ：篠崎一孝（ミュージカル俳優）', en: 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano). Guest: 追川結子. Also appearing: 篠崎一孝 (musical actor).' },
    extra: { ja: ['【オペラ特集】プッチーニ「ある晴れた日に」（蝶々夫人）、「歌に生き愛に生き」（トスカ）、「母もなく」（修道女アンジェリカ）、ヴェルディ「柳の歌」（オテロ）ほか', '【クリスマスソング】Have Yourself a Merry Little Christmas、White Christmas、Jingle Bell、Silent Night ほか', '【ミュージカル他】村松崇継「いのちの歌」、D・フォスター「The Prayer」、「彼を帰して」「夢破れて」（レ・ミゼラブル）ほか　全18曲（ピアノソロ・ピアノDUOを含む）', 'チケット（ドリンク・簡単なオードブル付き）：プレミアムシート 11,500円（プチプレゼント付き・少席）／一般 8,500円／学生 4,000円'],
      en: ['Opera highlights: Puccini "Un bel dì vedremo" (Madama Butterfly), "Vissi d\'arte" (Tosca), "Senza mamma" (Suor Angelica), and Verdi\'s "Willow Song" (Otello), among others.', 'Christmas songs: Have Yourself a Merry Little Christmas, White Christmas, Jingle Bells, Silent Night and more.', 'Also on the program: Takatsugu Muramatsu "Inochi no Uta", Foster "The Prayer", and "Bring Him Home" and "I Dreamed a Dream" from Les Misérables. 18 pieces in all, with piano solos and piano duos.', 'Tickets include a drink and light hors d\'oeuvres: premium seat ¥11,500 (small gift, limited seats), general ¥8,500, student ¥4,000.'] },
    img: flyer('2026104195558sch_Christmas_Flyer_FINAL_iPhone.jpg') },
  { id: 317, date: '2026-05-22', dow: { ja: '金', en: 'Fri' },
    title: { ja: 'オペラ『椿姫』〜 Message from Violetta 〜', en: 'Opera "La Traviata": Message from Violetta' },
    time: { ja: '18:40開場／19:00開演', en: 'Doors 18:40, show 19:00' },
    venue: { ja: '豊洲シビックセンターホール', en: 'Toyosu Civic Center Hall' },
    cast: { ja: '柴田智子（ビオレッタ）／金山京介（アルフレード）／髙田智士（ジェルモン、ヴェルディ）／柳瀬亮輔（マイケル）／追川礼章（オーケストラピアノ）', en: 'Tomoko Shibata (Violetta), 金山京介 (Alfredo), 髙田智士 (Germont, Verdi), 柳瀬亮輔 (Michael), Ayatoshi Oikawa (orchestra piano).' },
    extra: { ja: ['柴田智子 脚本・演出・主演／改訂版 再々演。', 'チケット：プレミアムシート 11,500円／一般席 8,500円／学生席 4,000円'], en: ['Written, directed and starring Tomoko Shibata. Revised version, third staging.', 'Tickets: premium seat ¥11,500, general ¥8,500, student ¥4,000.'] },
    img: flyer('20262321526sch_最終flyer_omote.jpg') },
  { id: 316, date: '2026-02-13', dow: { ja: '金', en: 'Fri' },
    title: { ja: 'My eternal songs 〜今、昭和歌謡、アメリカンポップス・ジャズ・ミュージカルが熱い〜', en: 'My eternal songs: Showa kayo, American pop, jazz and musicals' },
    time: { ja: 'Open 17:00／Start 18:30', en: 'Open 17:00, start 18:30' },
    venue: { ja: 'JZ Brat SOUND OF TOKYO', en: 'JZ Brat SOUND OF TOKYO' },
    cast: { ja: '柴田智子（Sop.）with 追川礼章（Pf./Arr./Comp.）& 越川和音（Vc.）& 金山京介（Ten.）', en: 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano, arrangements, composition), 越川和音 (cello) and 金山京介 (tenor).' },
    extra: { ja: [], en: [] },
    img: flyer('2026118132827sch_2_13チラシ最終jpeg.jpg') },
  { id: 318, date: '2025-12-07', dow: { ja: '日', en: 'Sun' },
    title: { ja: 'New Operatic and Musical Christmas', en: 'New Operatic and Musical Christmas' },
    time: { ja: '14:00開場／14:30開演', en: 'Doors 14:00, show 14:30' },
    venue: { ja: '自由が丘オペラハウス', en: 'Jiyugaoka Opera House' },
    cast: { ja: '柴田智子（ソプラノ）with 追川礼章（ピアノ） ゲスト：金山京介（テノール）', en: 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano). Guest: 金山京介 (tenor).' },
    extra: { ja: [], en: [] },
    img: flyer('20262913312sch_12.7チラシ JPEG.jpg') },
  { id: 320, date: '2025-11-03', dow: { ja: '月・祝', en: 'Mon' },
    title: { ja: '2025 LIVE FOR LIFE「音楽彩」', en: '2025 LIVE FOR LIFE "Ongaku Irodori"' },
    time: { ja: '16:30開場／17:30開演', en: 'Doors 16:30, show 17:30' },
    venue: { ja: 'COREDO室町 日本橋三井ホール', en: 'COREDO Muromachi, Nihonbashi Mitsui Hall' },
    cast: { ja: '加藤潤一、香坂みゆき、酒井法子、JKim、柴田智子、島田歌穂、早見優、半崎美子、松本伊代、森口博子 ほか', en: 'Appearing: 加藤潤一, 香坂みゆき, 酒井法子, JKim, Tomoko Shibata, 島田歌穂, 早見優, 半崎美子, 松本伊代, 森口博子 and others.' },
    extra: { ja: ['主催：（認定）特定非営利活動法人リブ・フォー・ライフ美奈子基金　後援：公益財団法人 日本骨髄バンク'], en: ['Organized by the Live for Life Minako Fund. Supported by the Japan Marrow Donor Program.'] },
    img: flyer('20262915632sch_IMG_2974.jpg') },
  { id: 313, date: '2025-09-15', dow: { ja: '月・祝', en: 'Mon' },
    title: { ja: 'あすへの言葉　CDリリース記念ライブ', en: 'Words for Tomorrow: CD release live' },
    time: { ja: '14:30開場／15:00開演', en: 'Doors 14:30, show 15:00' },
    venue: { ja: 'NY Living room 自由が丘オペラハウス2F', en: 'NY Living Room, Jiyugaoka Opera House 2F' },
    cast: { ja: '柴田智子（Sop.）with 追川礼章（Pf.）', en: 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano).' },
    extra: { ja: [], en: [] },
    img: flyer('20258117731sch_release_flyer.jpg') },
  { id: 310, date: '2025-06-13', dow: { ja: '金', en: 'Fri' },
    title: { ja: 'La Traviata', en: 'La Traviata' },
    time: { ja: '18:30開演', en: 'Show 18:30' },
    venue: { ja: '豊洲シビックセンターホール', en: 'Toyosu Civic Center Hall' },
    cast: { ja: '', en: '' }, extra: { ja: [], en: [] },
    img: flyer('20257183354sch_最終flyer_omote.jpg') },
  { id: 309, date: '2025-01-26', dow: { ja: '日', en: 'Sun' },
    title: { ja: 'Only One Sounds and Voice', en: 'Only One Sounds and Voice' },
    time: { ja: 'Open 16:00／Start 17:00', en: 'Open 16:00, start 17:00' },
    venue: { ja: 'JZ Brat SOUND OF TOKYO', en: 'JZ Brat SOUND OF TOKYO' },
    cast: { ja: '柴田智子（Sop.）with 追川礼章（Pf./Arr./Comp.）& 森田悠介（Elb./Arr.） Guest：金山京介（Ten.） Strings：大槻桃斗（Vn.）／飯野和英（Vla.）／山本健太郎（Vc.）', en: 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano, arrangements, composition) and 森田悠介 (electric bass, arrangements). Guest: 金山京介 (tenor). Strings: 大槻桃斗 (violin), 飯野和英 (viola), 山本健太郎 (cello).' },
    extra: { ja: [], en: [] },
    img: flyer('202411213430sch_flyer_omote-b2.jpg') },
  { id: 308, date: '2024-12-01', dow: { ja: '日', en: 'Sun' },
    title: { ja: '〜ひと足早いクリスマス〜 Entertainers', en: 'An early Christmas: Entertainers' },
    time: { ja: '14:30開場／15:00開演', en: 'Doors 14:30, show 15:00' },
    venue: { ja: '自由が丘オペラハウス', en: 'Jiyugaoka Opera House' },
    cast: { ja: '柴田智子（ソプラノ）with 追川礼章（ピアノ） ゲスト：金山京介（テノール）', en: 'Tomoko Shibata (soprano) with Ayatoshi Oikawa (piano). Guest: 金山京介 (tenor).' },
    extra: { ja: [], en: [] },
    img: flyer('20241023233128sch_チラシA4.jpg') },
  { id: 307, date: '2024-05-25', dow: { ja: '土', en: 'Sat' },
    title: { ja: 'Message from Violetta　Opera La Traviata', en: 'Message from Violetta: Opera La Traviata' },
    time: { ja: '19:00開演', en: 'Show 19:00' },
    venue: { ja: '豊洲シビックセンターホール', en: 'Toyosu Civic Center Hall' },
    cast: { ja: 'ヴィオレッタ：柴田智子（Sop.）／アルフレード：吉田連（Ten.）／ジェルモン：黒田博（Br.）／ロベール：荒木俊雅／追川礼章（Orchestra Pf.）', en: 'Violetta: Tomoko Shibata (soprano). Alfredo: 吉田連 (tenor). Germont: 黒田博 (baritone). Robert: 荒木俊雅. Ayatoshi Oikawa (orchestra piano).' },
    extra: { ja: [], en: [] },
    img: flyer('202429203836sch_最終表面  縮小　_C.jpg') },
];

// ---------- Biography ----------
export const BIO = {
  quote: { ja: '「今を生きる喜び」を、音楽に、歌に。', en: 'The joy of being alive at this moment, in music and in song.' },
  roles: { ja: '東京二期会会員。昭和音楽大学講師、T.S.P.I.代表。', en: 'Member of the Tokyo Nikikai Opera Foundation. Lecturer at Showa University of Music. President of T.S.P.I.' },
  ja: [
    '柴田智子は、クラシックというジャンルを越え「今を生きる喜び」を音楽・歌うことで世界に発信する。',
    '単身ニューヨークに渡り、独学で英語を勉強、働きながらマネス音楽大学、ジュリアード音楽院に学んだ。大学時代はオペラを歌わず、渡米して初めて受けたオーディションが英語による「夕鶴」のヒロイン役で、ニューヨーク・タイムズから高い評価を受けた。音楽劇の素晴らしさに感動、オペラの道へ興味を示す。アメリカの永住権を取得。厳しい留学生活を送りながらも、過程を楽しみ、その経験を音楽活動の原動力として、世界中の心に届くメロディーを集めて歌い紹介し続けている。クロノス・カルテットとの共演も高く評価され、アメリカでの演奏活動を本格化することもできたが、あえてオペラを本格的に勉強することを決意、1988年、ミラノへ留学、研鑽を積む。',
    'アメリカではカーネギー・ホール、リンカーン・センター、ケネディー・センター、日本では新国立劇場、オーチャードホール、紀尾井ホールなど、主要劇場でオペラやコンサートに出演。ランメルモールのルチア、魔笛、リゴレット等の主役をつとめる。',
    '柴田の唱法はクラシックを基本としているが、今ではポピュラーとなっているクロスオーバー・ミュージックの世界的先駆者でもある。日本でもラッセル・ワトソン、スマップ、浅倉大介をはじめ著名人とのコラボレーションの機会も多く、出演したテレビ番組、ラジオ番組は数えきれない。FMラジオの1時間音楽番組のパーソナリティーを6年にわたりつとめ、活動範囲は「魔女の宅急便」、「ブルーストッキング・レイディーズ」、「王様と私」など、ミュージカルまで広がった。',
    '1995年〜2000年、東芝EMIと専属契約、バーンスタインやロイド＝ウェッバーなどアメリカのミュージカル・シーンからの名曲を集めた「マンハッタン・ドリーム」をリリース。翌年ロンドンで録音された、女性シンガーとしては世界初のオール・ビートルズ・カバー・アルバム、「レット・イット・ビー」は世界で反響を呼んだ。2005年、FM NACK5のパワー・プレーとして西部ライオンズの応援歌「チャレンジ・フォー・フューチャー」をクラウンよりリリース、2008年の秋にはゲーム「天誅」の主題を作詞／歌唱で世界発売。最新アルバムは2009年9月発売の「マイ・アメリカン・ドリーム」。初の全曲クラシック・アルバムをセルフ・プロデュースした。',
    '2001年、ニューヨークでの同時多発テロを現場近くで体験し、悲惨な現実を乗り越えて、勇気、愛が芽生えていく過程をまのあたりにしながら再び音楽を通して手と手を繋ぐ作業を開始、2007年以降、世界で起きている不穏な出来事に対し音楽ができることは何か？を模索しつつ毎年9月、"Live Music for \'Tribute to Sep. 11\'"をはじめ、ミュージシャンとして今を生きるエネルギーをライブ音楽に託し瞬間を生きる人に届けるコンサートを開催している。当時現場で世界中のミュージシャンが集まり音楽による救済活動をしたマドンナやデヴィッド・ボウイのプロデューサー、ナイル・ロジャース率いる"We are the Family Foundation"をできる限りサポートしている。',
    '1997年、クリスマスの夜コンサート・シリーズ"Love Classics"をスタート、2006年惜しまれつつ終了するまでその公演数は17回となり、その他にも CLASSICAL SONG PARTYシリーズ、「野菜と音楽は心のビタミン」をスローガンに2005年にスタートしたキユーピープレゼンツ「柴田智子のサラダ記念日コンサート」は毎年1回のペースで2004年より開催、現在も継続中である。',
    '近年はサウンド・クリエーター、浅倉大介の協力を受け、敬愛するオペラ界のスター、マリア・カラスやココ・シャネルの生涯を語った音楽劇、「ショコラ・ド・マリア・カラス」や「ショコラ・ド・ミラクル」を2008年より制作。彼女の真摯な生き方から勇気を得て、自らの乳癌克服への道を歩んでいる。',
    '2007年7月、自身のプロデュースする音楽のためのスペース、都会ながら光と風、緑との優しい時間の共有を目指し、自由が丘オペラ座をオープン。2009年4月、株式会社T.S.PROJECT INTERNATIONALを設立。自身が手がけた、マンドリン・デュオ、プラネット・スピリタ（宇宙の魂）を2009年11月、ユニバーサルミュージックからデビューさせた。',
    '音楽活動、プロデュース活動のかたわら、厳しい地球環境を改善するための森林セラピーや、ハーブやエッセンシャルオイルを使った環境に優しい暮らしの提案にも関心を寄せている。「ハーバル・ミュージック」という新ジャンルの開発にも情熱を傾けている。',
    '同時多発テロから10年、日本とニューヨークでチャリティーコンサートや追悼イベントに参加して一区切りの10年目に起こった東日本大震災。震災後、音楽以外でボランティアをした柴田はやはり音楽でこの震災を忘れないようにと、東日本大震災の復興支援コンサート SONGS FOR HOPE を立ち上げ、2012年3月11日で第4回目を迎え、多くの音楽仲間に支えられながら震災孤児のために毎回寄付を行っている。自身の作詞による自身のメッセージを伝える歌手として進化をし続けている。',
  ],
  en: [
    'Tomoko Shibata transcends the genre of classical music, voicing to the world "the joy of being alive at this moment."',
    'She went to New York alone, taught herself English, and studied at the Mannes College of Music and The Juilliard School while holding down a job. She was not familiar with opera at the time, yet the first audition she took in the United States won her the heroine in an English production of "Yuzuru," and The New York Times gave it a very favorable review. Fascinated by music drama, she grew curious about opera. She earned permanent resident status, and despite the hardship of student life abroad she treasured the experience as the driving force of her career, continuing to sing heartwarming melodies collected from every corner of the world. Her performances with the Kronos Quartet were also highly acclaimed, and she could have begun a full scale career in the United States. Instead she chose to study opera seriously, and in 1988 she went to Milan.',
    'She has appeared in operas and recitals at Carnegie Hall, Lincoln Center and the Kennedy Center in the United States, and at the New National Theatre, Orchard Hall and Kioi Hall in Japan, singing leading roles in "Lucia di Lammermoor," "The Magic Flute," "Rigoletto" and others.',
    'Her singing style is rooted in classical music, yet she is also a worldwide pioneer of crossover music, a genre that is now hugely popular. She has worked with Russell Watson, SMAP, Daisuke Asakura and many other leading musicians, and has appeared on countless television and radio programs. She hosted an hour long FM radio music program for six consecutive years, and her career reaches into musicals, including "Kiki\'s Delivery Service," "Blue Stocking Ladies" and "The King and I."',
    'From 1995 to 2000 she was an exclusive recording artist of Toshiba EMI, which released "Manhattan Dream," a collection of American musical theater classics by Bernstein, Lloyd Webber and others. The following year came "Let It Be," an album of Beatles covers recorded in London, the first by a female vocalist, and it drew a worldwide response. In 2005 Crown released "Challenge for the Future," the fight song of the Seibu Lions. In autumn 2008 the game "Tenchu" was released worldwide with its theme song, for which she wrote the lyrics and sang. In September 2009 she self produced "My American Dream," her first all classical album.',
    'She experienced the September 11 attacks in New York close to the site, and saw how courage and love can overcome a tragic reality. She began again to connect people through music. Asking what music can do in the face of threatening events, she has presented "Live Music for \'Tribute to Sep. 11\'" every September since 2007, along with similar concerts, offering live music full of energy to those who live in the moment. She is a passionate supporter of the "We Are the Family Foundation," led by Nile Rodgers, producer for Madonna and David Bowie, who joined other musicians at the time to bring relief through music.',
    'In 1997 she started "Love Classics," a series of Christmas night concerts, which ran for seventeen performances before ending in 2006 to everyone\'s regret. She also produces the "Classical Song Party" series and the "Salad Anniversary Concert," presented by Kewpie under the slogan "Vegetables and music are vitamins for the heart," which began in 2004 and continues today.',
    'In 2008, with the help of sound creator Daisuke Asakura, she began creating "Chocolat de Maria Callas" and "Chocolat de Miracle," music dramas about the lives of her beloved opera star Maria Callas and Coco Chanel. The sincerity of Callas\'s life gave her the courage to face her own fight against breast cancer.',
    'In July 2007 she opened Jiyugaoka Opera Za, a space for her own productions, blessed with light, breeze and greenery in the middle of the city. She founded T.S. Project International Inc. in April 2009. In November 2009 the mandolin duo Planet Spirita, which she conceived, made its debut with Universal Music.',
    'Alongside her work as a musician and producer, she is interested in forest therapy as a way to improve the global environment, and in an eco friendly lifestyle using herbs and essential oils. She is also passionate about "Herbal Music," a new genre.',
    'Ten years after 9.11 she took part in charity concerts and memorial events in Japan and New York, and in that tenth year the Great East Japan Earthquake struck. After volunteering outside of music, she launched the reconstruction concert "SONGS FOR HOPE" so that music would keep the disaster in memory. Its fourth edition was held on March 11, 2012, and every time she and her fellow musicians donate to children orphaned by the disaster. She continues to evolve as a singer who delivers her own message in her own lyrics.',
  ],
};

// ---------- Discography ----------
const alb = (n, f) => asset(`album-${n}.jpg`, `${SRC}/discography/img/${n}.jpg`);
export const ALBUMS = [
  { n: 8, year: '2025', cat: 'TSPI2025 / Florestan',
    img: asset('album-8.jpg', 'https://img.hmv.co.jp/image/jacket/800/0000160/6/6/913.jpg'),
    title: { ja: 'Songs of Japan 〜あすへの言葉', en: 'Songs of Japan: Words for Tomorrow' },
    who: { ja: '柴田智子（ソプラノ）／追川礼章（ピアノ）', en: 'Tomoko Shibata (soprano) / Ayatoshi Oikawa (piano)' },
    notes: { ja: ['言葉と音楽で心を届ける。魂の日本語アルバム。', 'CDリリース記念ライブ：2025年9月15日（月・祝）自由が丘オペラハウス'], en: ['Delivering feelings through words and music. A Japanese language album from the heart.', 'CD release live: Monday, September 15, 2025, at Jiyugaoka Opera House.'] },
    tracks: {
      ja: ['上を向いて歩こう', 'いのちの歌', 'あすへの言葉', '手紙〜愛するあなたへ〜', 'カレリアの丘', '星めぐりの歌', 'Candle Moon〜月の灯〜', 'サイレントソング', '逝かないで'],
      en: ['Look at the Sky', 'Living Grace', 'Words for Tomorrow', 'My precious letter', 'Hills of Karelia', 'A ballade of the stars journey', 'Candle Moon', 'Silent Song', 'Leave Me Not'] } },
  { n: 1, year: '2009.9.11', cat: 'JYOZ-2001',
    title: { ja: 'マイ・アメリカン・ドリーム 〜シルバー・アリア〜', en: 'My American Dream: Silver Aria' },
    who: { ja: '柴田智子（ソプラノ）／リン・ベイカー（ピアノ）', en: 'Tomoko Shibata (soprano) / Lynn Baker (piano)' },
    notes: { ja: ['初の全曲クラシック・アルバムをセルフ・プロデュース。', '「クラシックの基礎に、ミュージカルやポップスで養った自在さを重ねるスタイルは、ムーアの歌曲と一番相性が良い。人間味あふれる歌唱だ。」（CDジャーナルより）', '「丁寧に仕上げられ、思い入れの深さが伝わってくる歌唱は、彼女が誠実に活動しながら多く学んできた事の証。」（ぶらあぼより）', '浅倉大介さんからのコメント：「柴田さんの、強くて優しい歌声と、音楽を愛し、音楽と共に常に前へ進んでゆくスタイルに、いつも力をもらっています。」'],
      en: ['Her first all classical album, self produced.', 'CD Journal: her style layers the freedom gained in musicals and pop over a classical foundation, and it suits the songs of Moore best. Her singing is full of humanity.', 'Bravo magazine: a carefully crafted performance whose deep feeling shows how much she has learned through honest work.', 'Daisuke Asakura: "Her strong and gentle voice, and the way she moves forward with music, always give me strength."'] },
    tracks: ['At the river (Copland)', 'The Little horses (Copland)', 'Silver aria (Moore, "The Ballad of Baby Doe")', 'Willow song (Moore, "The Ballad of Baby Doe")', 'Vissi d\'arte, vissi d\'amore (Puccini, "Tosca")', 'Signore, ascolta (Puccini, "Turandot")', 'Ruhe sanft, mein holdes Leben (Mozart, "Zaide")', 'Voi, che sapete (Mozart, "Le nozze di Figaro")', 'S\'altro che lacrime (Mozart, "La clemenza di Tito")', 'Long time ago (Copland)'] },
  { n: 2, year: '2008.10.29', cat: 'SVWC-7591 / Aniplex',
    title: { ja: '「天誅4」サウンド・トラック', en: 'Tenchu 4 (Sound Track)' },
    who: { ja: '柴田智子（主題歌「夢の淵」歌唱）', en: 'Tomoko Shibata (vocals on the theme song)' },
    notes: { ja: ['Wii用ソフト「天誅4」主題歌「夢の淵」の歌詞と歌唱を担当。'], en: ['She wrote the lyrics and sang the theme song "Yume no Fuchi" for the Wii game Tenchu 4.'] } },
  { n: 3, year: '2005.6.22', cat: 'CRCP-10116 / Nippon Crown',
    title: { ja: '夢の続き', en: 'Challenge For The Future' },
    who: { ja: '柴田智子（ソプラノ）／浅倉大介（作曲・編曲）', en: 'Tomoko Shibata (soprano) / Daisuke Asakura (composer, arranger)' },
    notes: { ja: ['ソプラノ歌手として国際的に活躍する柴田智子と浅倉大介のコラボレーション・シングル。浅倉らしい華やかなサウンドと彼女の実力に裏打ちされた歌が融合して、独特の美を演出。FM NACK5「スポーツ・イメージ」曲。（CDジャーナル データベースより）'],
      en: ['A collaboration single by soprano Tomoko Shibata and Daisuke Asakura. Asakura\'s brilliant sound meets her solid vocal power for a distinctive beauty. The FM NACK5 sports image song. (CD Journal database)'] } },
  { n: 7, year: '', cat: 'B00005GLXW / EMI Music Japan',
    title: { ja: 'またまた・マザーグース（オムニバス）', en: 'Mother Goose (Omnibus)' },
    who: { ja: '柴田智子／サンディー／尾藤イサオ／夏木マリ ほか', en: 'Tomoko Shibata, Sandy, Isao Bito, Mari Natsuki and others' },
    notes: { ja: [], en: [] } },
  { n: 4, year: '1996.10.23', cat: 'TOCE-9295 / Toshiba EMI',
    title: { ja: 'レット・イット・ビー', en: 'Let It Be' },
    who: { ja: '柴田智子（ソプラノ）／カマル・カーン指揮 アカデミー室内管弦楽団', en: 'Tomoko Shibata (soprano) / Kemal Khan (conductor), Academy of St Martin in the Fields' },
    notes: { ja: ['女性シンガーとしては世界初のオール・ビートルズ・カバー・アルバム。ロンドンで録音。'], en: ['The first all Beatles cover album by a female vocalist, recorded in London.'] },
    tracks: ['I want to hold your hand', 'Ticket to ride', 'Your mother should know', 'Free as a bird', 'Eleanor Rigby', 'A hard day\'s night', 'Yesterday'] },
  { n: 5, year: '1995.11.8', cat: 'TOCE-8803 / Toshiba EMI',
    title: { ja: 'マンハッタン・ドリーム', en: 'Manhattan Dream' },
    who: { ja: '柴田智子（ソプラノ）／ロブ・フィッシャー（指揮・ピアノ）＆オーケストラ', en: 'Tomoko Shibata (soprano) / Rob Fisher (conductor, piano) & Orchestra' },
    notes: { ja: ['「5日間の録音セッションに立ち会いながら、あらためて柴田智子の豊かな音楽性とバイタリティ、そして彼女の歌う“歌の魂”に魅了されてしまった。」（横堀朱美 CDジャーナル1995年11月号より抜粋）'],
      en: ['CD Journal, November 1995 (Akemi Yokobori): after sitting in on five days of recording sessions, the writer was once again captivated by her rich musicality, her vitality and the soul of the songs she sings.'] } },
  { n: 6, year: '', cat: 'B00005FPZV / Pony Canyon',
    title: { ja: '魔女の宅急便（サウンド・トラック）', en: 'Kiki\'s Delivery Service (Sound Track)' },
    who: { ja: '柴田智子／赤坂晃／工藤夕貴／鳳蘭／山本隆則 ほか', en: 'Tomoko Shibata, Akira Akasaka, Yuki Kudo, Ran Otori, Takanori Yamamoto and others' },
    notes: { ja: [], en: [] } },
].map(a => ({ ...a, img: a.img || alb(a.n) }));

// ---------- Concert series ----------
const ser = n => asset(`series-${n}.jpg`, `${SRC}/concert_projects/img/0${n}.jpg`);
export const SERIES = [
  { n: 1, title: { ja: 'サラダ記念日', en: 'Salad Anniversary' },
    text: { ja: '素晴らしい音楽に国境はないのと同じように、サラダにもルールはありません。自分の感性がそのままサラダになります。それは音楽も同じ。今メイン・ディッシュになったサラダな音楽がステージで展開され、柴田智子の感性によって料理されます。「サラダな音楽の力」をご満喫下さい。現在も継続中のシリーズです。', en: 'Just as great music has no borders, a salad has no rules. Your own sensibility becomes the salad, and so it is with music. Salad like music takes the stage as the main dish, prepared by Tomoko Shibata\'s own sense of taste. The series is still running today.' } },
  { n: 3, title: { ja: 'ショコラシリーズ', en: 'Chocolat Series' },
    text: { ja: 'クラシカル・ソング・パーティー・シリーズの一環として開催。世紀のプリマドンナ、マリア・カラスの生き方から感動し勇気を得た瞬間と彼女の足跡をたどります。チョコレートがメッセージを贈るこの日に、皆さんも心を情熱と勇気の香りで満たしてみませんか？現在も継続中のシリーズです。', en: 'Held as part of the Classical Song Party series. It follows the footsteps of Maria Callas, the prima donna of the century, and the moments in her life that inspire courage. On the day when chocolate carries messages, fill your heart with the scent of passion and courage. The series is still running today.' } },
  { n: 4, title: { ja: 'Live Music for "Tribute to Sep.11"', en: 'Live Music for "Tribute to Sep.11"' },
    text: { ja: 'その時、その瞬間、現場にいたソプラノ、柴田智子プロデュース。世界で起きている不穏な出来事に対しライブ音楽を通して宇宙に捧げられること。現在も継続中のシリーズです。', en: 'Produced by Tomoko Shibata, who was near the scene at that moment. A live music offering to the universe, in response to the unsettling events of the world. The series is still running today.' } },
  { n: 6, title: { ja: '自由が丘オペラ座主催公演シリーズ', en: 'Jiyugaoka Opera Za Series' },
    text: { ja: 'アットホームでインティメートなコンサート・シリーズです。都会にいながら光や緑を感じていただける自然派スペース、「自由が丘オペラ座」で、クラシックの生演奏を中心に、お客様と共に呼吸し、楽しんでいただく空間です。開催時期によっては季節に因んだお飲物、軽食等のサービスもございます。', en: 'An intimate, homelike concert series. Jiyugaoka Opera Za is a natural space where you can feel light and greenery in the middle of the city, built around live classical music that audience and performers share breath by breath. Depending on the season, drinks and light snacks are served.' } },
  { n: 2, title: { ja: 'クラシカル・ソング・パーティー', en: 'Classical Song Party' },
    text: { ja: 'シックに、そしてポップに染め上げるクリスマス・イブのひとときを、〈人と音楽が出会う〉パーティー会場でお過ごしください。ちょっとおめかしして、大切な人とわくわくしながら、ホールに響く音をじっくりと味わってください。あなたはこのパーティーで何に、そして誰に出会うのでしょうか。', en: 'Spend a Christmas Eve colored both chic and pop at a party where people meet music. Dress up a little, bring someone dear, and savor the sound filling the hall. What, and who, will you meet at this party?' } },
  { n: 5, title: { ja: 'LOVE CLASSICS', en: 'LOVE CLASSICS' },
    text: { ja: 'ジャンルにとらわれることなく、世界中の音楽シーンの中から厳選した、質の良い、心に響く美しいナンバーから、毎回異なったテーマにそって選曲、オペラ・アリア、イギリス音楽、北欧音楽、ガーシュイン、ビートルズ、ピアソラ、ボサノヴァ、ジャズ、日本の歌等を、馴染みやすいオリジナル・アレンジで構成するシリーズです。1997年にスタートし、2006年3月17日に第17回「エタニティー“永遠に”」でひとまず幕を閉じましたが、レパートリーは300曲を超えました。', en: 'Free of genre, each concert selects beautiful, high quality songs from music scenes around the world around a different theme: opera arias, British and Nordic music, Gershwin, the Beatles, Piazzolla, bossa nova, jazz and Japanese songs, in original arrangements that are easy to enjoy. Started in 1997, it closed for now on March 17, 2006 with the 17th concert, "Eternity," by which time the repertoire had passed 300 songs.' } },
].map(s => ({ ...s, img: ser(s.n) }));

// ---------- Videos ----------
const V = (id, date, ja, en) => ({ id, date, title: { ja, en }, img: asset(`yt-${id.replace(/[^A-Za-z0-9]/g, '')}.jpg`, `https://i.ytimg.com/vi/${id}/0.jpg`) });
export const VIDEOS = [
  V('AQGT2RDa8mI', '2015.9.26', '「By the river」 Maury Yeston', '"By the River" by Maury Yeston'),
  V('-OOoDNpE72A', '2015.9.26', '「Silent Song」静かな歌', '"Silent Song"'),
  V('F9Ygfc9nKro', '2015.5.11', '「You Raise Me Up」白寿ホール“母の日コンサート”より', '"You Raise Me Up" from the Mother\'s Day Concert, Hakuju Hall'),
  V('mZNwmXKboEA', '2015.5.11', '「おんがく」白寿ホール“母の日コンサート”より', '"Ongaku" from the Mother\'s Day Concert, Hakuju Hall'),
  V('l4diznzb_4g', '2014.12', 'Tomoko ＆ Seiji リハーサル 1', 'Tomoko and Seiji, rehearsal 1'),
  V('_0OCpR60gMo', '2014.8.30', '「Summertime」サマータイム', '"Summertime"'),
  V('GpPwQ_ZZjcw', '2014.7', 'サラダ記念日コンサート「You Raise Me Up」', 'Salad Anniversary Concert, "You Raise Me Up"'),
  V('v5eUor7JLvw', '2014.7', 'サラダ記念日コンサート「Let it Go」アナと雪の女王より', 'Salad Anniversary Concert, "Let It Go" from Frozen'),
  V('g47LMHu3rOg', '2013.12', '柴田智子＆新井薫 Duoコンサート「この輝ける夜に」', 'Duo concert with 新井薫, "On This Radiant Night"'),
  V('GG335iFeN_c', '2013.12', '柴田智子＆新井薫 Duoコンサート「見よ、聞け、優しいひばりを」', 'Duo concert with 新井薫, "Hark! the Lark"'),
  V('0wnFfBvTOxM', '2013.12', '柴田智子＆新井薫 Duoコンサート ルサルカ「月に寄せる歌」', 'Duo concert with 新井薫, "Song to the Moon" from Rusalka'),
  V('vK0K3IF5_2s', '2013.12', '柴田智子＆新井薫 Duoコンサート「アニュス・デイ」', 'Duo concert with 新井薫, "Agnus Dei"'),
  V('gIxfr4d2fa8', '2011.12', '歌劇「トスカ」歌に生き、愛に生き', '"Vissi d\'arte" from the opera Tosca'),
  V('ZWsfapHpWrk', '2011.12', 'The Rose「心のキャンドル・ナイト」より', '"The Rose" from the Candle Night of the Heart'),
  V('nui_RiFKFEU', '2011.3', 'The Rose 愛花（東日本大地震応援歌）', '"The Rose" for the Great East Japan Earthquake'),
  V('WpgJLgrPbLc', '2010.9', '9.11同時多発テロ 被爆ピアノ コンサート', 'Concert with an atomic bomb survivor piano for 9.11'),
  V('NqWSUiIsx7E', '2009.2', '2009 ショコラ ド マリア・カラス', '2009 Chocolat de Maria Callas'),
  V('CkDFAwK2Fko', '2008.12', '2008 X\'mas Concert「愛の勝利」', '2008 Christmas Concert "The Triumph of Love"'),
];

// ---------- Contacts ----------
export const CONTACTS = [
  { name: { ja: 'T.S.PROJECT INTERNATIONAL INC.（日本）', en: 'T.S.PROJECT INTERNATIONAL INC. (Japan)' },
    lines: { ja: ['〒152-0035 東京都目黒区自由が丘1-3-28 自由が丘オペラ座ビル1F'], en: ['Jiyugaoka Opera Za Building 1F, 1-3-28 Jiyugaoka, Meguro, Tokyo 152-0035'] },
    tel: '03-3723-1723', telHref: '+81337231723', mail: 'info@tspi.co.jp', url: 'https://www.tspi.co.jp/' },
  { name: { ja: 'David Minshall Associates（ニューヨーク）', en: 'David Minshall Associates (New York)' },
    lines: { ja: ['400 Central Park West, Suite 3K, New York, NY 10025'], en: ['400 Central Park West, Suite 3K, New York, NY 10025'] },
    tel: '+1-212-666-9429', telHref: '+12126669429', mail: 'minsgold@aol.com', url: '' },
];
