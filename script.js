const SITE_CONFIG = {
  name: "David Radonjić",
  subtitle: "ARTIST / PHOTOGRAPHER",
  email: "radonjicdavid1@gmail.com",
  phone: "+381606795566",
  phoneDisplay: "+381 60 679 5566",
  location: "Belgrade, Serbia",
  instagramHandle: "@davidradonjic1",
  instagramUrl: "https://www.instagram.com/davidradonjic1/",
  homePhoto: "https://res.cloudinary.com/zcvep3xs/image/upload/v1795351910/received_493916864107740.jpg"
};

// KAKO SE DODAJU KATEGORIJE:
// Pored linka (posle jednog razmaka) dopiši: people, places ili fragments
// Primer: https://res.cloudinary.com/.../slika.jpg people
// Ako ne dopišeš ništa pored linka, slika se svakako vidi u ALL.

const rawColorLinks = `
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300399/B_20.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300396/B_11.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300396/B_5.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300396/B_9.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300395/B_4.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300285/A_24.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300283/A_17.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300207/f_69_17.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300202/f_69_15.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299940/11640334_473985242767569_1020732956_o.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299940/11539872_473985356100891_461986800_o.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299939/11638915_473987322767361_1090747710_o.jpg people
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300416/B_2.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300416/B_28.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300414/B_8.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300414/B_3.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300413/B_34.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300412/B_1.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300399/B_25.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300394/B_33.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300286/A_26.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300285/A_19.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300284/A_31.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300282/A_27.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300214/f_69_27.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300213/f_69_18.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300212/f_69_12.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300211/f_69_37.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300210/f_69_34.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300206/f_69_16.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300200/f_69_10.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300199/f_69_7.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300199/f_69_3.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300198/f_69_2.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300197/f_69_1.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300197/f_69_38.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299906/000068.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299905/000047.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299904/000056.jpg places
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300216/f_69_33.jpg fragments
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300212/f_69_14.jpg fragments
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300209/f_69_32.jpg fragments
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300209/f_69_31.jpg fragments
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300208/f_69_20.jpg fragments
https://res.cloudinary.com/zcvep3xs/image/upload/v1795300201/f_69_13.jpg fragments
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299906/000067.jpg fragments
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299904/000066.jpg fragments
`;

const rawBWLinks = `
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299859/000003.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299859/000046.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299860/000006.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299860/000013.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299862/000035.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299862/000033.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299863/000036.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299862/000031.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299864/000040.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299864/000037.jpg
https://res.cloudinary.com/zcvep3xs/image/upload/v1795299864/000038.jpg
`;

