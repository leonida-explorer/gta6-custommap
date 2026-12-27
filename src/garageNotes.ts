// fork: how to get each garage, in Turkish, shown in the pin's popup instead of the synced description
// (which is a price at most, and wrong for a few reward garages). Kept out of public/data so the weekly
// upstream sync never conflicts with it. Checked against several guides, December 2026.
import { lang } from "./i18n";

export type GarageNote = {
  /** The synced name, so a note never lands on another pin should the ids ever move. */
  name: string;
  from: string;
  until: string;
  /** Can be lost for good. */
  missable?: true;
  rows: [label: string, value: string][];
  how: string[];
};

const NO_LIMIT = "Sınır yok";
const free = (spots: number, ...rows: [string, string][]): [string, string][] => [
  ["Fiyat", "Ücretsiz"],
  ["Kapasite", `${spots} araç`],
  ...rows,
];
const bought = (name: string, price: string, gold: string, extra?: string): GarageNote => ({
  name,
  from: "Chapter 2, Daily Driver görevinden sonra",
  until: NO_LIMIT,
  rows: [
    ["Fiyat", `${price} (BuckMe Gold ile ${gold})`],
    ["Kapasite", "1 araç"],
  ],
  how: [
    "Port Gellhorn'da Moses'ın verdiği Daily Driver görevini bitir. Ana hikâyede, kaçmaz.",
    "Telefonda açılan Vice City Real Estate uygulamasına gir.",
    "Listeden bu garajı seç ve satın al. BuckMe Gold seviyesindeysen %20 indirim uygulanır.",
    ...(extra ? [extra] : []),
  ],
});
const story = (name: string, mission: string, chapter: number, spots: number, extra: string): GarageNote => ({
  name,
  from: `Chapter ${chapter}, ${mission} görevinden sonra`,
  until: `${NO_LIMIT}, kaçmaz`,
  rows: free(spots),
  how: [`Ana hikâyede ${mission} görevini bitir.`, extra],
});
const AUTO = "Garaj kendiliğinden senin olur, ayrıca bir şey yapman gerekmez.";

const vanessa = (name: string): GarageNote => ({
  name,
  from: "Chapter 3 başı, Welcome to Vice City görevinden sonra",
  until: "The Cartel Heist görevine başlamadan önce",
  missable: true,
  rows: free(1, ["İçindeki araç", "Vanessa'nın pembe Pfister Growler'ı"], ["Kapı kodu", "92665"]),
  how: [
    "Boobie'nin Bayside'daki dairesine git (Bayside Apartments, 201).",
    "Yatak odasındaki Vanessa'nın laptopunu aç.",
    "Şifre için sırayla Muffins, Queen ve 15'i seç. İpuçları dairede: koridordaki köpek fotoğrafı ve yatak odasındaki not.",
    "Laptopta Unknown'dan gelen mesajı oku. Garajın kodu orada. Bunu yapmadan kodu girmek işe yaramıyor.",
    "La Perle'de Auntie's Place'in arkasındaki otoparka git. Aradığın, yanında pembe fiyonk çizili gri kapı.",
    "Tuş takımına 92665 yaz ve Growler'ı dışarı sür. Araç da garaj da kalıcı olarak senin olur.",
    "Chapter 4 başlayınca daireye bir daha giremezsin, laptop da gider.",
  ],
});

