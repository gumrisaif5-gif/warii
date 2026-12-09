'use strict';
// ===== Warriors' Auction — roster of ORIGINAL characters =====
// power stays hidden during the auction. Edit freely: name, title, lore, power.
// kind: knight|mage|ninja|demon|robot|beast|spirit|king|golem|shaman
// eyes: slit|round|glow|visor   mark: none|scar|rune|stripes|gem   hue/hue2: colors (0-360)
const ROSTER = [
  // ---- legendary ----
  { id: 'zaruun', name: 'Zaruun', kind: 'demon', power: 100, hue: 350, hue2: 275, eyes: 'glow', mark: 'rune', title: 'إمبراطور الهاوية', lore: 'سيّد الظلام الذي لم يُهزم في ألف حرب.' },
  { id: 'aurelion', name: 'Aurelion', kind: 'king', power: 96, hue: 45, hue2: 20, eyes: 'round', mark: 'gem', title: 'الملك الذهبي', lore: 'حاكم السماوات، تخضع له الجيوش كلها.' },
  { id: 'nyxara', name: 'Nyxara', kind: 'mage', power: 93, hue: 280, hue2: 320, eyes: 'glow', mark: 'rune', title: 'ساحرة العدم', lore: 'تمحو الأبعاد بإشارة من يدها.' },
  { id: 'gorothar', name: 'Gorothar', kind: 'golem', power: 90, hue: 20, hue2: 8, eyes: 'glow', mark: 'rune', title: 'جبل الحرب', lore: 'عملاق صخري لم تخترقه ضربة قط.' },
  { id: 'ryuzen', name: 'Ryuzen', kind: 'knight', power: 88, hue: 200, hue2: 190, eyes: 'slit', mark: 'scar', title: 'سيّاف العاصفة', lore: 'شقّ البحر بنصل واحد.' },
  // ---- epic ----
  { id: 'kaelor', name: 'Kaelor', kind: 'knight', power: 82, hue: 215, hue2: 45, eyes: 'slit', mark: 'gem', title: 'فارس الفجر', lore: 'قائد الحرس الملكي وبطل ألف معركة.' },
  { id: 'shadowrik', name: 'Shadowrik', kind: 'ninja', power: 80, hue: 265, hue2: 330, eyes: 'slit', mark: 'stripes', title: 'ظلّ الليل', lore: 'لا أحد رآه، ولا أحد نجا منه.' },
  { id: 'ignavar', name: 'Ignavar', kind: 'beast', power: 78, hue: 18, hue2: 40, eyes: 'glow', mark: 'scar', title: 'ذئب اللهب', lore: 'وحش الجبال، إذا زأر اشتعلت الغابات.' },
  { id: 'omnitron', name: 'Omnitron', kind: 'robot', power: 76, hue: 190, hue2: 160, eyes: 'visor', mark: 'gem', title: 'المنفّذ الآلي', lore: 'جيش كامل في جسد واحد من الفولاذ.' },
  { id: 'selvara', name: 'Selvara', kind: 'spirit', power: 74, hue: 170, hue2: 200, eyes: 'glow', mark: 'rune', title: 'حارسة الأرواح', lore: 'تقود أرواح الأجداد في المعارك الكبرى.' },
  { id: 'drakmar', name: 'Drakmar', kind: 'demon', power: 72, hue: 5, hue2: 30, eyes: 'slit', mark: 'scar', title: 'قائد الفيالق المظلمة', lore: 'يقود مئة ألف شيطان بصرخة واحدة.' },
  { id: 'tzuki', name: 'Tzuki', kind: 'ninja', power: 70, hue: 350, hue2: 300, eyes: 'slit', mark: 'stripes', title: 'القمر الأحمر', lore: 'قاتل محترف لا يخطئ هدفه.' },
  { id: 'barukh', name: 'Barukh', kind: 'shaman', power: 68, hue: 55, hue2: 140, eyes: 'round', mark: 'stripes', title: 'كاهن الرعد', lore: 'يستدعي العواصف ويأمر البرق.' },
  // ---- rare ----
  { id: 'valtor', name: 'Valtor', kind: 'knight', power: 64, hue: 130, hue2: 50, eyes: 'slit', mark: 'none', title: 'فارس الغابة', lore: 'محارب شجاع يحرس الحدود الشمالية.' },
  { id: 'emberlyn', name: 'Emberlyn', kind: 'mage', power: 62, hue: 25, hue2: 50, eyes: 'glow', mark: 'rune', title: 'ساحرة الجمر', lore: 'ترمي كرات النار من مسافة بعيدة.' },
  { id: 'grimjaw', name: 'Grimjaw', kind: 'beast', power: 60, hue: 35, hue2: 15, eyes: 'round', mark: 'scar', title: 'فكّ الحديد', lore: 'ذئب شرس ينهش الدروع.' },
  { id: 'cyrex', name: 'Cyrex', kind: 'robot', power: 58, hue: 210, hue2: 180, eyes: 'visor', mark: 'none', title: 'حارس المصنع', lore: 'آلة قتال متينة صُنعت للدفاع.' },
  { id: 'whisper', name: 'Whisper', kind: 'spirit', power: 56, hue: 250, hue2: 290, eyes: 'round', mark: 'none', title: 'همس المقابر', lore: 'شبح يتسلل بين الجدران.' },
  { id: 'oakheart', name: 'Oakheart', kind: 'golem', power: 54, hue: 100, hue2: 130, eyes: 'glow', mark: 'none', title: 'قلب البلّوط', lore: 'عملاق خشبي بطيء لكنه عنيد.' },
  { id: 'kharu', name: 'Kharu', kind: 'shaman', power: 52, hue: 15, hue2: 45, eyes: 'round', mark: 'stripes', title: 'حكيم الصحراء', lore: 'يداوي الجرحى ويلعن الأعداء.' },
  { id: 'silas', name: 'Silas', kind: 'ninja', power: 50, hue: 180, hue2: 220, eyes: 'slit', mark: 'none', title: 'قاطع الطرق', lore: 'سريع اليد، خفيف الخطوة.' },
  { id: 'marek', name: 'Marek', kind: 'king', power: 48, hue: 280, hue2: 40, eyes: 'round', mark: 'gem', title: 'ملك المنفى', lore: 'ملك بلا مملكة، لكن بلا خوف.' },
  { id: 'vexa', name: 'Vexa', kind: 'demon', power: 46, hue: 320, hue2: 280, eyes: 'slit', mark: 'none', title: 'سيّدة الكوابيس', lore: 'تزرع الخوف في أحلام خصومها.' },
  { id: 'thorne', name: 'Thorne', kind: 'knight', power: 44, hue: 160, hue2: 30, eyes: 'slit', mark: 'scar', title: 'فارس المعارك', lore: 'جندي محنّك لا يهاب الموت.' },
  { id: 'lumi', name: 'Lumi', kind: 'mage', power: 42, hue: 190, hue2: 60, eyes: 'round', mark: 'gem', title: 'كاتبة التعاويذ', lore: 'تحفظ مئة تعويذة وتتقن عشراً منها.' },
  // ---- common ----
  { id: 'pip', name: 'Pip', kind: 'beast', power: 38, hue: 50, hue2: 25, eyes: 'round', mark: 'none', title: 'جرو الحرب', lore: 'صغير لكنه يعضّ بقوة.' },
  { id: 'rusty', name: 'Rusty', kind: 'robot', power: 36, hue: 25, hue2: 40, eyes: 'visor', mark: 'none', title: 'عامل الصيانة', lore: 'يصلح كل شيء إلا نفسه.' },
  { id: 'bram', name: 'Bram', kind: 'golem', power: 34, hue: 210, hue2: 220, eyes: 'glow', mark: 'none', title: 'حارس الحجر', lore: 'بوّابة حيّة تغلق الطريق ببطء.' },
  { id: 'nilo', name: 'Nilo', kind: 'ninja', power: 32, hue: 120, hue2: 90, eyes: 'slit', mark: 'none', title: 'المتدرّب', lore: 'يتعلم الاختفاء... ويتعثر أحياناً.' },
  { id: 'dusk', name: 'Dusk', kind: 'spirit', power: 30, hue: 280, hue2: 250, eyes: 'round', mark: 'none', title: 'شبح الغروب', lore: 'لا يخيف إلا الأطفال.' },
  { id: 'mossy', name: 'Mossy', kind: 'golem', power: 28, hue: 90, hue2: 110, eyes: 'round', mark: 'none', title: 'حجر الحديقة', lore: 'هادئ ويحب الشمس.' },
  { id: 'zeb', name: 'Zeb', kind: 'shaman', power: 26, hue: 35, hue2: 20, eyes: 'round', mark: 'none', title: 'ساحر القرية', lore: 'وصفاته غريبة ونتائجها أغرب.' },
  { id: 'tobi', name: 'Tobi', kind: 'mage', power: 24, hue: 200, hue2: 280, eyes: 'round', mark: 'none', title: 'تلميذ السحر', lore: 'أحرق عصاه في أول درس.' },
  { id: 'imp', name: 'Imp', kind: 'demon', power: 22, hue: 340, hue2: 10, eyes: 'round', mark: 'none', title: 'الشيطان الصغير', lore: 'مشاغب يحب الألعاب النارية.' },
  { id: 'corin', name: 'Corin', kind: 'king', power: 20, hue: 45, hue2: 10, eyes: 'round', mark: 'gem', title: 'الأمير المغرور', lore: 'تاجه كبير وقوته صغيرة.' },
  { id: 'fenn', name: 'Fenn', kind: 'beast', power: 18, hue: 28, hue2: 50, eyes: 'round', mark: 'none', title: 'الثعلب الجبان', lore: 'يهرب قبل أول ضربة.' },
  { id: 'clank', name: 'Clank', kind: 'robot', power: 16, hue: 210, hue2: 190, eyes: 'visor', mark: 'none', title: 'لعبة معطّلة', lore: 'يتحرك حين يشاء.' },
  { id: 'wisp', name: 'Wisp', kind: 'spirit', power: 14, hue: 175, hue2: 150, eyes: 'round', mark: 'none', title: 'شرارة تائهة', lore: 'ضوء ضعيف يضيع في الظلام.' },
  { id: 'rook', name: 'Rook', kind: 'king', power: 12, hue: 280, hue2: 200, eyes: 'round', mark: 'none', title: 'ملك الفئران', lore: 'يحكم مملكة من الجبناء.' },
  { id: 'dud', name: 'Dud', kind: 'shaman', power: 10, hue: 60, hue2: 30, eyes: 'round', mark: 'none', title: 'المشعوذ المفلس', lore: 'كل تعاويذه تنقلب عليه.' }
];
const ROSTER_BY_ID = {};
ROSTER.forEach(c => { ROSTER_BY_ID[c.id] = c; });

const TIERS = {
  legend: { ar: 'أسطوري', color: '#ffcc33' },
  epic:   { ar: 'ملحمي',  color: '#c77dff' },
  rare:   { ar: 'نادر',   color: '#4dc3ff' },
  common: { ar: 'عادي',   color: '#9aa5b1' }
};
function tierOf(power) { return power >= 85 ? 'legend' : power >= 65 ? 'epic' : power >= 40 ? 'rare' : 'common'; }