// PORTFOLIO PROJEKTI (type: "commissions" ili "assistance")
const PORTFOLIO_ITEMS = [
  {
    id: "decathlon-big-shopping-center-2026",
    type: "commissions",
    title: "DECATHLON — BIG shopping center, 2026",
    hoverText: "Decathlon, Big Shopping mall 2026.",
    description:
      "Large-scale entrance mural painted for Decathlon Serbia at BIG shopping center in Belgrade (2026). Executed in collaboration with Pavle Ćurčić and Jovan Ćurčić (QUAM) based on a sketch by Pavle Ćurčić developed in coordination with the brand, the vibrant, high-contrast composition captures the energy of Belgrade, sport, and dynamic movement.",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486616/image00005.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486622/image00017.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486579/image00023.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486605/image00038.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486599/image00037.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486587/image00027.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486573/image00018.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486593/image00029.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486610/image00045.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486630/A142415-R1-18-19.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796486636/A142415-R1-16-21.jpg"
    ],
    vimeoUrl: ""
  },
  {
    id: "teget-2023-2024",
    type: "commissions",
    title: "TEGET, 2023/2024",
    hoverText: "TEGET — 2023/2024",
    description:
      "A series of large-scale interior murals created in collaboration with artist \"Yo\" for Teget Fit, a CrossFit and functional training gym in central Belgrade. Executed directly on raw concrete walls inside an industrial hall setting, the artwork was designed to complement the raw aesthetic and high-energy atmosphere of the training space. Due to the gym's daily schedule, the entire project was executed during overnight shifts. Video: Aleksandar Vukobratović",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1795867892/P1012590.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795871272/IMG_2750.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795867901/P1012579.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795867894/P1012576.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795867894/WhatsApp_Image_2024-06-02_at_21.42.10.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795866955/IMG_2751.jpg"
    ],
    vimeoUrl: "https://vimeo.com/manage/videos/1046161892"
  },
  {
    id: "artboretum-2024",
    type: "commissions",
    title: "ARTBORETUM, 2024",
    hoverText: "ARTBORETUM 2024",
    description:
      "Painted in 2024 in collaboration with Danilo Mimović and Pavle Ćurčić at the Faculty of Forestry's Arboretum in Belgrade. The piece connects visual expression with the surrounding living collection of native and exotic trees and plants within one of the city's greenest academic spaces. Sketch done by Danilo & Pavle. Photo/Video: Aleksandar Vukobratović",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1795873999/IMG_4645.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795873997/D75_6416.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795873998/77921AB8-DA4A-413D-BFF5-2AF1F3ABDE77.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795873998/a4128825-ec4e-4797-aedf-52c09ea93e86.jpg"
    ],
    vimeoUrl: "https://vimeo.com/manage/videos/1060573643"
  },
  {
    id: "victus-by-stamevski-2024",
    type: "commissions",
    title: "VICTUS BY STAMEVSKI, 2024",
    hoverText: "VICTUS BY STAMEVSKI — 2024",
    description:
      "Mural commission for Victus by Stamevski, a chocolate bar brand and sponsor of Teget Fit, created in 2024 in collaboration with artist \"Yo\" within the same space and spirit. Building on the raw industrial atmosphere of the gym, the work blends bold visual energy with the brand's identity.",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1795876812/IMG_2506.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795876812/IMG_2706.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795876811/IMG_2822.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795877279/c35b4e51-cc55-47f6-9acc-40046c5c2db2.jpg"
    ],
    vimeoUrl: ""
  },
  {
    id: "nike-2024",
    type: "commissions",
    title: "NIKE, 2024",
    hoverText: "NIKE, 2024",
    description:
      "Large-scale motivational typography painted directly onto raw concrete walls for Nike, the global sportswear brand and sponsor of Teget Fit. Designed to match the raw industrial character of the gym, the bold hand-painted lettering brings high-impact energy to the training space.",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1795878961/IMG_2776.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795878966/IMG_2782.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795878964/IMG_1023.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795878965/IMG_1021.jpg"
    ],
    vimeoUrl: ""
  },
  {
    id: "life-ivona-pleskonja-2020",
    type: "assistance",
    title: "LIFE — Ivona Pleskonja, 2020",
    hoverText: "LIFE — Ivona Pleskonja, 2020",
    description:
      "Large-scale outdoor mural located at the entrance of the Skyline Belgrade complex (Sarajevska Street). Inspired by nature, human resilience, and organic energy, the work brings expressive figurative and botanical motifs into the public space. Assisted the lead artist with wall preparation and painting execution.",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1795864545/DSC_0305.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795864549/DSC_0288.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795864547/DSC_0283.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795864546/DSC_0310.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795864673/DSC_0281.jpg"
    ],
    vimeoUrl: ""
  },
  {
    id: "fake-pain-simonida-rajcevic-2020",
    type: "assistance",
    title: "FAKE PAIN — Simonida Rajčević, 2020",
    hoverText: "FAKE PAIN — Simonida Rajčević, 2020",
    description:
      "Created for the exhibition Fake Pain by Simonida Rajčević, one of the leading contemporary artists, in 2020. Inspired by Bruce Lee's iconic hand gesture from Enter the Dragon, the sculpture features the artist's hands. Contributed to transport, assembly, texture creation, and parts of the painting process — remaining one of my favorite projects to be a part of.",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1795885163/8b.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795885162/7b.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795885049/_DSC6398.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795885048/_DSC6401.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795885049/_DSC6408.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795885171/DSC_01521584377254887.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1795885171/IMG_20200309_112215.jpg"
    ],
    vimeoUrl: ""
  },
  {
    id: "claudia-comte-heatwave-and-melting-snake-2021",
    type: "assistance",
    title: "Claudia Comte — Heatwave and Melting Snake, 2021",
    hoverText: "Claudia Comte 2021. Heatwave and Melting Snake",
    description:
      "The Dreamers, 58th October Salon - Belgrade Biennale, Belgrade, 2021, Photo: Nemanja Knezevic<br><br>Role: Wall Painting Execution<br>Part of the on-site painting team for this technically demanding mural. Working with Claudia Comte’s professional technicians and studio team was a great experience where I learned a lot about high-precision wall painting.",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1796135476/2021_CCOMTE_The-Dreamers_Biennale-Belgrade_NK_08.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796135477/2021_CCOMTE_The_Dreamers_Biennale-Belgrade_NK_02.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796135499/2021_CCOMTE_The_Dreamers_Biennale-Belgrade_NK_12.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796135506/20221018114952.jpg"
    ],
    vimeoUrl: ""
  },
  {
    id: "marv-os-skadarlija-2024",
    type: "assistance",
    title: "OŠ Skadarlija — Marija Vidović (Marv), 2024",
    hoverText: "OŠ Skadarlija — Marv 2024.",
    description:
      "Outdoor mural by muralist Marija Vidović (Marv) in the courtyard of Skadarlija Elementary School in Belgrade (2024). Merging the school wall with a painted ground labyrinth, the project transforms the schoolyard into an interactive space of color, play, and community. Assisted with scaffolding assembly and the execution of the wall painting.",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1796138319/Muralistkinja-Marija-Vidovic-Marv_1.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796142707/IMG_8637.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796138325/IMG_5483.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796138332/Muralistkinja-Marija-Vidovic-Marv_4.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796138317/IMG_5380.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796138326/167554.jpg"
    ],
    vimeoUrl: ""
  },
  {
    id: "marv-kafeterija-batajnica-2026",
    type: "assistance",
    title: "Kafeterija Batajnica — Marija Vidović (Marv), 2026",
    hoverText: "Marv 2026.",
    description:
      "Outdoor mural by muralist Marija Vidović (Marv) at Kafeterija in Batajnica, Belgrade (2026). Dedicated to the neighborhood of Batajnica, the piece tells a visual story rooted in local identity and everyday life. Assisted with the on-site wall painting execution.",
    mainImage: "https://res.cloudinary.com/zcvep3xs/image/upload/v1796143866/batajnica-novi-mural-u-batajnici-umetnost-koja-prica-pricu-o.jpg",
    galleryImages: [
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796143567/batajnica-novi-mural-u-batajnici-umetnost-koja-prica-pricu-o-kraju_1__01.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796149490/IMG_2977.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/v1796143581/d6af1e0d-32e9-4ac8-86d5-55a315338908.jpg",
      "https://res.cloudinary.com/zcvep3xs/image/upload/f_jpg/v1796143585/IMG_9737.heic",
      "https://res.cloudinary.com/zcvep3xs/image/upload/f_jpg/v1796143590/IMG_9738.heic"
    ],
    vimeoUrl: ""
  }
];

const PHOTO_CATEGORIES = [
  { id: "all", label: "ALL" },
  { id: "people", label: "PEOPLE" },
  { id: "places", label: "PLACES" },
  { id: "fragments", label: "FRAGMENTS" }
];

const LAYOUT_CONFIG = {
  gap: 22,
  mobileGap: 12,
  desktopRowHeight: 270,
  tabletRowHeight: 215,
  mobileRowHeight: 145,
  maxItemsDesktop: 4,
  maxItemsTablet: 3,
  maxItemsMobile: 2
};

