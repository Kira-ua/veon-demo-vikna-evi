// Facts only from veon/client.json (ids in comments). Nothing here is invented.

export interface Phone { display: string; href: string; }
export interface Office { city: "Київ" | "Харків"; street: string; note?: string; hours: string; mapQuery: string; }

// company.contacts.phones
export const phones: Phone[] = [
  { display: "(050) 413 92 66", href: "tel:+380504139266" },
  { display: "(067) 650 61 84", href: "tel:+380676506184" },
  { display: "(063) 309 89 96", href: "tel:+380633098996" },
];
export const mainPhone = phones[0];

// company.contacts.addresses
export const offices: Office[] = [
  { city: "Київ", street: "вул. Різницька 8, оф. 55", hours: "щодня 10:00–19:00", mapQuery: "Київ, вулиця Різницька 8" },
  { city: "Київ", street: "вул. Єлизавети Чавдар 3, оф. 205", hours: "щодня 10:00–19:00", mapQuery: "Київ, вулиця Єлизавети Чавдар 3" },
  { city: "Харків", street: "вул. Плеханівська 40", note: "окремий вхід", hours: "пн–сб 9:00–18:00", mapQuery: "Харків, вулиця Плеханівська 40" },
];
export const mapHref = (o: Office): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`;

// socials (status: confirmed)
export const socials = [
  { name: "Instagram", href: "https://instagram.com/viknaevi" },
  { name: "Facebook", href: "https://www.facebook.com/viknaevi/" },
  { name: "TikTok", href: "https://www.tiktok.com/@viknaevi" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UClyTJP9PHrEOhr1mqX-IYWg" },
];

// W-F005
export const directions = [
  { title: "Вікна", text: "Металопластикові вікна під ваш розмір: профілі WDS, Salamander і Rehau.", size: "l" },
  { title: "Балкони і лоджії", text: "Скління балконів і лоджій, балконні блоки.", size: "l" },
  { title: "Двері", text: "Виготовлення і монтаж дверей.", size: "s" },
  { title: "Панорамне скління", text: "Скління від підлоги до стелі.", size: "s" },
  { title: "Скління альтанок", text: "Альтанки, засклені під ключ.", size: "s" },
  { title: "Роботи «під ключ»", text: "Замір, виготовлення і монтаж — разом.", size: "s" },
] as const;

// W-F015
export const systems = [
  { brand: "WDS", series: ["5S", "6S", "7S"], country: "Україна" },
  { brand: "Salamander", series: ["2D", "Streamline 76"], country: "Німеччина" },
  { brand: "Rehau", series: ["Euro-Design 60", "Euro-Design 70", "Synego"], country: "Німеччина" },
];

// W-F017
export const team: { name: string; role?: string; years?: string }[] = [
  { name: "Андрій", role: "технічний директор" },
  { name: "Андрій", role: "монтажник", years: "30+" },
  { name: "Антон", role: "замірник" },
  { name: "Руслан", role: "менеджер" },
  { name: "Сергій" },
];

export const futureNote = "Розділ у розробці";
