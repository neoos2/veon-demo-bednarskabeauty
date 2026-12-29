// Facts for the homepage: only from design/concept.md and veon/client.json (prices from the client's site, 29.12.2026).
export const links = {
  booking: "https://cbox.mobi/go/bednarska",
  phoneHref: "tel:+380679009707",
  phoneText: "+38 (067) 900 97 07",
  direct: "https://ig.me/m/beauty.center.lviv",
  instagram: "https://www.instagram.com/beauty.center.lviv/",
  facebook: "https://www.facebook.com/Bednarskabeautycenter/",
  email: "bednarskabeautycenter@gmail.com",
  map: "https://www.google.com/maps/search/?api=1&query=%D0%B2%D1%83%D0%BB.%20%D0%9C%D0%B0%D1%82%D0%B5%D0%B9%D0%BA%D0%B0%2C%206%2C%20%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%2C%20Premier%20Hotel%20Dnister",
};

export const nav = [
  { href: "#services", label: "Послуги" },
  { href: "#space", label: "Простір" },
  { href: "#occasion", label: "Весілля" },
  { href: "#courses", label: "Курси" },
  { href: "#shop", label: "Крамничка" },
  { href: "#visit", label: "Контакти" },
];

export interface PriceItem { name: string; price: string; }
export interface PriceGroup { title: string; items: PriceItem[]; }

export const priceGroups: PriceGroup[] = [
  { title: "Волосся", items: [
    { name: "Стрижка для жінок", price: "від 1300 грн" },
    { name: "Стрижка для чоловіків", price: "від 800 грн" },
    { name: "Зачіска", price: "від 1300 грн" },
    { name: "Фарбування волосся", price: "від 1700 грн" },
  ] },
  { title: "Руки й ноги", items: [
    { name: "Манікюр", price: "від 500 грн" },
    { name: "Педикюр", price: "від 650 грн" },
  ] },
  { title: "Обличчя", items: [
    { name: "Макіяж", price: "від 1100 грн" },
    { name: "Моделювання брів", price: "від 500 грн" },
    { name: "Ламінування вій", price: "від 1400 грн" },
    { name: "Перманентний макіяж", price: "від 5000 грн" },
    { name: "Косметологія, консультація", price: "250 грн" },
  ] },
  { title: "Тіло", items: [
    { name: "Масаж тіла", price: "від 800 грн" },
  ] },
];

export const express = [
  "зачіска або укладка + макіяж",
  "фарбування волосся + брови",
  "відновлення волосся + брови",
  "манікюр + брови",
  "ламінування вій + брови",
  "нарощення вій + брови",
];

export const reviews = [
  { text: "Дуже подобається ставлення до клієнта, чистота та атмосфера. Олексій Красильников — спеціаліст найвищого рівня! Однозначно рекомендую. P.S. Ціни, звісно, не з дешевих, проте я точно знаю за що я плачу і чому.", author: "Ярослав Захарчук" },
  { text: "Дуже задоволена. Майстер манікюру Анастасія найкраща у своїй справі. Завжди доброзичливий та привітний колектив. Великий вибір якісної косметики.", author: "Олена Валєєва" },
  { text: "Улюблений центр краси! Сервіс, атмосфера і всі необхідні майстри в одному місці.", author: "Blog 360" },
];

export const weddingPrices: PriceItem[] = [
  { name: "Весільний макіяж", price: "2500 грн" },
  { name: "Пробний весільний макіяж", price: "1800 грн" },
  { name: "Зачіска", price: "від 1300 грн" },
];

export const coursesPro = [
  "Базовий курс «Make-up PRO»",
  "«Make-up Expert» — підвищення кваліфікації",
  "«Brow Master»",
  "Довготривала укладка брів",
  "Ламінування вій",
];

export const coursesSelf = [
  { name: "«Make-up для себе»", note: "заняття 2 години", price: "3000 грн" },
  { name: "«Укладка для себе»", note: "2 години, індивідуально", price: "2500 грн" },
  { name: "Beauty-клас «Make-up. Твоя перша косметичка»", note: "для дівчат 9–14 років, у групі від п’яти учасниць", price: "800 грн з особи" },
];

export const products = [
  { img: "shop-contour", name: "Палетка для контурування обличчя Charlotte Tilbury Filmstar Bronze & Glow", price: "3000 грн", alt: "Відкрита палетка для контурування Charlotte Tilbury з бронзером і хайлайтером" },
  { img: "shop-palette", name: "Палетка тіней для очей Charlotte Tilbury The Luxury Palette / Pillow Talk", price: "2700 грн", alt: "Палетка тіней Charlotte Tilbury Pillow Talk у рожево-бежевих відтінках" },
  { img: "shop-wand", name: "Кремовий хайлайтер Charlotte Tilbury Beauty Light Wand Pillow Talk Original", price: "1800 грн", alt: "Кремовий хайлайтер Charlotte Tilbury Beauty Light Wand у рожевій тубі" },
];