// Smanjena, lakša verzija za "letenje" kroz prostor dok se putuje kroz fotke
function getFlyUrl(originalUrl, maxWidth = 420) {
  if (!originalUrl || typeof originalUrl !== "string") return originalUrl;
  const marker = "/image/upload/";
  const idx = originalUrl.indexOf(marker);
  if (idx === -1) return originalUrl;

  let afterUpload = originalUrl.slice(idx + marker.length);
  if (/\.heic$/i.test(afterUpload)) {
    afterUpload = afterUpload.replace(/\.heic$/i, ".jpg");
  }

  if (/^(w_|c_|f_|q_|ar_|g_)/.test(afterUpload)) {
    return `${originalUrl.slice(0, idx + marker.length)}${afterUpload}`;
  }

  return `${originalUrl.slice(0, idx + marker.length)}w_${maxWidth},c_limit,f_auto,q_55/${afterUpload}`;
}

// Optimizovana verzija za kartice i mozaik u portfoliju
function getThumbUrl(originalUrl, maxWidth = 900) {
  if (!originalUrl || typeof originalUrl !== "string") return originalUrl;
  const marker = "/image/upload/";
  const idx = originalUrl.indexOf(marker);
  if (idx === -1) return originalUrl;

  let afterUpload = originalUrl.slice(idx + marker.length);
  if (/\.heic$/i.test(afterUpload)) {
    afterUpload = afterUpload.replace(/\.heic$/i, ".jpg");
  }

  if (/^(w_|c_|f_|q_|ar_|g_)/.test(afterUpload)) {
    return `${originalUrl.slice(0, idx + marker.length)}${afterUpload}`;
  }

  return `${originalUrl.slice(0, idx + marker.length)}w_${maxWidth},c_limit,f_auto,q_auto/${afterUpload}`;
}

// Za uvećan prikaz se uvek koristi puni kvalitet
function getFullUrl(originalUrl) {
  if (!originalUrl || typeof originalUrl !== "string") return originalUrl;
  if (/\.heic$/i.test(originalUrl)) {
    return originalUrl
      .replace("/image/upload/", "/image/upload/f_jpg/")
      .replace(/\.heic$/i, ".jpg");
  }
  return originalUrl;
}

function getVimeoEmbedUrl(vimeoUrl) {
  if (!vimeoUrl || typeof vimeoUrl !== "string") return "";
  const trimmed = vimeoUrl.trim();
  if (!trimmed) return "";
  if (trimmed.includes("player.vimeo.com/video/")) return trimmed;

  const match = trimmed.match(/vimeo\.com\/(?:manage\/videos\/|video\/)?(\d+)/);
  if (match && match[1]) {
    return `https://player.vimeo.com/video/${match[1]}`;
  }
  return "";
}