export const GARAGE_NOTES: Record<string, GarageNote> = {
  // --- Hidden and side-mission garages ---
  "garage-016": vanessa("Del Rio Boulevard Garage (Vanessa's)"),
  "safehouse-007": vanessa("Del Rio Boulevard Garage"),
  "garage-017": {
    name: "Southside Storage",
    from: "Chapter 3, Dealer's Choice görevinden sonra",
    until: "Hikâyenin yaklaşık %50'si. Rehberler %46 ile %55 arasında farklı sınırlar veriyor",
    missable: true,
    rows: free(1, ["İçindeki araç", "1010 Cheetah ('95 Grotti Cheetah)"], ["Kapı kodu", "1010"]),
    how: [
      "Snapmatic'te @1010'un \"New 1010 X Grotti Collab\" gönderisini bul ve yorumlarını aç. Görev böyle başlar.",
      "Gönderi çıkmıyorsa bu garajın önüne gelip Snapmatic'e tekrar bak ya da kaydı birkaç kez yeniden yükle.",
      "Beş resmi telefonun Camera uygulamasıyla çek, WAiNK ile değil. Gönderiyi görmeden çekilen fotoğraf sayılmaz.",
      "Rockridge: Parlor Apartments'ın çatısından batıdaki yuvarlak binanın çatısını çek.",
      "Downtown 1: Ofis binasının çatısında kuzeybatı köşesinden, batıdaki alçak binanın çatısını çek.",
      "Downtown 2: Yüksek kulenin çatısındaki güney antenin en tepesine tırman, aşağıdaki çatıyı çek.",
      "Ocean Beach: Effluvia Bar'ın kuzeybatısındaki kaldırımdan otoparkın boyalı alt yüzünü çek.",
      "Crosstown: Mule City Line istasyonunun güneyinde bekle, tren durunca üstündeki resmi çek.",
      "Beşincisinden sonra bu garajın ipucu gelir. Kapıya 1010 yaz.",
      "Cheetah'yı elinde tutmak için Pay 'n' Spray'de tescil ettir.",
    ],
  },
  "garage-018": {
    name: "Domestic Timbers",
    from: "Chapter 3'te başlar, Chapter 4'te biter",
    until: "Bilinen bir sınır yok",
    rows: free(1, ["İçindeki araç", "Raul'un Pegassi Tempesta'sı"]),
    how: [
      "Chapter 3'te Clonin' Keys, Makin' GS görevini bitir. Randy's Wish List açılır.",
      "Listedeki 15 arabayı çalıp Randy'ye teslim et. İpucu için her teslimattan sonra Randy'yi ara.",
      "Chapter 4'te Randy'nin sonraki işlerini yap: ¡Dale Mamba! ve Mansion Thrax.",
      "Birkaç oyun günü bekle, Delivery Day gelir. Arabaları limana ulaştır, 25.000 dolar alırsın.",
      "Randy tekrar arayınca Balsero'daki bu garaja gel. Tempesta ve garaj senin olur.",
      "Dikkat: Vanessa'nın pembe Growler'ı gibi özel araçları Randy'ye verme, geri alamazsın.",
      "Delivery Day hiç gelmezse, oyuncular Thrax görevini diğer karakterle tekrar oynamayı öneriyor.",
    ],
  },
  "garage-015": {
    name: "Scuttlebutt Drive Garage",
    from: "Chapter 1, Feng Shui görevinden sonra. Bitirmek genelde Chapter 3'ü bulur",
    until: "Bilinen bir sınır yok",
    rows: free(1, ["Ödül araç", "Imponte Blazin' Phoenix"]),
    how: [
      "Jason'la oyna ve Cal'ın balık mesajlarını oku. Okunmamış mesaj zinciri durdurabilir.",
      "1. Stoplight Parrotfish, 0,9 kg üstü: Key Lento'nun batısındaki adalar, Small Saltwater Lure.",
      "2. Atlantic Spadefish, 2,7 kg üstü: Key Lento'nun güneyi, Medium Saltwater Lure.",
      "3. Channel Catfish, 2,8 kg üstü: Buckskin Swamp, Medium Freshwater Lure.",
      "4. Permit, 9,1 kg üstü: Catalan Key'in güney ucu, Large Saltwater Lure.",
      "5. Cobia, 9,6 kg üstü: Ocean Beach'in doğusunda açık deniz, Large Saltwater Lure.",
      "Her balığı tutunca çıkan kartta X'e basıp fotoğrafı Cal'a yolla.",
      "Yeni mesaj gelmezse Jason'ın yerinde birkaç gün uyu.",
      "Cal arayınca Key Lento'daki Coastal Auto Care'de Joey'le konuş. Phoenix avluda, garaj ise burada, kano dükkânının arkasında.",
    ],
  },
  "garage-020": {
    name: "Diablo Roofing Garage",
    from: "Chapter 2. Taramalara Chapter 1'de başlayabilirsin",
    until: "Bilinen bir sınır yok",
    rows: free(1, ["İçindeki araç", "Dinka Ahol Blista"], ["Ek ödül", "25.000 dolar"]),
    how: [
      "112 Ahol Street Art parçasının hepsini telefondaki WAiNK ile tara. Haritada Ahol Street Art olarak kayıtlılar.",
      "111 tanesi Chapter 1'de taranabilir, sonuncusu Chapter 2'de açılır.",
      "Hepsi bitince burayı gösteren bir mesaj gelir.",
      "Kapıyı aç. Garaj, içindeki araç ve para senin olur.",
    ],
  },
  "garage-021": {
    name: "McClane Garage",
    from: "Ana hikâye bittikten sonra",
    until: NO_LIMIT,
    rows: free(1, ["İçindeki araç", "Jason'ın '70 Ganado'su"], ["Ek ödül", "Brian's 1922 tabancası"]),
    how: [
      "Ana hikâyeyi bitir. Ondan önce kepenk açılmaz.",
      "East Hamlet'te Big Shots silahçısının yanındaki ara yola gir.",
      "Yolun sonundaki kepengi aç, kod gerekmez.",
      "Arabayı dışarı sür, garaj senin olur.",
      "Çıkmadan arkadaki çift kapıdan ofise geç, tabanca masanın üstünde.",
    ],
  },
  // --- Story garages ---
  "garage-010": story("Port Gellhorn Station Garage", "Daily Driver", 2, 1, "Moses garajı mesajla hediye eder."),
  "garage-011": story("Thompson Court Garage", "Company Cars", 4, 2, AUTO),
  "garage-012": story("NE 15th Street Garage", "Operation Savage Glory", 5, 2, AUTO),
  "garage-013": story("Pegassi Residences Garage", "Operation Savage Glory", 5, 3, AUTO),
  // --- Bought ---
  "garage-002": bought("Mitchel Auto Center", "$5,000", "$4,000"),
  "garage-005": bought("Persistence Road Garage", "$9,500", "$7,600"),
  "garage-003": bought("7th Avenue Garage", "$15,000", "$12,000"),
  "garage-009": bought(
    "Store n’ Bolt",
    "$21,000",
    "$16,800",
    "Listede görünmüyorsa Chapter 3'teki Dubious Provenance görevinden sonra tekrar bak.",
  ),
  "garage-006": bought("Wyatt Motors", "$27,000", "$21,600"),
  "garage-004": bought("Vela Rota Drive Garage", "$30,000", "$24,000"),
  "garage-007": bought("Bonita Court Garage", "$42,500", "$34,000"),
  "garage-008": bought("Atlantic Court Garage", "$50,000", "$40,000"),
  // --- Editions and GTA+ ---
  "garage-001": {
    name: "Paradise Garage",
    from: "Chapter 2, Thrillbillies görevinden sonra",
    until: "Bilinen bir sınır yok",
    rows: [
      ["Gereken", "Ultimate Edition"],
      ["Kapasite", "1 araç"],
      ["İçindeki araç", "'67 Vapid Dominator Buggy"],
    ],
    how: ["Thrillbillies görevini bitir.", "Wyman'dan gelen mesajı oku ve Watson Bay'deki Paradise RV Park'a git."],
  },
  "garage-014": {
    name: "Shore Court Garage",
    from: "Chapter 3, Welcome to Vice City görevinden sonra",
    until: "Bilinen bir sınır yok",
    rows: [
      ["Gereken", "Vintage Vice City Pack (ön sipariş)"],
      ["Kapasite", "1 araç"],
      ["İçindeki araç", "'55 Vapid Stanier"],
    ],
    how: ["Paket hesabında yüklüyse Welcome to Vice City görevini bitir, garaj açılır."],
  },
  "garage-019": {
    name: "Caledonia Boulevard Garage (GTA+)",
    from: "Chapter 3",
    until: "GTA+ üyeliğin sürdükçe",
    rows: [
      ["Gereken", "Aktif GTA+ üyeliği"],
      ["Kapasite", "1 araç"],
      ["İçindeki araç", "Annis Venturas BLVD Elegy"],
    ],
    how: ["GTA+ üyeliğin aktifken Chapter 3'e gel.", "Crosstown'daki bu garaja git, araç içeride."],
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const row = ([k, v]: [string, string]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`;

/** The popup's text for a garage, or undefined for any other pin or language. */
export function garageHtml(it: { id: string; name: string }): string | undefined {
  const n = lang === "tr" ? GARAGE_NOTES[it.id] : undefined;
  if (!n || n.name !== it.name) return undefined;
  return `<div class="pop-garage" tabindex="0">
    ${n.missable ? `<p class="pop-missable">Kaçırılabilir</p>` : ""}
    <dl class="pop-facts">${[["Ne zaman", n.from] as [string, string], ["Son tarih", n.until] as [string, string], ...n.rows].map(row).join("")}</dl>
    <h4>Nasıl alınır</h4>
    <ol>${n.how.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
  </div>`;
}
