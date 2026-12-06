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
      "