function parsePhotoEntries(rawText, defaultMedium = "color") {
  const seen = new Set();
  const entries = [];

  rawText.split(/\r?\n/).forEach((line) => {
    const cleaned = line.trim().replace(/^["']|["'],?$/g, "");
    if (!cleaned) return;

    const parts = cleaned.split(/\s+/);
    const url = parts[0];
    if (!url.startsWith("http://") && !url.startsWith("https://")) return;
    if (seen.has(url)) return;
    seen.add(url);

    const rawTag = (parts[1] || "").toLowerCase();
    const category = ["people", "places", "fragments"].includes(rawTag) ? rawTag : "uncategorized";

    entries.push({ url, category, medium: defaultMedium });
  });

  return entries;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Lightbox (otvara punu rezoluciju fotografije)
let lightboxEl = null;
let lightboxImg = null;

function createLightbox() {
  if (lightboxEl) return;

  lightboxEl = document.createElement("div");
  lightboxEl.id = "photo-lightbox";
  lightboxEl.className = "lightbox-backdrop";
  lightboxEl.setAttribute("aria-hidden", "true");

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "lightbox-close";
  closeBtn.setAttribute("aria-label", "Zatvori fotografiju");
  closeBtn.innerHTML = "&times;";
  closeBtn.addEventListener("click", closeLightbox);

  lightboxImg = document.createElement("img");
  lightboxImg.className = "lightbox-image";
  lightboxImg.alt = "Uvećana fotografija";
  lightboxImg.addEventListener("click", (e) => e.stopPropagation());

  lightboxEl.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightboxEl.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  lightboxEl.appendChild(closeBtn);
  lightboxEl.appendChild(lightboxImg);
  document.body.appendChild(lightboxEl);
}

function openLightbox(originalUrl) {
  createLightbox();
  lightboxImg.src = getFullUrl(originalUrl);
  lightboxEl.classList.add("is-open");
  lightboxEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightboxEl) return;
  lightboxEl.classList.remove("is-open");
  lightboxEl.setAttribute("aria-hidden", "true");
  if (!photoStageEl || !photoStageEl.classList.contains("is-open")) {
    document.body.style.overflowX = "hidden";
    document.body.style.overflowY = "";
  }
}

/* ==========================================================================
   FULLSCREEN PROSTORNI MOD ZA PHOTOGRAPHY (PUTOVANJE KROZ FOTOGRAFIJE)
   ========================================================================== */
let photoStageEl = null;
let stageWorldEl = null;
let stageCardsEl = null;
let stageAnimFrame = null;

const stageState = {
  isOpen: false,
  medium: "color", // "color" | "bw"
  category: "all", // "all" | "people" | "places" | "fragments"
  previousCategory: "all",
  panX: 0,
  panY: 0,
  depthZ: 0,
  targetPanX: 0,
  targetPanY: 0,
  targetDepthZ: 0,
  isDragging: false,
  dragMoved: false,
  lastPointerX: 0,
  lastPointerY: 0,
  nodes: []
};

function getAllPhotographyEntries() {
  const colorEntries = parsePhotoEntries(rawColorLinks, "color");
  const bwEntries = parsePhotoEntries(rawBWLinks, "bw");
  return [...colorEntries, ...bwEntries];
}

function getFilteredStageEntries() {
  if (stageState.medium === "bw") {
    return parsePhotoEntries(rawBWLinks, "bw");
  }
  const colorEntries = parsePhotoEntries(rawColorLinks, "color");
  if (stageState.category === "all") {
    return colorEntries;
  }
  return colorEntries.filter((entry) => entry.category === stageState.category);
}

function buildSpatialNodes(entries) {
  const shuffled = shuffleArray(entries);
  const spreadX = Math.max(window.innerWidth * 0.95, 680);
  const spreadY = Math.max(window.innerHeight * 0.72, 420);
  const depthStep = 260;

  return shuffled.map((entry, idx) => {
    const angle = idx * 2.3999632; // zlatni ugao za prirodan raspored bez gomilanja u jednu tačku
    const radiusFactor = Math.sqrt((idx + 0.6) / Math.max(shuffled.length, 1));

    const x = Math.cos(angle) * radiusFactor * spreadX;
    const y = Math.sin(angle) * radiusFactor * spreadY;
    const z = -(idx % 12) * depthStep - ((idx * 73) % 140);

    const baseWidth = idx % 4 === 0 ? 250 : idx % 3 === 0 ? 210 : 175;
    const baseHeight = idx % 5 === 0 ? 155 : idx % 2 === 0 ? 220 : 175;

    return {
      ...entry,
      x,
      y,
      z,
      width: baseWidth,
      height: baseHeight
    };
  });
}

function updateStageControlsUI() {
  if (!photoStageEl) return;

  photoStageEl.querySelectorAll("[data-stage-cat]").forEach((btn) => {
    const cat = btn.dataset.stageCat;
    const isActive = stageState.medium === "color" && stageState.category === cat;
    btn.classList.toggle("is-active", isActive);
  });

  const bwBtn = photoStageEl.querySelector("[data-stage-bw]");
  if (bwBtn) {
    bwBtn.classList.toggle("is-active", stageState.medium === "bw");
  }

  const backCatBtn = photoStageEl.querySelector("[data-stage-back]");
  if (backCatBtn) {
    const showBack = stageState.medium === "bw" || stageState.category !== "all";
    backCatBtn.style.display = showBack ? "inline-flex" : "none";
  }

  const statusEl = photoStageEl.querySelector("[data-stage-status]");
  if (statusEl) {
    const modeLabel =
      stageState.medium === "bw"
        ? "B&W ARCHIVE"
        : `COLOR / ${stageState.category.toUpperCase()}`;
    statusEl.textContent = `${modeLabel} · ${stageState.nodes.length} PHOTOS`;
  }
}

function populateStageCards(entries, triggerWarp = true) {
  if (!stageCardsEl) return;

  stageState.nodes = buildSpatialNodes(entries);
  stageState.panX = 0;
  stageState.panY = 0;
  stageState.targetPanX = 0;
  stageState.targetPanY = 0;
  stageState.depthZ = triggerWarp ? -520 : 0;
  stageState.targetDepthZ = 0;

  stageCardsEl.innerHTML = "";

  if (!stageState.nodes.length) {
    const empty = document.createElement("div");
    empty.className = "stage-empty";
    empty.textContent = "Nema fotografija u ovom izboru.";
    stageCardsEl.appendChild(empty);
    updateStageControlsUI();
    return;
  }

  const fragment = document.createDocumentFragment();

  stageState.nodes.forEach((node) => {
    const card = document.createElement("figure");
    card.className = "stage-photo-card";
    card.style.width = `${node.width}px`;
    card.style.height = `${node.height}px`;
    card.style.transform = `translate3d(${node.x}px, ${node.y}px, ${node.z}px)`;

    const img = document.createElement("img");
    img.src = getFlyUrl(node.url, 420);
    img.alt = `${node.category} fotografija`;
    img.loading = "lazy";
    img.decoding = "async";
    img.draggable = false;

    const badge = document.createElement("span");
    badge.className = "stage-photo-tag";
    badge.textContent = node.medium === "bw" ? "B&W" : node.category;

    card.appendChild(img);
    card.appendChild(badge);

    card.addEventListener("click", (e) => {
      e.stopPropagation();
      if (stageState.dragMoved) return;
      openLightbox(node.url);
    });

    fragment.appendChild(card);
  });

  stageCardsEl.appendChild(fragment);
  updateStageControlsUI();
}

function stepSpatialAnimation() {
  if (!stageState.isOpen) return;

  stageState.panX += (stageState.targetPanX - stageState.panX) * 0.1;
  stageState.panY += (stageState.targetPanY - stageState.panY) * 0.1;
  stageState.depthZ += (stageState.targetDepthZ - stageState.depthZ) * 0.09;

  if (stageWorldEl) {
    stageWorldEl.style.transform = `translate3d(${stageState.panX.toFixed(1)}px, ${stageState.panY.toFixed(1)}px, ${stageState.depthZ.toFixed(1)}px)`;
  }

  stageAnimFrame = requestAnimationFrame(stepSpatialAnimation);
}

function createPhotoStage() {
  if (photoStageEl) return;

  photoStageEl = document.createElement("section");
  photoStageEl.id = "photography-spatial-stage";
  photoStageEl.className = "photo-stage";
  photoStageEl.setAttribute("aria-hidden", "true");

  const topBar = document.createElement("div");
  topBar.className = "stage-topbar";

  const leftControls = document.createElement("div");
  leftControls.className = "stage-nav-group";

  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "stage-btn stage-back-btn";
  backBtn.dataset.stageBack = "true";
  backBtn.textContent = "← BACK TO ALL";
  backBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stageState.medium = "color";
    stageState.category = "all";
    populateStageCards(getFilteredStageEntries(), true);
  });
  leftControls.appendChild(backBtn);

  PHOTO_CATEGORIES.forEach(({ id, label }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "stage-btn";
    btn.dataset.stageCat = id;
    btn.textContent = label;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      stageState.medium = "color";
      stageState.category = id;
      stageState.previousCategory = id;
      populateStageCards(getFilteredStageEntries(), true);
    });
    leftControls.appendChild(btn);
  });

  const bwBtn = document.createElement("button");
  bwBtn.type = "button";
  bwBtn.className = "stage-btn stage-bw-btn";
  bwBtn.dataset.stageBw = "true";
  bwBtn.textContent = "B&W FOLDER";
  bwBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (stageState.medium !== "bw") {
      stageState.previousCategory = stageState.category;
    }
    stageState.medium = "bw";
    populateStageCards(getFilteredStageEntries(), true);
  });
  leftControls.appendChild(bwBtn);

  const rightControls = document.createElement("div");
  rightControls.className = "stage-right-group";

  const statusSpan = document.createElement("span");
  statusSpan.className = "stage-status";
  statusSpan.dataset.stageStatus = "true";

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "stage-btn";
  resetBtn.textContent = "CENTER";
  resetBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stageState.targetPanX = 0;
    stageState.targetPanY = 0;
    stageState.targetDepthZ = 0;
  });

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "stage-btn stage-close-btn";
  closeBtn.textContent = "CLOSE ×";
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closePhotoStage();
  });

  rightControls.appendChild(statusSpan);
  rightControls.appendChild(resetBtn);
  rightControls.appendChild(closeBtn);

  topBar.appendChild(leftControls);
  topBar.appendChild(rightControls);

  const viewport = document.createElement("div");
  viewport.className = "stage-viewport";

  stageWorldEl = document.createElement("div");
  stageWorldEl.className = "stage-world";

  stageCardsEl = document.createElement("div");
  stageCardsEl.className = "stage-cards";

  stageWorldEl.appendChild(stageCardsEl);
  viewport.appendChild(stageWorldEl);

  const hintBar = document.createElement("div");
  hintBar.className = "stage-hint";
  hintBar.textContent = "DRAG TO MOVE · SCROLL TO FLY THROUGH DEPTH · CLICK PHOTO FOR FULL QUALITY";

  photoStageEl.appendChild(topBar);
  photoStageEl.appendChild(viewport);
  photoStageEl.appendChild(hintBar);

  // Kretanje mišem / dodirom
  viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    stageState.isDragging = true;
    stageState.dragMoved = false;
    stageState.lastPointerX = e.clientX;
    stageState.lastPointerY = e.clientY;
    viewport.setPointerCapture(e.pointerId);
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!stageState.isDragging) return;
    const dx = e.clientX - stageState.lastPointerX;
    const dy = e.clientY - stageState.lastPointerY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      stageState.dragMoved = true;
    }
    stageState.lastPointerX = e.clientX;
    stageState.lastPointerY = e.clientY;

    stageState.targetPanX = Math.max(-1400, Math.min(1400, stageState.targetPanX + dx * 1.35));
    stageState.targetPanY = Math.max(-950, Math.min(950, stageState.targetPanY + dy * 1.35));
  });

  const endDrag = (e) => {
    if (!stageState.isDragging) return;
    stageState.isDragging = false;
    if (viewport.hasPointerCapture(e.pointerId)) {
      viewport.releasePointerCapture(e.pointerId);
    }
  };

  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  // Letenje kroz dubinu točkićem / skrolom
  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const delta = e.deltaY;
      stageState.targetDepthZ = Math.max(
        -1200,
        Math.min(1900, stageState.targetDepthZ - delta * 0.85)
      );
    },
    { passive: false }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && stageState.isOpen && (!lightboxEl || !lightboxEl.classList.contains("is-open"))) {
      closePhotoStage();
    }
  });

  document.body.appendChild(photoStageEl);
}

