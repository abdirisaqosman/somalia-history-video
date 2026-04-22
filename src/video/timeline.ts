export type Scene = {
  id: string;
  era: string;
  dateEn: string;
  dateTr: string;
  titleEn: string;
  titleTr: string;
  bodyEn: string;
  bodyTr: string;
  image?: string;
};

export const FPS = 30;
export const SCENE_DURATION_SEC = 15;
export const SCENE_FRAMES = FPS * SCENE_DURATION_SEC;

export const SCENES: Scene[] = [
  {
    id: "punt",
    era: "Ancient",
    dateEn: "c. 2500 BCE",
    dateTr: "MÖ 2500",
    titleEn: "Land of Punt",
    titleTr: "Punt Diyarı",
    bodyEn:
      "The Horn region traded gold, frankincense, myrrh, and ivory with Pharaonic Egypt. Somalia's coast was part of the legendary Land of Punt.",
    bodyTr:
      "Afrika Boynuzu; altın, günlük, mür ve fildişini Firavunlar Mısırı ile ticaret yaptı. Somali kıyıları efsanevi Punt Diyarı'nın parçasıydı.",
  },
  {
    id: "sultanates",
    era: "Medieval",
    dateEn: "7th – 12th century",
    dateTr: "7.–12. yüzyıl",
    titleEn: "Islam & Coastal Sultanates",
    titleTr: "İslam ve Kıyı Sultanlıkları",
    bodyEn:
      "Islam arrived early via Red Sea trade. Mogadishu, Zeila, and Berbera became wealthy Indian Ocean hubs linking Arabia, Persia, India, and China.",
    bodyTr:
      "İslam, Kızıldeniz ticareti yoluyla erken dönemde geldi. Mogadişu, Zeyla ve Berbera; Arabistan, İran, Hindistan ve Çin'i bağlayan zengin Hint Okyanusu limanları oldu.",
  },
  {
    id: "ajuran",
    era: "Empire",
    dateEn: "13th – 17th century",
    dateTr: "13.–17. yüzyıl",
    titleEn: "Ajuran & Adal",
    titleTr: "Ajuran ve Adal",
    bodyEn:
      "The Ajuran Sultanate built hydraulic engineering and a centralized state. The Adal Sultanate, led by Imam Ahmad Gurey, fought Ethiopia in a 16th-century war.",
    bodyTr:
      "Ajuran Sultanlığı, su mühendisliği ve merkezi bir devlet inşa etti. İmam Ahmed Gurey önderliğindeki Adal Sultanlığı, 16. yüzyılda Etiyopya ile savaştı.",
  },
  {
    id: "colonial",
    era: "Colonial",
    dateEn: "1880s – 1941",
    dateTr: "1880'ler – 1941",
    titleEn: "Scramble for the Horn",
    titleTr: "Boynuz için Yarış",
    bodyEn:
      "Britain, Italy, and France partitioned Somali lands. Sayyid Mohammed Abdullah Hassan led a 20-year Dervish resistance (1899–1920) against colonial rule.",
    bodyTr:
      "İngiltere, İtalya ve Fransa, Somali topraklarını böldü. Seyyid Muhammed Abdullah Hasan, sömürgeciliğe karşı 20 yıllık Dervish direnişine (1899–1920) önderlik etti.",
  },
  {
    id: "independence",
    era: "Independence",
    dateEn: "1 July 1960",
    dateTr: "1 Temmuz 1960",
    titleEn: "Birth of the Republic",
    titleTr: "Cumhuriyetin Doğuşu",
    bodyEn:
      "British Somaliland (26 June) and Italian Somaliland (1 July) united as the Somali Republic. Aden Abdullah Osman became the first president.",
    bodyTr:
      "İngiliz Somalisi (26 Haziran) ile İtalyan Somalisi (1 Temmuz) birleşerek Somali Cumhuriyeti'ni kurdu. Aden Abdullah Osman ilk cumhurbaşkanı oldu.",
  },
  {
    id: "barre",
    era: "Military Rule",
    dateEn: "1969 – 1991",
    dateTr: "1969 – 1991",
    titleEn: "The Barre Era",
    titleTr: "Barre Dönemi",
    bodyEn:
      "Siad Barre seized power in a coup and ruled as a socialist strongman. The 1977 Ogaden War and clan repression hollowed out the state by the late 1980s.",
    bodyTr:
      "Siad Barre bir darbeyle iktidarı aldı ve sosyalist bir güçlü adam olarak yönetti. 1977 Ogaden Savaşı ve klan baskıları 1980'lerin sonunda devleti çökertti.",
  },
  {
    id: "civilwar",
    era: "Collapse",
    dateEn: "1991 – 2012",
    dateTr: "1991 – 2012",
    titleEn: "Civil War & Transition",
    titleTr: "İç Savaş ve Geçiş",
    bodyEn:
      "Barre's fall in 1991 triggered civil war, famine, and statelessness. Somaliland declared self-rule. Transitional governments struggled amid insurgency.",
    bodyTr:
      "Barre'nin 1991'deki düşüşü iç savaşa, kıtlığa ve devletsizliğe yol açtı. Somaliland özerkliğini ilan etti. Geçiş hükümetleri isyan ortamında mücadele etti.",
  },
  {
    id: "federal",
    era: "Rebuilding",
    dateEn: "2012 – Today",
    dateTr: "2012 – Bugün",
    titleEn: "Federal Republic",
    titleTr: "Federal Cumhuriyet",
    bodyEn:
      "A new constitution and federal system took hold in 2012. Mogadishu is rebuilding; Somalia joined the East African Community in 2024.",
    bodyTr:
      "2012'de yeni bir anayasa ve federal sistem kuruldu. Mogadişu yeniden inşa ediliyor; Somali 2024'te Doğu Afrika Topluluğu'na katıldı.",
  },
];

export const TOTAL_FRAMES = SCENES.length * SCENE_FRAMES;
