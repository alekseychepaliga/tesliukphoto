/* ============================================================
   TESLIUK TETIANA — единственный файл, который нужно править,
   чтобы поменять контент сайта.

   Структура (фото, пропорции, раскладка) — общая для двух языков.
   Все тексты лежат в i18n.uk и i18n.en.
   ============================================================ */

window.SITE = {

  /* Язык по умолчанию: "uk" или "en". Выбор посетителя запоминается. */
  defaultLang: "en",

  name: "Teslook Tetiana",

  contact: {
    phone: "+380 66 597 10 51",
    instagram: "https://www.instagram.com/tes.look/",
    telegram: "https://t.me/teslook"
  },

  /* ---------------------------------------------------------
     КОЛЛАЖ НА ПЕРВОМ ЭКРАНЕ.
     Раскладка один в один с макетом. Лента едет по кругу
     бесконечно, все кадры идут ПОД заголовком.
       src   — путь к фото
       x     — отступ слева в % ширины экрана
       w     — ширина в % ширины экрана
       t     — отступ сверху в % высоты экрана
               (минус = кадр подрезан верхним краем)
       ratio — пропорция кадра: "3/2", "4/3", "16/9"
     Блок раскладки шириной 100% экрана повторяется по кругу.
     --------------------------------------------------------- */
  hero: [
    /* блок повторяется по кругу; x и t — в условных единицах раскладки */
    { src: "images/hero/02.webp", x:  1.20, w: 22.0, t:  5.00, ratio: "3/2" },
    { src: "images/hero/01.webp", x: 16.80, w: 13.0, t:  7.50, ratio: "2/3" },
    { src: "images/hero/04.webp", x: 27.60, w: 24.0, t:  2.50, ratio: "3/2" },
    { src: "images/hero/03.webp", x: 45.00, w: 14.0, t:  3.50, ratio: "2/3" },
    { src: "images/hero/07.webp", x:  2.40, w: 14.0, t: 25.00, ratio: "2/3" },
    { src: "images/hero/05.webp", x: 13.80, w: 26.0, t: 27.50, ratio: "3/2" },
    { src: "images/hero/06.webp", x: 32.40, w: 13.0, t: 23.75, ratio: "2/3" },
    { src: "images/hero/08.webp", x: 42.60, w: 12.0, t: 28.12, ratio: "2/3" },
    { src: "images/hero/09.webp", x: 52.80, w: 12.0, t: 43.75, ratio: "2/3" },
    { src: "images/hero/13.webp", x: 61.11, w: 14.0, t: 26.00, ratio: "3/2" },
    { src: "images/hero/10.webp", x: 62.22, w: 22.0, t:  6.00, ratio: "3/2" },
    { src: "images/hero/14.webp", x: 71.67, w: 26.0, t: 27.50, ratio: "3/2" },
    { src: "images/hero/11.webp", x: 77.22, w: 13.0, t:  4.50, ratio: "2/3" },
    { src: "images/hero/12.webp", x: 86.67, w: 22.0, t:  2.00, ratio: "3/2" },
    { src: "images/hero/15.webp", x: 88.89, w: 13.0, t: 23.75, ratio: "2/3" }
  ],

  /* ---------------------------------------------------------
     ПРОЕКТЫ — только структура.
     Названия, описания и локации — в i18n.<язык>.projects.<slug>
     ratio: "portrait" (4:5) | "landscape" | "square"
     --------------------------------------------------------- */
  projects: [
    {
      slug: "drift-mykolaiv",
      category: "Racing",
      year: "2025",
      cover: "images/work/racing/drift-mykolai-v/04.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/racing/drift-mykolai-v/01.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/racing/drift-mykolai-v/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/08.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/10.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/13.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/14.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/racing/drift-mykolai-v/15.webp", ratio: "portrait", w: 3591, h: 5348 },
        { src: "images/work/racing/drift-mykolai-v/16.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/17.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/18.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/19.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/20.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/21.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/drift-mykolai-v/22.webp", ratio: "portrait", w: 3446, h: 5183 }
      ]
    },
    {
      slug: "open-drift",
      category: "Racing",
      year: "2026",
      cover: "images/work/racing/opendrift/16.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/racing/opendrift/01.webp", ratio: "portrait", w: 4000, h: 5266 },
        { src: "images/work/racing/opendrift/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/03.webp", ratio: "portrait", w: 3957, h: 5400 },
        { src: "images/work/racing/opendrift/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/08.webp", ratio: "portrait", w: 3774, h: 5661 },
        { src: "images/work/racing/opendrift/09.webp", ratio: "portrait", w: 3773, h: 5660 },
        { src: "images/work/racing/opendrift/10.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/12.webp", ratio: "portrait", w: 3922, h: 5800 },
        { src: "images/work/racing/opendrift/13.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/14.webp", ratio: "portrait", w: 3876, h: 5797 },
        { src: "images/work/racing/opendrift/15.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/16.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/17.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/18.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/19.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/20.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/21.webp", ratio: "portrait", w: 3836, h: 5754 },
        { src: "images/work/racing/opendrift/22.webp", ratio: "portrait", w: 3858, h: 5787 },
        { src: "images/work/racing/opendrift/23.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/24.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/25.webp", ratio: "portrait", w: 3235, h: 4495 },
        { src: "images/work/racing/opendrift/26.webp", ratio: "portrait", w: 2418, h: 3262 },
        { src: "images/work/racing/opendrift/27.webp", ratio: "portrait", w: 1851, h: 2526 },
        { src: "images/work/racing/opendrift/28.webp", ratio: "portrait", w: 2054, h: 2660 },
        { src: "images/work/racing/opendrift/29.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/30.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/31.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/32.webp", ratio: "portrait", w: 3836, h: 5728 },
        { src: "images/work/racing/opendrift/33.webp", ratio: "portrait", w: 3819, h: 5729 },
        { src: "images/work/racing/opendrift/34.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/35.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/36.webp", ratio: "portrait", w: 3808, h: 5587 },
        { src: "images/work/racing/opendrift/37.webp", ratio: "portrait", w: 1884, h: 2829 },
        { src: "images/work/racing/opendrift/38.webp", ratio: "portrait", w: 3017, h: 4690 },
        { src: "images/work/racing/opendrift/39.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/40.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/racing/opendrift/41.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/42.webp", ratio: "portrait", w: 4000, h: 5694 },
        { src: "images/work/racing/opendrift/43.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/44.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/racing/opendrift/45.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/46.webp", ratio: "portrait", w: 3699, h: 5106 },
        { src: "images/work/racing/opendrift/47.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/48.webp", ratio: "portrait", w: 2413, h: 3271 },
        { src: "images/work/racing/opendrift/49.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/racing/opendrift/50.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/51.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/racing/opendrift/52.webp", ratio: "landscape", w: 3382, h: 1900 },
        { src: "images/work/racing/opendrift/53.webp", ratio: "landscape", w: 3456, h: 1899 }
      ]
    },
    {
      slug: "car-aestetic",
      category: "Automotive",
      year: "2026",
      cover: "images/work/automotive/car-aestetic/06.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/automotive/car-aestetic/01.webp", ratio: "portrait", w: 3883, h: 5824 },
        { src: "images/work/automotive/car-aestetic/03.webp", ratio: "portrait", w: 3935, h: 5911 },
        { src: "images/work/automotive/car-aestetic/04.webp", ratio: "portrait", w: 3935, h: 5467 },
        { src: "images/work/automotive/car-aestetic/06.webp", ratio: "portrait", w: 3763, h: 5645 },
        { src: "images/work/automotive/car-aestetic/07.webp", ratio: "portrait", w: 3647, h: 5363 },
        { src: "images/work/automotive/car-aestetic/08.webp", ratio: "portrait", w: 4000, h: 5473 },
        { src: "images/work/automotive/car-aestetic/09.webp", ratio: "portrait", w: 4000, h: 5470 },
        { src: "images/work/automotive/car-aestetic/10.webp", ratio: "portrait", w: 4000, h: 5315 },
        { src: "images/work/automotive/car-aestetic/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/13.webp", ratio: "portrait", w: 3791, h: 5687 },
        { src: "images/work/automotive/car-aestetic/14.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/15.webp", ratio: "portrait", w: 3907, h: 5860 },
        { src: "images/work/automotive/car-aestetic/16.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/automotive/car-aestetic/17.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/18.webp", ratio: "portrait", w: 3800, h: 5196 },
        { src: "images/work/automotive/car-aestetic/19.webp", ratio: "portrait", w: 3863, h: 5795 },
        { src: "images/work/automotive/car-aestetic/20.webp", ratio: "portrait", w: 3962, h: 5577 },
        { src: "images/work/automotive/car-aestetic/21.webp", ratio: "portrait", w: 3943, h: 5534 },
        { src: "images/work/automotive/car-aestetic/22.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/23.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/24.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/25.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/26.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/27.webp", ratio: "portrait", w: 3863, h: 5550 },
        { src: "images/work/automotive/car-aestetic/28.webp", ratio: "portrait", w: 3829, h: 5743 },
        { src: "images/work/automotive/car-aestetic/29.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/30.webp", ratio: "portrait", w: 4000, h: 5135 },
        { src: "images/work/automotive/car-aestetic/31.webp", ratio: "portrait", w: 3281, h: 5193 },
        { src: "images/work/automotive/car-aestetic/32.webp", ratio: "landscape", w: 5833, h: 3889 },
        { src: "images/work/automotive/car-aestetic/33.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/automotive/car-aestetic/34.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/automotive/car-aestetic/35.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/36.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/37.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/automotive/car-aestetic/38.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/39.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/automotive/car-aestetic/40.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "barbershop-stories",
      category: "Commerce",
      year: "2026",
      cover: "images/work/commerce/barbershop-stories/07.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/commerce/barbershop-stories/01.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/barbershop-stories/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/barbershop-stories/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/barbershop-stories/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/barbershop-stories/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/barbershop-stories/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/barbershop-stories/07.webp", ratio: "portrait", w: 3807, h: 5711 },
        { src: "images/work/commerce/barbershop-stories/08.webp", ratio: "portrait", w: 3455, h: 5183 }
      ]
    },
    {
      slug: "circus-shoots",
      category: "Commerce",
      year: "2026",
      cover: "images/work/commerce/circus-shoots/09.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/commerce/circus-shoots/01.webp", ratio: "landscape", w: 5573, h: 4000 },
        { src: "images/work/commerce/circus-shoots/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/circus-shoots/03.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/circus-shoots/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/circus-shoots/05.webp", ratio: "landscape", w: 5432, h: 3727 },
        { src: "images/work/commerce/circus-shoots/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/circus-shoots/07.webp", ratio: "portrait", w: 4000, h: 5708 },
        { src: "images/work/commerce/circus-shoots/08.webp", ratio: "portrait", w: 3926, h: 5889 },
        { src: "images/work/commerce/circus-shoots/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/circus-shoots/10.webp", ratio: "portrait", w: 3746, h: 5619 },
        { src: "images/work/commerce/circus-shoots/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/circus-shoots/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/circus-shoots/13.webp", ratio: "portrait", w: 3050, h: 4424 },
        { src: "images/work/commerce/circus-shoots/14.webp", ratio: "portrait", w: 3175, h: 4664 },
        { src: "images/work/commerce/circus-shoots/15.webp", ratio: "portrait", w: 3660, h: 5307 },
        { src: "images/work/commerce/circus-shoots/16.webp", ratio: "landscape", w: 4034, h: 3190 },
        { src: "images/work/commerce/circus-shoots/17.webp", ratio: "portrait", w: 3548, h: 5512 },
        { src: "images/work/commerce/circus-shoots/18.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/circus-shoots/19.webp", ratio: "portrait", w: 3877, h: 5507 },
        { src: "images/work/commerce/circus-shoots/20.webp", ratio: "portrait", w: 3812, h: 5351 },
        { src: "images/work/commerce/circus-shoots/21.webp", ratio: "portrait", w: 3733, h: 5871 }
      ]
    },
    {
      slug: "homies-workshop",
      category: "Commerce",
      year: "2025",
      cover: "images/work/commerce/homies-workshop/12.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/commerce/homies-workshop/01.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/08.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/10.webp", ratio: "landscape", w: 5892, h: 3928 },
        { src: "images/work/commerce/homies-workshop/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/13.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/14.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/homies-workshop/15.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/16.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/17.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/18.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/19.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/20.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/21.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/22.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/23.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/24.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/25.webp", ratio: "portrait", w: 3971, h: 5378 },
        { src: "images/work/commerce/homies-workshop/26.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/homies-workshop/27.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/28.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/29.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/30.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/31.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/homies-workshop/32.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "range-rover",
      category: "Commerce",
      year: "2026",
      cover: "images/work/commerce/range-rover/11.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/commerce/range-rover/01.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/range-rover/02.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/range-rover/03.webp", ratio: "landscape", w: 5997, h: 3998 },
        { src: "images/work/commerce/range-rover/04.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/range-rover/05.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/range-rover/06.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/range-rover/07.webp", ratio: "landscape", w: 5576, h: 3882 },
        { src: "images/work/commerce/range-rover/08.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/range-rover/09.webp", ratio: "landscape", w: 5638, h: 3841 },
        { src: "images/work/commerce/range-rover/10.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/range-rover/11.webp", ratio: "landscape", w: 6000, h: 4000 }
      ]
    },
    {
      slug: "toyota-hilux",
      category: "Commerce",
      year: "2026",
      cover: "images/work/commerce/toyota-hilux/05.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/commerce/toyota-hilux/01.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/toyota-hilux/02.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/toyota-hilux/03.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/toyota-hilux/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/toyota-hilux/05.webp", ratio: "portrait", w: 2082, h: 3335 },
        { src: "images/work/commerce/toyota-hilux/06.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/toyota-hilux/07.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/toyota-hilux/08.webp", ratio: "landscape", w: 5905, h: 4179 },
        { src: "images/work/commerce/toyota-hilux/09.webp", ratio: "landscape", w: 6000, h: 4000 }
      ]
    },
    {
      slug: "toyota-yaris",
      category: "Commerce",
      year: "2026",
      cover: "images/work/commerce/toyota-yaris/09.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/commerce/toyota-yaris/01.webp", ratio: "portrait", w: 3716, h: 5574 },
        { src: "images/work/commerce/toyota-yaris/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/toyota-yaris/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/toyota-yaris/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/toyota-yaris/05.webp", ratio: "landscape", w: 5799, h: 4000 },
        { src: "images/work/commerce/toyota-yaris/06.webp", ratio: "portrait", w: 4000, h: 5799 },
        { src: "images/work/commerce/toyota-yaris/07.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/toyota-yaris/08.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/toyota-yaris/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/toyota-yaris/10.webp", ratio: "portrait", w: 4000, h: 5919 },
        { src: "images/work/commerce/toyota-yaris/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/commerce/toyota-yaris/12.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/commerce/toyota-yaris/13.webp", ratio: "portrait", w: 2773, h: 4160 }
      ]
    },
    {
      slug: "catwooman",
      category: "CarStories",
      year: "2026",
      cover: "images/work/carstories/catwooman/01.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/carstories/catwooman/01.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/catwooman/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/catwooman/03.webp", ratio: "portrait", w: 3758, h: 5595 },
        { src: "images/work/carstories/catwooman/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/catwooman/05.webp", ratio: "portrait", w: 3772, h: 5516 },
        { src: "images/work/carstories/catwooman/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/catwooman/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/catwooman/08.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "oleksii-carburetors",
      category: "CarStories",
      year: "2026",
      cover: "images/work/carstories/oleksii-carburtors/02.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/carstories/oleksii-carburtors/01.webp", ratio: "portrait", w: 4000, h: 5728 },
        { src: "images/work/carstories/oleksii-carburtors/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/oleksii-carburtors/03.webp", ratio: "portrait", w: 3342, h: 4529 },
        { src: "images/work/carstories/oleksii-carburtors/04.webp", ratio: "portrait", w: 2915, h: 3891 },
        { src: "images/work/carstories/oleksii-carburtors/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/oleksii-carburtors/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/oleksii-carburtors/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/oleksii-carburtors/08.webp", ratio: "portrait", w: 3273, h: 4237 },
        { src: "images/work/carstories/oleksii-carburtors/09.webp", ratio: "portrait", w: 3836, h: 5754 },
        { src: "images/work/carstories/oleksii-carburtors/10.webp", ratio: "portrait", w: 1187, h: 1456 },
        { src: "images/work/carstories/oleksii-carburtors/11.webp", ratio: "landscape", w: 2496, h: 1634 },
        { src: "images/work/carstories/oleksii-carburtors/12.webp", ratio: "portrait", w: 1716, h: 2233 },
        { src: "images/work/carstories/oleksii-carburtors/13.webp", ratio: "portrait", w: 1653, h: 2059 },
        { src: "images/work/carstories/oleksii-carburtors/14.webp", ratio: "portrait", w: 3582, h: 4651 },
        { src: "images/work/carstories/oleksii-carburtors/15.webp", ratio: "portrait", w: 4000, h: 5774 },
        { src: "images/work/carstories/oleksii-carburtors/16.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/oleksii-carburtors/17.webp", ratio: "portrait", w: 2261, h: 3206 }
      ]
    },
    {
      slug: "olga-carina-aa60",
      category: "CarStories",
      year: "2026",
      cover: "images/work/carstories/olga-carina-aa60/10.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/carstories/olga-carina-aa60/01.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/02.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/carstories/olga-carina-aa60/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/06.webp", ratio: "portrait", w: 3619, h: 5429 },
        { src: "images/work/carstories/olga-carina-aa60/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/08.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/10.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/13.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/olga-carina-aa60/14.webp", ratio: "portrait", w: 3931, h: 5897 },
        { src: "images/work/carstories/olga-carina-aa60/15.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "touge-jdm-garage",
      category: "CarStories",
      year: "2026",
      cover: "images/work/carstories/touge-jdm-garage/07.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/carstories/touge-jdm-garage/01.webp", ratio: "portrait", w: 3748, h: 5324 },
        { src: "images/work/carstories/touge-jdm-garage/02.webp", ratio: "portrait", w: 3309, h: 5060 },
        { src: "images/work/carstories/touge-jdm-garage/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/05.webp", ratio: "portrait", w: 2218, h: 3025 },
        { src: "images/work/carstories/touge-jdm-garage/06.webp", ratio: "portrait", w: 1908, h: 2749 },
        { src: "images/work/carstories/touge-jdm-garage/07.webp", ratio: "portrait", w: 3895, h: 5843 },
        { src: "images/work/carstories/touge-jdm-garage/08.webp", ratio: "portrait", w: 3211, h: 4545 },
        { src: "images/work/carstories/touge-jdm-garage/09.webp", ratio: "portrait", w: 3941, h: 5912 },
        { src: "images/work/carstories/touge-jdm-garage/10.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/12.webp", ratio: "landscape", w: 5765, h: 3843 },
        { src: "images/work/carstories/touge-jdm-garage/13.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/14.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/15.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/16.webp", ratio: "portrait", w: 3311, h: 5374 },
        { src: "images/work/carstories/touge-jdm-garage/17.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/18.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/19.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/20.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/touge-jdm-garage/21.webp", ratio: "landscape", w: 6000, h: 4000 }
      ]
    },
    {
      slug: "toyota-mark-ii",
      category: "CarStories",
      year: "2026",
      cover: "images/work/carstories/toyota-mark-ii/13.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/carstories/toyota-mark-ii/01.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/carstories/toyota-mark-ii/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/toyota-mark-ii/03.webp", ratio: "portrait", w: 3869, h: 5803 },
        { src: "images/work/carstories/toyota-mark-ii/04.webp", ratio: "portrait", w: 3861, h: 5791 },
        { src: "images/work/carstories/toyota-mark-ii/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/toyota-mark-ii/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/toyota-mark-ii/07.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/carstories/toyota-mark-ii/08.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/toyota-mark-ii/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/toyota-mark-ii/10.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/toyota-mark-ii/11.webp", ratio: "portrait", w: 2916, h: 4374 },
        { src: "images/work/carstories/toyota-mark-ii/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/toyota-mark-ii/13.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/toyota-mark-ii/14.webp", ratio: "landscape", w: 6000, h: 4000 }
      ]
    },
    {
      slug: "vlad-2107",
      category: "CarStories",
      year: "2026",
      cover: "images/work/carstories/vlad-2107/01.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/carstories/vlad-2107/01.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/02.webp", ratio: "landscape", w: 4000, h: 3033 },
        { src: "images/work/carstories/vlad-2107/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/06.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/carstories/vlad-2107/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/08.webp", ratio: "portrait", w: 3655, h: 5086 },
        { src: "images/work/carstories/vlad-2107/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/10.webp", ratio: "portrait", w: 3940, h: 5816 },
        { src: "images/work/carstories/vlad-2107/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/13.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-2107/14.webp", ratio: "portrait", w: 3791, h: 5686 },
        { src: "images/work/carstories/vlad-2107/15.webp", ratio: "portrait", w: 3843, h: 5764 }
      ]
    },
    {
      slug: "vlad-pt-2",
      category: "CarStories",
      year: "2026",
      cover: "images/work/carstories/vlad-pt-2/19.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/carstories/vlad-pt-2/01.webp", ratio: "portrait", w: 3855, h: 5660 },
        { src: "images/work/carstories/vlad-pt-2/02.webp", ratio: "portrait", w: 3955, h: 5987 },
        { src: "images/work/carstories/vlad-pt-2/03.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/carstories/vlad-pt-2/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/08.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/10.webp", ratio: "portrait", w: 3813, h: 5720 },
        { src: "images/work/carstories/vlad-pt-2/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/13.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/14.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/15.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/16.webp", ratio: "portrait", w: 3845, h: 5768 },
        { src: "images/work/carstories/vlad-pt-2/17.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/18.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/19.webp", ratio: "portrait", w: 3779, h: 5668 },
        { src: "images/work/carstories/vlad-pt-2/20.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/carstories/vlad-pt-2/21.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "lera",
      category: "Portraits",
      year: "2025",
      cover: "images/work/portraits/lera/06.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/portraits/lera/01.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/03.webp", ratio: "portrait", w: 3588, h: 5719 },
        { src: "images/work/portraits/lera/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/05.webp", ratio: "portrait", w: 3574, h: 5535 },
        { src: "images/work/portraits/lera/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/08.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/10.webp", ratio: "portrait", w: 3255, h: 4888 },
        { src: "images/work/portraits/lera/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/13.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/portraits/lera/14.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/15.webp", ratio: "portrait", w: 3575, h: 4782 },
        { src: "images/work/portraits/lera/16.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/17.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/lera/18.webp", ratio: "portrait", w: 2733, h: 3950 },
        { src: "images/work/portraits/lera/19.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "attic-memories",
      category: "Portraits",
      year: "2025",
      cover: "images/work/portraits/memoru-na-horyshchi/15.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/portraits/memoru-na-horyshchi/01.webp", ratio: "portrait", w: 3086, h: 3909 },
        { src: "images/work/portraits/memoru-na-horyshchi/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/memoru-na-horyshchi/03.webp", ratio: "portrait", w: 3930, h: 5895 },
        { src: "images/work/portraits/memoru-na-horyshchi/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/memoru-na-horyshchi/05.webp", ratio: "portrait", w: 3835, h: 5757 },
        { src: "images/work/portraits/memoru-na-horyshchi/06.webp", ratio: "portrait", w: 2639, h: 3968 },
        { src: "images/work/portraits/memoru-na-horyshchi/07.webp", ratio: "portrait", w: 3271, h: 5008 },
        { src: "images/work/portraits/memoru-na-horyshchi/08.webp", ratio: "landscape", w: 6000, h: 4000 },
        { src: "images/work/portraits/memoru-na-horyshchi/09.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/memoru-na-horyshchi/10.webp", ratio: "portrait", w: 3777, h: 5514 },
        { src: "images/work/portraits/memoru-na-horyshchi/11.webp", ratio: "portrait", w: 2795, h: 3773 },
        { src: "images/work/portraits/memoru-na-horyshchi/12.webp", ratio: "portrait", w: 3679, h: 5222 },
        { src: "images/work/portraits/memoru-na-horyshchi/13.webp", ratio: "portrait", w: 3416, h: 4716 },
        { src: "images/work/portraits/memoru-na-horyshchi/14.webp", ratio: "portrait", w: 3459, h: 5189 },
        { src: "images/work/portraits/memoru-na-horyshchi/15.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/memoru-na-horyshchi/16.webp", ratio: "portrait", w: 4000, h: 5669 }
      ]
    },
    {
      slug: "mens-portrait",
      category: "Portraits",
      year: "2025",
      cover: "images/work/portraits/mens-portret/04.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/portraits/mens-portret/01.webp", ratio: "portrait", w: 2979, h: 3724 },
        { src: "images/work/portraits/mens-portret/02.webp", ratio: "portrait", w: 3582, h: 5154 },
        { src: "images/work/portraits/mens-portret/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/mens-portret/04.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/mens-portret/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/mens-portret/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/mens-portret/07.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "racing-pilots",
      category: "Portraits",
      year: "2026",
      cover: "images/work/portraits/racing-pilots/01.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/portraits/racing-pilots/01.webp", ratio: "portrait", w: 3699, h: 5106 },
        { src: "images/work/portraits/racing-pilots/02.webp", ratio: "portrait", w: 4000, h: 5000 },
        { src: "images/work/portraits/racing-pilots/03.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/racing-pilots/04.webp", ratio: "portrait", w: 3648, h: 5472 },
        { src: "images/work/portraits/racing-pilots/05.webp", ratio: "portrait", w: 2869, h: 4304 },
        { src: "images/work/portraits/racing-pilots/06.webp", ratio: "portrait", w: 3681, h: 5522 },
        { src: "images/work/portraits/racing-pilots/07.webp", ratio: "portrait", w: 3648, h: 5472 },
        { src: "images/work/portraits/racing-pilots/08.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/racing-pilots/09.webp", ratio: "portrait", w: 3419, h: 4893 },
        { src: "images/work/portraits/racing-pilots/10.webp", ratio: "portrait", w: 3199, h: 4799 },
        { src: "images/work/portraits/racing-pilots/11.webp", ratio: "portrait", w: 3496, h: 5244 },
        { src: "images/work/portraits/racing-pilots/12.webp", ratio: "portrait", w: 3090, h: 4635 },
        { src: "images/work/portraits/racing-pilots/13.webp", ratio: "portrait", w: 3783, h: 5675 },
        { src: "images/work/portraits/racing-pilots/14.webp", ratio: "portrait", w: 3766, h: 5757 },
        { src: "images/work/portraits/racing-pilots/15.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/racing-pilots/16.webp", ratio: "portrait", w: 3923, h: 5885 },
        { src: "images/work/portraits/racing-pilots/17.webp", ratio: "portrait", w: 2967, h: 4450 },
        { src: "images/work/portraits/racing-pilots/18.webp", ratio: "portrait", w: 3777, h: 5665 },
        { src: "images/work/portraits/racing-pilots/19.webp", ratio: "portrait", w: 3195, h: 4792 },
        { src: "images/work/portraits/racing-pilots/20.webp", ratio: "portrait", w: 3855, h: 5783 },
        { src: "images/work/portraits/racing-pilots/21.webp", ratio: "portrait", w: 3855, h: 5783 },
        { src: "images/work/portraits/racing-pilots/22.webp", ratio: "portrait", w: 3370, h: 5055 },
        { src: "images/work/portraits/racing-pilots/23.webp", ratio: "portrait", w: 3382, h: 5073 },
        { src: "images/work/portraits/racing-pilots/24.webp", ratio: "portrait", w: 4000, h: 5334 },
        { src: "images/work/portraits/racing-pilots/25.webp", ratio: "portrait", w: 3616, h: 4835 },
        { src: "images/work/portraits/racing-pilots/26.webp", ratio: "portrait", w: 4000, h: 5334 },
        { src: "images/work/portraits/racing-pilots/27.webp", ratio: "portrait", w: 3778, h: 5667 },
        { src: "images/work/portraits/racing-pilots/28.webp", ratio: "portrait", w: 2950, h: 4431 },
        { src: "images/work/portraits/racing-pilots/29.webp", ratio: "portrait", w: 3778, h: 5667 },
        { src: "images/work/portraits/racing-pilots/30.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/racing-pilots/31.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/racing-pilots/32.webp", ratio: "portrait", w: 3663, h: 5538 },
        { src: "images/work/portraits/racing-pilots/33.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "orangery",
      category: "Portraits",
      year: "2025",
      cover: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/03.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/01.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/03.webp", ratio: "portrait", w: 3799, h: 5698 },
        { src: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/04.webp", ratio: "portrait", w: 3687, h: 5530 },
        { src: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/06.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/niha-ne-pamiataiu-iak-zvaty/08.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    },
    {
      slug: "vahan-avakian",
      category: "Portraits",
      year: "2025",
      cover: "images/work/portraits/vahan-avakian/04.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/portraits/vahan-avakian/01.webp", ratio: "portrait", w: 3105, h: 3831 },
        { src: "images/work/portraits/vahan-avakian/02.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/portraits/vahan-avakian/03.webp", ratio: "landscape", w: 5323, h: 3549 },
        { src: "images/work/portraits/vahan-avakian/04.webp", ratio: "portrait", w: 3145, h: 4464 },
        { src: "images/work/portraits/vahan-avakian/05.webp", ratio: "landscape", w: 5572, h: 3715 },
        { src: "images/work/portraits/vahan-avakian/06.webp", ratio: "portrait", w: 2941, h: 4707 }
      ]
    },
    {
      slug: "cats-and-dogs",
      category: "Pets",
      year: "2026",
      cover: "images/work/pets/cats-and-dogs/09.webp",
      ratio: "portrait",
      images: [
        { src: "images/work/pets/cats-and-dogs/01.webp", ratio: "portrait", w: 3596, h: 5162 },
        { src: "images/work/pets/cats-and-dogs/02.webp", ratio: "portrait", w: 3704, h: 4747 },
        { src: "images/work/pets/cats-and-dogs/03.webp", ratio: "portrait", w: 3813, h: 4817 },
        { src: "images/work/pets/cats-and-dogs/04.webp", ratio: "portrait", w: 4000, h: 5671 },
        { src: "images/work/pets/cats-and-dogs/05.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/pets/cats-and-dogs/06.webp", ratio: "portrait", w: 2976, h: 3575 },
        { src: "images/work/pets/cats-and-dogs/07.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/pets/cats-and-dogs/08.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/pets/cats-and-dogs/09.webp", ratio: "portrait", w: 3448, h: 4800 },
        { src: "images/work/pets/cats-and-dogs/10.webp", ratio: "portrait", w: 3847, h: 5957 },
        { src: "images/work/pets/cats-and-dogs/11.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/pets/cats-and-dogs/12.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/pets/cats-and-dogs/13.webp", ratio: "portrait", w: 3513, h: 5176 },
        { src: "images/work/pets/cats-and-dogs/14.webp", ratio: "portrait", w: 4000, h: 5602 },
        { src: "images/work/pets/cats-and-dogs/15.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/pets/cats-and-dogs/16.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/pets/cats-and-dogs/17.webp", ratio: "portrait", w: 4000, h: 6000 },
        { src: "images/work/pets/cats-and-dogs/18.webp", ratio: "portrait", w: 4000, h: 6000 }
      ]
    }
  ],

  /* Лёгкие кадры для шлейфа в блоке услуг */
  trail: {
    Racing: [
      "images/trail/racing/01.webp",
      "images/trail/racing/02.webp",
      "images/trail/racing/03.webp",
      "images/trail/racing/04.webp",
      "images/trail/racing/05.webp",
      "images/trail/racing/06.webp",
      "images/trail/racing/07.webp",
      "images/trail/racing/08.webp",
      "images/trail/racing/09.webp",
      "images/trail/racing/10.webp"
    ],
    Automotive: [
      "images/trail/automotive/01.webp",
      "images/trail/automotive/03.webp",
      "images/trail/automotive/04.webp",
      "images/trail/automotive/06.webp",
      "images/trail/automotive/07.webp",
      "images/trail/automotive/08.webp",
      "images/trail/automotive/09.webp",
      "images/trail/automotive/10.webp"
    ],
    Commerce: [
      "images/trail/commerce/01.webp",
      "images/trail/commerce/02.webp",
      "images/trail/commerce/03.webp",
      "images/trail/commerce/04.webp",
      "images/trail/commerce/05.webp",
      "images/trail/commerce/06.webp",
      "images/trail/commerce/07.webp",
      "images/trail/commerce/08.webp",
      "images/trail/commerce/09.webp",
      "images/trail/commerce/10.webp"
    ],
    CarStories: [
      "images/trail/carstories/01.webp",
      "images/trail/carstories/02.webp",
      "images/trail/carstories/03.webp",
      "images/trail/carstories/04.webp",
      "images/trail/carstories/05.webp",
      "images/trail/carstories/06.webp",
      "images/trail/carstories/07.webp",
      "images/trail/carstories/08.webp",
      "images/trail/carstories/09.webp",
      "images/trail/carstories/10.webp"
    ],
    Portraits: [
      "images/trail/portraits/01.webp",
      "images/trail/portraits/02.webp",
      "images/trail/portraits/03.webp",
      "images/trail/portraits/04.webp",
      "images/trail/portraits/05.webp",
      "images/trail/portraits/06.webp",
      "images/trail/portraits/07.webp",
      "images/trail/portraits/08.webp",
      "images/trail/portraits/09.webp",
      "images/trail/portraits/10.webp"
    ],
    Pets: [
      "images/trail/pets/01.webp",
      "images/trail/pets/02.webp",
      "images/trail/pets/03.webp",
      "images/trail/pets/04.webp",
      "images/trail/pets/05.webp",
      "images/trail/pets/06.webp",
      "images/trail/pets/07.webp",
      "images/trail/pets/08.webp",
      "images/trail/pets/09.webp",
      "images/trail/pets/10.webp"
    ]
  },

  /* Клиенты в бегущей строке — имена собственные, не переводятся */
  clients: [
    { name: "Chayka Drift Spot",                logo: "images/clients/chayka.svg" },
    { name: "Homies Workshop",                  logo: "images/clients/homies.svg" },
    { name: "Auto Girls Club",                  logo: "images/clients/auto-girls-club.svg" },
    { name: "Open Drift UA",                    logo: "images/clients/open-drift.svg" },
    { name: "UDC Ukrainian Drift Championship", logo: "images/clients/udc.svg" },
    { name: "Land Rover",                       logo: "images/clients/land-rover.svg" },
    { name: "Sarofim",                          logo: "images/clients/sarofim.svg" },
    { name: "Toyota",                           logo: "images/clients/toyota.svg" }
  ],

  /* ==========================================================
     ТЕКСТЫ
     ========================================================== */
  i18n: {

    /* ---------------------- УКРАЇНСЬКА ---------------------- */
    uk: {
      htmlLang: "uk",
      label: "UA",

      titles: {
        index:   "Teslook Tetiana — Photographer · перегони, автомобілі, комерція",
        about:   "Про мене — Teslook Tetiana",
        contact: "Контакти — Teslook Tetiana",
        project: "Проєкт — Teslook Tetiana"
      },
      description: "Photographer Тетяна Teslook. Перегони, автомобільна та комерційна зйомка.",

      nav: { work: "Роботи", about: "Про мене", contact: "Контакти", talk: "Напишіть мені" },

      hero: {
        role: "Photographer",
        tagline: "Racing · Automotive · Commerce · Car Stories · Portraits · Pets",
        based: "База — Одеса",
        available: "Працюю по всьому світу",
        scroll: "Гортай",
        tags: ["01 — Racing", "02 — Automotive", "03 — Commerce", "04 — Car Stories", "05 — Portraits", "06 — Pets"]
      },

      sections: {
        selectedWork: "Вибрані роботи",
        whatIShoot:   "Що я знімаю",
        services:     "Послуги",
        servicesNum:  "01 — 06",
        about:        "Про мене",
        aboutSub:     "Тетяна Teslook — Photographer",
        intro:        "Вступ",
        nextProject:  "Наступний проєкт",
        contact:      "Контакти"
      },

      filterAll: "Усі",
      filterEmpty: "Зйомки в цій категорії скоро зʼявляться",
      more2: "Показати ще",
      categories: { Racing: "Racing", Automotive: "Automotive", Commerce: "Commerce", CarStories: "Car Stories", Portraits: "Portraits", Pets: "Pets" },

      services: [
        { title: "Racing",        desc: "Трек, піт-лейн, падок. Репортаж з гоночного вікенду та зйомка для команд і спонсорів." },
        { title: "Automotive",    desc: "Статика і ролінг-шоти. Зйомка автомобілів для дилерів, тюнінг-ательє та приватних власників." },
        { title: "Commerce", desc: "Комерційна зйомка для брендів: предметка, лукбуки, рекламні кампанії та контент для соцмереж." },
        { title: "Car Stories",   desc: "Зйомка власників разом з їхніми машинами — в гаражі, у дворі, на улюбленій дорозі. Живі кадри про те, як люблять своє авто." },
        { title: "Portraits",     desc: "Портретна зйомка в студії та на локації: особисті кадри, портфоліо й контент для соцмереж." },
        { title: "Pets",          desc: "Зйомка тварин — удома, на прогулянці чи в студії. Спокійний темп і багато терпіння." }
      ],

      bio: [
        "Знімаю швидкість і речі, які її оточують. Перегони, автомобільна та комерційна зйомка — три різні дисципліни, в яких мене цікавить одне й те саме: момент, коли людина або машина перестають позувати.",
        "Працюю з гоночними командами, автомобільними брендами та приватними клієнтами. Знімаю на треку, в студії та на локації по всій Україні."
      ],
      facts: ["років знімаю", "гоночних вікендів", "зйомок"],

      teaser: "Мене цікавить момент, коли людина або машина перестають позувати. На треку це частки секунди, у студії — година тиші.",
      more: "Детальніше про мене →",

      meta: { category: "Категорія", year: "Рік", location: "Локація", frames: "Кадрів" },

      projects: {
        "drift-mykolaiv": {
          title: "Race of Masters",
          location: "Миколаїв",
          intro: "Чорно-білий репортаж з миколаївського етапу: дим, фари крізь нього і глядачі впритул до огорожі.",
          captions: []
        },
        "open-drift": {
          title: "Open Drift",
          location: "",
          intro: "Етап Open Drift зблизька: піт-лейн, шоломи на дахах машин і команди за роботою. Найцікавіше тут відбувається між заїздами.",
          captions: []
        },
        "car-aestetic": {
          title: "Car Aesthetic",
          location: "",
          intro: "Спорткари у полі на березі лиману. Знімали на заході, поки світло ще тримало колір.",
          captions: []
        },
        "barbershop-stories": {
          title: "Barbershop Stories",
          location: "",
          intro: "Зйомка для барбершопу: машинка, руки майстра і фактура замість глянцю.",
          captions: []
        },
        "circus-shoots": {
          title: "Circus",
          location: "",
          intro: "Циркова вистава з самої арени: прожектори, грим і юні артисти в русі. Світла мало, рухи швидкі.",
          captions: []
        },
        "homies-workshop": {
          title: "Homies Workshop",
          location: "",
          intro: "Предметна зйомка дисків для майстерні: чорне тло, одне джерело світла і карбон у деталях.",
          captions: []
        },
        "range-rover": {
          title: "Range Rover",
          location: "",
          intro: "Зйомка для дилерського центру: автомобілі в шоурумі та сам салон зовні.",
          captions: []
        },
        "toyota-hilux": {
          title: "Toyota Hilux",
          location: "",
          intro: "Hilux для дилера: деталі кузова, решітка і фактура помаранчевого металіку.",
          captions: []
        },
        "toyota-yaris": {
          title: "Toyota Yaris",
          location: "Одеса",
          intro: "Yaris Cross для Тойота Центру: контент для соцмереж, знятий на вулиці у звичайний робочий день.",
          captions: []
        },
        "catwooman": {
          title: "Catwooman",
          location: "",
          intro: "Образ у масці й салон машини, зняті крізь призму. Найвільніша зйомка з усіх тут.",
          captions: []
        },
        "oleksii-carburetors": {
          title: "Legend of the Southern Palmyra",
          location: "",
          intro: "Майстер, який усе життя працює з карбюраторами. Його майстерня, його руки і світло з-під стелі.",
          captions: []
        },
        "olga-carina-aa60": {
          title: "Carina AA60",
          location: "",
          intro: "Біла Carina AA60 у степу на заході сонця.",
          captions: []
        },
        "touge-jdm-garage": {
          title: "Touge JDM Garage",
          location: "",
          intro: "Гараж, обклеєний стікерами, бірюзовий Civic у фарбі й вечір за роботою.",
          captions: []
        },
        "toyota-mark-ii": {
          title: "Toyota Mark II",
          location: "",
          intro: "Mark II після дощу: широкі арки, сітчасті диски і мокрий асфальт у відображеннях.",
          captions: []
        },
        "vlad-2107": {
          title: "2107",
          location: "",
          intro: "Чорно-біла історія про сімку: кермо, руки і степ за лобовим склом.",
          captions: []
        },
        "vlad-pt-2": {
          title: "Влад, частина 2",
          location: "",
          intro: "Друга зйомка з Владом — цього разу вночі, на бруківці, під ліхтарями.",
          captions: []
        },
        "lera": {
          title: "Pregnancy stories",
          location: "",
          intro: "Домашня зйомка в теплому світлі: плед, рожевий трикотаж і спокій без поз.",
          captions: []
        },
        "attic-memories": {
          title: "Memories",
          location: "",
          intro: "Дідусь і онук на горищі, чорно-білим. Знімала не портрет, а те, як вони дивляться одне на одного.",
          captions: []
        },
        "mens-portrait": {
          title: "Чоловічий портрет",
          location: "",
          intro: "Чоловічий портрет проти світла: твід, водолазка і листя, що лізе в кадр.",
          captions: []
        },
        "racing-pilots": {
          title: "Racing Pilots",
          location: "",
          intro: "Портрети пілотів у паддоку між заїздами — без шоломів і без постановки.",
          captions: []
        },
        "orangery": {
          title: "Оранжерея",
          location: "",
          intro: "Портрет в оранжереї: промені крізь скляний дах, туман і пальто кольору стін.",
          captions: []
        },
        "vahan-avakian": {
          title: "Ваган Авакян",
          location: "",
          intro: "Студійний портрет у темряві: один стілець, одне джерело світла і довга пауза.",
          captions: []
        },
        "cats-and-dogs": {
          title: "Коти і пси",
          location: "",
          intro: "Тварини вдома і на подвірʼї: йорк на капоті, коти на сонці та інші моделі, які не слухаються.",
          captions: []
        }
      },

      contactPage: {
        sub: "Відкрита для зйомок і колаборацій",
        phone: "Телефон",
        socials: "Соцмережі",
        base: "База",
        baseValue: "Одеса, UA — зйомки по всьому світу",
        tgLink: "Звʼязок в Telegram",
        formName: "Як вас звати",
        formContact: "Телеграм або телефон",
        formMsg: "Про зйомку",
        send: "Надіслати",
        mailSubject: "Заявка з сайту",
        mailName: "Імʼя",
        mailContact: "Контакт",
        copied: "Текст скопійовано — вставте його в чат"
      },

      footer: { big1: "Працюймо", big2: "разом" }
    },

    /* ------------------------ ENGLISH ----------------------- */
    en: {
      htmlLang: "en",
      label: "EN",

      titles: {
        index:   "Teslook Tetiana — Photographer · Racing, Automotive, Commerce",
        about:   "About — Teslook Tetiana",
        contact: "Contact — Teslook Tetiana",
        project: "Project — Teslook Tetiana"
      },
      description: "Photographer Tetiana Teslook. Racing, automotive and commercial work.",

      nav: { work: "Work", about: "About", contact: "Contact", talk: "Let’s talk" },

      hero: {
        role: "Photographer",
        tagline: "Racing · Automotive · Commerce · Car Stories · Portraits · Pets",
        based: "Based in Odesa",
        available: "Available worldwide",
        scroll: "Scroll",
        tags: ["01 — Racing", "02 — Automotive", "03 — Commerce", "04 — Car Stories", "05 — Portraits", "06 — Pets"]
      },

      sections: {
        selectedWork: "Selected Work",
        whatIShoot:   "What I shoot",
        services:     "Services",
        servicesNum:  "01 — 06",
        about:        "About",
        aboutSub:     "Tetiana Teslook — Photographer",
        intro:        "Intro",
        nextProject:  "Next project",
        contact:      "Contact"
      },

      filterAll: "All",
      filterEmpty: "Shoots in this category are coming soon",
      more2: "Show more",
      categories: { Racing: "Racing", Automotive: "Automotive", Commerce: "Commerce", CarStories: "Car Stories", Portraits: "Portraits", Pets: "Pets" },

      services: [
        { title: "Racing",     desc: "Track, pit lane, paddock. Race-weekend reportage and shoots for teams and sponsors." },
        { title: "Automotive", desc: "Static and rolling shots. Cars for dealers, tuning shops and private owners." },
        { title: "Commerce", desc: "Commercial work for brands: product, lookbooks, campaigns and social content." },
        { title: "Car Stories",   desc: "Owners together with their cars — in the garage, in the yard, on a favourite road. Living frames about loving your car." },
        { title: "Portraits",     desc: "Portrait sessions in the studio and on location: personal frames, portfolio and social content." },
        { title: "Pets",          desc: "Animals at home, on a walk or in the studio. A calm pace and a lot of patience." }
      ],

      bio: [
        "I shoot speed and the things around it. Racing, automotive and commercial work — three different disciplines where I’m after the same thing: the moment a person or a car stops posing.",
        "I work with racing teams, car brands and private clients. On track, in the studio and on location across Ukraine."
      ],
      facts: ["years shooting", "race weekends", "shoots"],

      teaser: "I’m after the moment a person or a car stops posing. On track that’s a fraction of a second; in the studio, an hour of silence.",
      more: "More about me →",

      meta: { category: "Category", year: "Year", location: "Location", frames: "Frames" },

      projects: {
        "drift-mykolaiv": {
          title: "Race of Masters",
          location: "Mykolaiv",
          intro: "A black-and-white report from the Mykolaiv round: smoke, headlights through it and spectators right up against the fence.",
          captions: []
        },
        "open-drift": {
          title: "Open Drift",
          location: "",
          intro: "An Open Drift round up close: the pit lane, helmets on car roofs, teams at work. The best of it happens between the runs.",
          captions: []
        },
        "car-aestetic": {
          title: "Car Aesthetic",
          location: "",
          intro: "Sports cars in a field by the estuary. Shot at sunset, while the light still held its colour.",
          captions: []
        },
        "barbershop-stories": {
          title: "Barbershop Stories",
          location: "",
          intro: "A shoot for a barbershop: clippers, the barber’s hands and texture instead of gloss.",
          captions: []
        },
        "circus-shoots": {
          title: "Circus",
          location: "",
          intro: "A circus show from the ring itself: spotlights, make-up and young performers in motion. Little light, fast movement.",
          captions: []
        },
        "homies-workshop": {
          title: "Homies Workshop",
          location: "",
          intro: "Product shots of wheels for the workshop: a black backdrop, a single light source and carbon in detail.",
          captions: []
        },
        "range-rover": {
          title: "Range Rover",
          location: "",
          intro: "A shoot for the dealership: cars in the showroom and the building itself.",
          captions: []
        },
        "toyota-hilux": {
          title: "Toyota Hilux",
          location: "",
          intro: "A Hilux for the dealer: body details, the grille and the texture of orange metallic.",
          captions: []
        },
        "toyota-yaris": {
          title: "Toyota Yaris",
          location: "Odesa",
          intro: "A Yaris Cross for the Toyota centre: social content shot outdoors on an ordinary working day.",
          captions: []
        },
        "catwooman": {
          title: "Catwooman",
          location: "",
          intro: "A masked character and a car interior, shot through a prism. The freest shoot of the lot.",
          captions: []
        },
        "oleksii-carburetors": {
          title: "Legend of the Southern Palmyra",
          location: "",
          intro: "A master who has spent his life with carburettors. His workshop, his hands and the light under his ceiling.",
          captions: []
        },
        "olga-carina-aa60": {
          title: "Carina AA60",
          location: "",
          intro: "A white Carina AA60 in the steppe at sunset.",
          captions: []
        },
        "touge-jdm-garage": {
          title: "Touge JDM Garage",
          location: "",
          intro: "A garage covered in stickers, a teal Civic mid-paint and an evening of work.",
          captions: []
        },
        "toyota-mark-ii": {
          title: "Toyota Mark II",
          location: "",
          intro: "A Mark II after rain: wide arches, mesh wheels and wet asphalt in the reflections.",
          captions: []
        },
        "vlad-2107": {
          title: "2107",
          location: "",
          intro: "A black-and-white story about a 2107: the wheel, the hands and the steppe through the windscreen.",
          captions: []
        },
        "vlad-pt-2": {
          title: "Vlad pt. 2",
          location: "",
          intro: "A second shoot with Vlad — this time at night, on cobblestones, under the street lamps.",
          captions: []
        },
        "lera": {
          title: "Pregnancy stories",
          location: "",
          intro: "A shoot at home in warm light: a blanket, pink knitwear and calm without posing.",
          captions: []
        },
        "attic-memories": {
          title: "Memories",
          location: "",
          intro: "A grandfather and grandson in the attic, in black and white. Not a portrait so much as the way they look at each other.",
          captions: []
        },
        "mens-portrait": {
          title: "Men’s Portrait",
          location: "",
          intro: "A men’s portrait against the light: tweed, a turtleneck and leaves creeping into the frame.",
          captions: []
        },
        "racing-pilots": {
          title: "Racing Pilots",
          location: "",
          intro: "Portraits of drivers in the paddock between runs — helmets off, nothing staged.",
          captions: []
        },
        "orangery": {
          title: "The Orangery",
          location: "",
          intro: "A portrait in the orangery: beams through the glass roof, haze and a coat the colour of the walls.",
          captions: []
        },
        "vahan-avakian": {
          title: "Vahan Avakian",
          location: "",
          intro: "A studio portrait in the dark: one chair, one light source and a long pause.",
          captions: []
        },
        "cats-and-dogs": {
          title: "Cats and Dogs",
          location: "",
          intro: "Animals at home and in the yard: a Yorkie on a bonnet, cats in the sun and other models who take no direction.",
          captions: []
        }
      },

      contactPage: {
        sub: "Open for shoots and collaborations",
        phone: "Phone",
        socials: "Socials",
        base: "Based",
        baseValue: "Odesa, UA — shooting worldwide",
        tgLink: "Message on Telegram",
        formName: "Your name",
        formContact: "Telegram or phone",
        formMsg: "About the shoot",
        send: "Send",
        mailSubject: "Enquiry from the website",
        mailName: "Name",
        mailContact: "Contact",
        copied: "Text copied — paste it into the chat"
      },

      footer: { big1: "Let’s", big2: "work" }
    }
  }
};