function openPhotoStage(initialMedium = "color") {
  createPhotoStage();
  stageState.isOpen = true;
  stageState.medium = initialMedium === "bw" ? "bw" : "color";
  stageState.category = "all";

  photoStageEl.classList.add("is-open");
  photoStageEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  populateStageCards(getFilteredStageEntries(), true);

  if (stageAnimFrame) cancelAnimationFrame(stageAnimFrame);
  stageAnimFrame = requestAnimationFrame(stepSpatialAnimation);
}

function closePhotoStage() {
  if (!photoStageEl) return;
  stageState.isOpen = false;
  photoStageEl.classList.remove("is-open");
  photoStageEl.setAttribute("aria-hidden", "true");
  document.body.style.overflowX = "hidden";
  document.body.style.overflowY = "";

  if (stageAnimFrame) {
    cancelAnimationFrame(stageAnimFrame);
    stageAnimFrame = null;
  }

  if (currentSection === "color" || currentSection === "bw") {
    navigateTo("home");
  }
}

/* ==========================================================================
   OSTATAK SAJTA (HOME, PORTFOLIO, CONTACT)
   ========================================================================== */
let currentSection = "home";
let openDropdownGroup = null;
const dropdownGroups = new Map();
const ratioCache = new Map();
const navButtons = new Map();

function setOpenDropdown(groupName) {
  openDropdownGroup = groupName;
  dropdownGroups.forEach((groupEl, name) => {
    const isOpen = name === groupName;
    groupEl.classList.toggle("is-open", isOpen);
    const toggleBtn = groupEl.querySelector(".nav-parent");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    }
  });
}

function setActiveNav(section) {
  navButtons.forEach((btn, key) => {
    btn.classList.toggle("is-active", key === section);
  });

  const portfolioToggle = dropdownGroups.get("portfolio")?.querySelector(".nav-parent");
  if (portfolioToggle) {
    portfolioToggle.classList.toggle(
      "is-active",
      section === "commissions" || section === "assistance" || openDropdownGroup === "portfolio"
    );
  }

  const photoToggle = dropdownGroups.get("photography")?.querySelector(".nav-parent");
  if (photoToggle) {
    photoToggle.classList.toggle(
      "is-active",
      section === "color" || section === "bw" || openDropdownGroup === "photography"
    );
  }
}

function createDropdownGroup(groupName, labelText, subItems) {
  const groupEl = document.createElement("div");
  groupEl.className = "nav-group";
  groupEl.dataset.group = groupName;

  groupEl.addEventListener("mouseenter", () => {
    if (window.innerWidth > 768) {
      setOpenDropdown(groupName);
      setActiveNav(currentSection);
    }
  });

  groupEl.addEventListener("mouseleave", () => {
    if (window.innerWidth > 768 && openDropdownGroup === groupName) {
      const activeSubkeys = subItems.map((s) => s.key);
      if (!activeSubkeys.includes(currentSection)) {
        setOpenDropdown(null);
        setActiveNav(currentSection);
      }
    }
  });

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "nav-link nav-parent";
  toggleBtn.textContent = labelText;
  toggleBtn.setAttribute("aria-expanded", "false");
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isAlreadyOpen = openDropdownGroup === groupName;
    const nextState = !isAlreadyOpen;
    setOpenDropdown(nextState ? groupName : null);
    setActiveNav(currentSection);

    if (groupName === "photography") {
      openPhotoStage("color");
      return;
    }

    if (nextState && subItems.length && !subItems.some((s) => s.key === currentSection)) {
      navigateTo(subItems[0].key, { keepDropdownOpen: true });
    }
  });

  const subMenu = document.createElement("div");
  subMenu.className = "nav-submenu";

  subItems.forEach(({ key, label }) => {
    const subBtn = document.createElement("button");
    subBtn.type = "button";
    subBtn.className = "nav-link nav-sublink";
    subBtn.textContent = label;
    subBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (key === "bw") {
        openPhotoStage("bw");
      } else if (key === "color") {
        openPhotoStage("color");
      } else {
        navigateTo(key, { keepDropdownOpen: true });
      }
    });
    navButtons.set(key, subBtn);
    subMenu.appendChild(subBtn);
  });

  groupEl.appendChild(toggleBtn);
  groupEl.appendChild(subMenu);
  dropdownGroups.set(groupName, groupEl);
  return groupEl;
}

function renderHeaderAndShell() {
  let header = document.getElementById("site-header");
  if (!header) {
    header = document.createElement("header");
    header.id = "site-header";
    header.className = "site-header";

    const brandBlock = document.createElement("div");
    brandBlock.className = "brand-block";

    const titleLink = document.createElement("a");
    titleLink.href = "#home";
    titleLink.className = "brand-name";
    titleLink.textContent = SITE_CONFIG.name;
    titleLink.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("home");
    });

    const subtitle = document.createElement("span");
    subtitle.className = "brand-subtitle";
    subtitle.textContent = SITE_CONFIG.subtitle;

    brandBlock.appendChild(titleLink);
    brandBlock.appendChild(subtitle);

    const nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Glavna navigacija");

    const homeBtn = document.createElement("button");
    homeBtn.type = "button";
    homeBtn.className = "nav-link";
    homeBtn.textContent = "HOME";
    homeBtn.addEventListener("click", () => {
      navigateTo("home");
    });
    navButtons.set("home", homeBtn);
    nav.appendChild(homeBtn);

    const portfolioGroup = createDropdownGroup("portfolio", "PORTFOLIO", [
      { key: "commissions", label: "COMMISSIONS" },
      { key: "assistance", label: "ASSISTANCE" }
    ]);
    nav.appendChild(portfolioGroup);

    const photoGroup = createDropdownGroup("photography", "PHOTOGRAPHY", [
      { key: "color", label: "COLOR" },
      { key: "bw", label: "B&W" }
    ]);
    nav.appendChild(photoGroup);

    const contactBtn = document.createElement("button");
    contactBtn.type = "button";
    contactBtn.className = "nav-link";
    contactBtn.textContent = "CONTACT";
    contactBtn.addEventListener("click", () => {
      navigateTo("contact");
    });
    navButtons.set("contact", contactBtn);
    nav.appendChild(contactBtn);

    header.appendChild(brandBlock);
    header.appendChild(nav);
    document.body.prepend(header);

    document.addEventListener("click", (e) => {
      if (openDropdownGroup && !header.contains(e.target)) {
        const activeSubkeys =
          openDropdownGroup === "portfolio"
            ? ["commissions", "assistance"]
            : openDropdownGroup === "photography"
            ? ["color", "bw"]
            : [];
        if (!activeSubkeys.includes(currentSection)) {
          setOpenDropdown(null);
          setActiveNav(currentSection);
        }
      }
    });
  }

  let galleryContainer = document.getElementById("gallery");
  if (!galleryContainer) {
    galleryContainer = document.createElement("main");
    galleryContainer.id = "gallery";
    galleryContainer.className = "page-content";
    document.body.appendChild(galleryContainer);
  } else {
    galleryContainer.classList.add("page-content");
  }

  return galleryContainer;
}

function getViewportSettings() {
  const w = window.innerWidth;
  if (w <= 768) {
    return {
      gap: LAYOUT_CONFIG.mobileGap,
      rowHeight: LAYOUT_CONFIG.mobileRowHeight,
      maxItems: LAYOUT_CONFIG.maxItemsMobile,
      maxPortraitInRow: 2,
      maxLandscapeInRow: 2,
      thumbWidth: 640
    };
  }
  if (w < 1100) {
    return {
      gap: LAYOUT_CONFIG.gap,
      rowHeight: LAYOUT_CONFIG.tabletRowHeight,
      maxItems: LAYOUT_CONFIG.maxItemsTablet,
      maxPortraitInRow: 3,
      maxLandscapeInRow: 2,
      thumbWidth: 800
    };
  }
  return {
    gap: LAYOUT_CONFIG.gap,
    rowHeight: LAYOUT_CONFIG.desktopRowHeight,
    maxItems: LAYOUT_CONFIG.maxItemsDesktop,
    maxPortraitInRow: 4,
    maxLandscapeInRow: 2,
    thumbWidth: 900
  };
}

function buildRows(items, containerWidth, settings) {
  const rows = [];
  let currentRow = [];
  let ratioSum = 0;
  let portraitCount = 0;
  let landscapeCount = 0;

  items.forEach((item, index) => {
    const isPortrait = item.naturalHeight > item.naturalWidth;
    const nextPortraitCount = portraitCount + (isPortrait ? 1 : 0);
    const nextLandscapeCount = landscapeCount + (!isPortrait ? 1 : 0);

    const exceedsTypeLimit =
      currentRow.length >= 1 &&
      ((isPortrait && nextPortraitCount > Math.min(3, settings.maxPortraitInRow)) ||
        (!isPortrait && nextLandscapeCount > settings.maxLandscapeInRow));

    const boost = index % 5 === 2 ? 1.18 : 1;
    const effectiveRatio = item.ratio * boost;
    const nextRatioSum = ratioSum + effectiveRatio;
    const nextCount = currentRow.length + 1;
    const estimatedWidth =
      nextRatioSum * settings.rowHeight + (nextCount - 1) * settings.gap;

    const wouldExceedMaxCount = nextCount > settings.maxItems;
    const reachedFullRow =
      currentRow.length >= 2 && estimatedWidth >= containerWidth * 1.08;

    if (currentRow.length > 0 && (exceedsTypeLimit || wouldExceedMaxCount || reachedFullRow)) {
      rows.push({ items: currentRow, isLastRow: false });
      currentRow = [];
      ratioSum = 0;
      portraitCount = 0;
      landscapeCount = 0;
    }

    const finalBoost = index % 5 === 2 ? 1.18 : 1;
    const finalRatio = item.ratio * finalBoost;
    currentRow.push({ ...item, effectiveRatio: finalRatio, isPortrait });
    ratioSum += finalRatio;
    if (isPortrait) portraitCount += 1;
    else landscapeCount += 1;
  });

  if (currentRow.length > 0) {
    rows.push({ items: currentRow, isLastRow: true });
  }

  return rows;
}

function renderMosaicGridInto(targetEl, items) {
  const settings = getViewportSettings();
  const containerWidth = targetEl.getBoundingClientRect().width || window.innerWidth - 64;

  targetEl.innerHTML = "";
  targetEl.style.display = "flex";
  targetEl.style.flexDirection = "column";
  targetEl.style.gap = `${settings.gap}px`;

  const rows = buildRows(items, containerWidth, settings);

  rows.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "mosaic-row";
    rowEl.style.display = "flex";
    rowEl.style.gap = `${settings.gap}px`;
    rowEl.style.alignItems = "stretch";

    const totalGaps = (row.items.length - 1) * settings.gap;
    const availableWidth = Math.max(containerWidth - totalGaps, 120);
    const sumRatios = row.items.reduce((acc, el) => acc + el.effectiveRatio, 0);

    const idealHeight = availableWidth / sumRatios;
    const rowHeight = row.isLastRow
      ? Math.min(idealHeight, settings.rowHeight * 1.08)
      : Math.max(Math.min(idealHeight, settings.rowHeight * 1.3), settings.rowHeight * 0.8);

    row.items.forEach((entry) => {
      const figure = document.createElement("figure");
      figure.className = "photo-item";
      figure.classList.add(entry.isPortrait ? "is-portrait" : "is-landscape");

      const width = Math.round(rowHeight * entry.effectiveRatio);
      const height = Math.round(rowHeight);

      figure.style.flex = row.isLastRow ? "0 0 auto" : `${entry.effectiveRatio} 0 0`;
      figure.style.width = `${width}px`;
      figure.style.height = `${height}px`;

      const img = document.createElement("img");
      img.src = getThumbUrl(entry.url, settings.thumbWidth);
      img.alt = "Fotografija";
      img.loading = "lazy";
      img.decoding = "async";

      figure.addEventListener("click", () => openLightbox(entry.url));
      figure.appendChild(img);
      rowEl.appendChild(figure);
    });

    targetEl.appendChild(rowEl);
  });
}

function renderHome(container) {
  container.style.display = "block";
  container.innerHTML = `
    <section class="home-hero">
      <figure class="home-hero-figure" id="home-hero-trigger">
        <img
          src="${getThumbUrl(SITE_CONFIG.homePhoto, 1200)}"
          alt="${SITE_CONFIG.name} — naslovna fotografija"
          decoding="async"
        />
      </figure>
    </section>
  `;

  const trigger = document.getElementById("home-hero-trigger");
  if (trigger) {
    trigger.addEventListener("click", () => openLightbox(SITE_CONFIG.homePhoto));
  }
}

function probeImageRatios(urls, thumbWidth) {
  return Promise.all(
    urls.map((url) => {
      if (ratioCache.has(url)) {
        return Promise.resolve(ratioCache.get(url));
      }
      return new Promise((resolve) => {
        const probe = new Image();
        probe.decoding = "async";
        probe.onload = () => {
          const w = probe.naturalWidth || 4;
          const h = probe.naturalHeight || 3;
          const record = { url, ratio: w / h, naturalWidth: w, naturalHeight: h };
          ratioCache.set(url, record);
          resolve(record);
        };
        probe.onerror = () => {
          const record = { url, ratio: 4 / 3, naturalWidth: 4, naturalHeight: 3 };
          ratioCache.set(url, record);
          resolve(record);
        };
        probe.src = getThumbUrl(url, thumbWidth);
      });
    })
  );
}

let activeProjectDetail = null;

function renderProjectDetail(container, project) {
  activeProjectDetail = project;
  container.style.display = "block";
  const backLabel = project.type === "commissions" ? "COMMISSIONS" : "ASSISTANCE";
  const embedUrl = getVimeoEmbedUrl(project.vimeoUrl);

  container.innerHTML = `
    <section class="project-detail-section">
      <button type="button" class="project-back-btn" id="project-back-trigger">
        &larr; BACK TO ${backLabel}
      </button>

      <div class="project-detail-hero">
        <figure class="project-detail-main-photo" id="project-detail-main-trigger">
          <img
            src="${getThumbUrl(project.mainImage, 1400)}"
            alt="${project.title}"
            decoding="async"
          />
        </figure>

        <div class="project-detail-info">
          <span class="project-role-tag">${backLabel}</span>
          <h1 class="project-detail-title">${project.title}</h1>
          <p class="project-detail-description">${project.description}</p>
        </div>
      </div>

      ${Array.isArray(project.galleryImages) && project.galleryImages.length ? `
        <div class="project-detail-mosaic" id="project-detail-mosaic"></div>
      ` : ""}

      ${embedUrl ? `
        <div class="project-video-wrap">
          <iframe
            src="${embedUrl}"
            title="${project.title} — video"
            frameborder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      ` : ""}
    </section>
  `;

  const backBtn = document.getElementById("project-back-trigger");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      activeProjectDetail = null;
      navigateTo(project.type, { keepDropdownOpen: true });
    });
  }

  const mainTrigger = document.getElementById("project-detail-main-trigger");
  if (mainTrigger && project.mainImage) {
    mainTrigger.addEventListener("click", () => openLightbox(project.mainImage));
  }

  const mosaicTarget = document.getElementById("project-detail-mosaic");
  if (mosaicTarget && Array.isArray(project.galleryImages) && project.galleryImages.length) {
    const settings = getViewportSettings();
    probeImageRatios(project.galleryImages, settings.thumbWidth).then((records) => {
      if (activeProjectDetail && activeProjectDetail.id === project.id) {
        renderMosaicGridInto(mosaicTarget, records);
      }
    });
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPortfolioSection(container, mode) {
  activeProjectDetail = null;
  container.style.display = "block";
  const label = mode === "commissions" ? "COMMISSIONS" : "ASSISTANCE";
  const items = PORTFOLIO_ITEMS.filter((item) => item.type === mode);

  if (!items.length) {
    container.innerHTML = `
      <section class="portfolio-section">
        <div class="portfolio-section-head">
          <h1 class="portfolio-heading">${label}</h1>
        </div>
        <p class="portfolio-empty">Projekti za ${label} će biti dodati uskoro.</p>
      </section>
    `;
    return;
  }

  const cardsHtml = items.map((item) => `
    <article class="portfolio-front-card" data-project-id="${item.id}">
      <figure class="portfolio-front-figure">
        <img
          src="${getThumbUrl(item.mainImage, 1200)}"
          alt="${item.title}"
          loading="lazy"
          decoding="async"
        />
        <figcaption class="portfolio-front-overlay">
          <span class="portfolio-front-hover-text">${item.hoverText || item.title}</span>
        </figcaption>
      </figure>
    </article>
  `).join("");

  container.innerHTML = `
    <section class="portfolio-section">
      <div class="portfolio-section-head">
        <h1 class="portfolio-heading">${label}</h1>
      </div>
      <div class="portfolio-front-grid">${cardsHtml}</div>
    </section>
  `;

  container.querySelectorAll("[data-project-id]").forEach((cardEl) => {
    cardEl.addEventListener("click", () => {
      const found = items.find((p) => p.id === cardEl.dataset.projectId);
      if (found) {
        renderProjectDetail(container, found);
      }
    });
  });
}

function renderContact(container) {
  container.style.display = "block";
  container.innerHTML = `
    <section class="contact-section">
      <p class="contact-location">${SITE_CONFIG.location}</p>

      <ul class="contact-list">
        <li>
          <span class="contact-label">Email</span>
          <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
        </li>
        <li>
          <span class="contact-label">Phone</span>
          <a href="tel:${SITE_CONFIG.phone}">${SITE_CONFIG.phoneDisplay}</a>
        </li>
        <li>
          <span class="contact-label">Instagram</span>
          <a
            href="${SITE_CONFIG.instagramUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >${SITE_CONFIG.instagramHandle}</a>
        </li>
      </ul>
    </section>
  `;
}

function navigateTo(section, options = {}) {
  const { keepDropdownOpen = false } = options;
  currentSection = section;
  activeProjectDetail = null;

  if (!keepDropdownOpen) {
    setOpenDropdown(null);
  }

  setActiveNav(section);
  const container = renderHeaderAndShell();

  if (section === "home") {
    renderHome(container);
  } else if (section === "commissions") {
    renderPortfolioSection(container, "commissions");
  } else if (section === "assistance") {
    renderPortfolioSection(container, "assistance");
  } else if (section === "color") {
    openPhotoStage("color");
  } else if (section === "bw") {
    openPhotoStage("bw");
  } else if (section === "contact") {
    renderContact(container);
  }
}

createLightbox();
createPhotoStage();
navigateTo("home");

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const container = document.getElementById("gallery");
    if (!container) return;
    if (activeProjectDetail) {
      const mosaicTarget = document.getElementById("project-detail-mosaic");
      if (mosaicTarget && Array.isArray(activeProjectDetail.galleryImages)) {
        const records = activeProjectDetail.galleryImages
          .map((u) => ratioCache.get(u))
          .filter(Boolean);
        if (records.length) {
          renderMosaicGridInto(mosaicTarget, records);
        }
      }
    }
  }, 120);
});
