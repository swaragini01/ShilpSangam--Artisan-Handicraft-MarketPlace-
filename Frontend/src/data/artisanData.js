import { artImageSets } from "./artImageSets.js";

const productTypes = [
  "Gallery Painting",
  "Framed Wall Panel",
  "Decor Plate",
  "Artisan Keepsake"
];

const priceBase = [1499, 2199, 2799, 3499];

const motifs = ["fish", "peacock", "lotus", "tree", "sun", "dots", "waves", "temple", "loom", "village"];

const craftImages = [
  "https://aksahomedecor.com/blogs/news/the-rise-of-indian-handicrafts-in-australia-a-look-at-the-growing-trend-and-where-to-find-them?srsltid=AfmBOopxX9vyrjnO8h1Q3TC78794k89-dPSIlYzbX84nADGqSrN7h9NH",
  "https://unsplash.com/s/photos/indian-craft",
  "https://commons.wikimedia.org/wiki/Special:FilePath/Kalamkari%20painting%20in%20progress.jpg",
  "https://commons.wikimedia.org/wiki/Special:FilePath/Pattachitra%20Painting%20%2817042427715%29.jpg",
  "https://images.unsplash.com/photo-1610041321327-b794c052db27?auto=format&fit=crop&w=900&q=80",
  "https://commons.wikimedia.org/wiki/Special:FilePath/Phad%20painting.jpg",
  "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=900&q=80",
  "https://commons.wikimedia.org/wiki/Special:FilePath/Indian%20miniature%20painting.jpg",
  "https://commons.wikimedia.org/wiki/Special:FilePath/Cheriyal%20Painting.jpg",
  "https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1615937722923-67f6deaf2cc9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1563906267088-b029e7101114?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1606293926249-ed2f4d8d8317?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1609602644879-dd158c2b56b4?auto=format&fit=crop&w=900&q=80"
];

const artisanImages = [
  "https://www.shutterstock.com/shutterstock/photos/350330738/display_1500/stock-photo-kolkata-india-november-an-indian-artisan-paints-on-colorful-handicraft-items-for-sale-during-350330738.jpg",
  "https://t3.ftcdn.net/jpg/08/97/54/52/360_F_897545203_ZyO1qjaqLBzZU8KnnDktXgDMkLumJy6g.jpg",
  "https://images.yourstory.com/cs/21/98e25df018b511e988ceff9061f4e5e7/Imagephmr1573470708210jpg?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75",
  "https://media.istockphoto.com/id/1268056796/photo/indian-woman-painting-vases-in-her-workshop-rajasthan-india.jpg?s=612x612&w=0&k=20&c=C9XrgcUOhco9B3sDy8VoAhzSdDRn4fdeToIYZCNbLdo=",
  "https://www.shutterstock.com/image-photo/kolkata-west-bengal-india-31st-260nw-1881906391.jpg",
  "https://media.istockphoto.com/id/1446459501/photo/young-man-working-in-a-block-printing-factory-in-jaipur-india.jpg?s=612x612&w=0&k=20&c=L-xAz9jGwyz1Z2CJA-ujbVjOTu9GoiNHvi2n694CZMc=",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNoZpMXTULuOKpHZ-P1FKoFqnKe9tjArNVDw&s",
  "https://media.istockphoto.com/id/458417619/photo/craftsman-working-on-the-loom.jpg?s=612x612&w=0&k=20&c=2v9JfzZZ--jYkuPj4Hp3iZSUItVSiwUUscsKgWgNixU=",
  "https://www.shutterstock.com/image-photo/kolkata-india-november-28-indian-260nw-353067170.jpg",
  "https://assets.upstox.com/content/web-stories/trending/latest-updates/5-most-unique-indian-crafts/webstory-122545/assets/2.jpeg",
  "https://thumbs.dreamstime.com/b/artisc-work-handicrafts-fair-kolkata-india-november-indian-artisan-paints-colorful-handicraft-items-sale-63000665.jpg",
  "https://img.magnific.com/free-photo/daily-life-indigenous-people_52683-96795.jpg?semt=ais_hybrid&w=740&q=80",
  "https://media.istockphoto.com/id/1297412243/photo/a-female-artisan-busy-at-work-inside-saras-mela-fairground-held-at-newtown-kolkata.jpg?s=612x612&w=0&k=20&c=M6jE7E61ZzNSTMPU95EF06g7pXUvW0TBcbwMZGwoalA="
];

const makeCraftImage = (title, color = "#C56B46", index = 1) => {
  const motif = motifs[index % motifs.length];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 700">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FAF7F0"/>
          <stop offset="0.52" stop-color="#F5E6D3"/>
          <stop offset="1" stop-color="${color}"/>
        </linearGradient>
        <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise"/><feColorMatrix in="noise" type="saturate" values="0"/><feBlend in="SourceGraphic" mode="multiply"/></filter>
        <pattern id="dots" width="42" height="42" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="3" fill="#3E2723" opacity="0.25"/>
          <circle cx="28" cy="26" r="4" fill="#A0522D" opacity="0.22"/>
        </pattern>
      </defs>
      <rect width="900" height="700" fill="url(#bg)"/>
      <rect width="900" height="700" fill="url(#dots)" opacity="0.65"/>
      <rect width="900" height="700" fill="#F5E6D3" opacity="0.08" filter="url(#paper)"/>
      <path d="M0 80 C140 10 220 150 350 72 C500 -20 620 142 760 60 C820 25 865 38 900 55 L900 0 L0 0Z" fill="#264653" opacity="0.18"/>
      <circle cx="450" cy="320" r="220" fill="#fffdf8" opacity="0.86"/>
      <circle cx="450" cy="320" r="174" fill="none" stroke="#3E2723" stroke-width="8" opacity="0.55"/>
      <circle cx="450" cy="320" r="128" fill="none" stroke="#E9C46A" stroke-width="10" stroke-dasharray="10 18" opacity="0.88"/>
      <path d="M270 390 C330 270, 570 270, 630 390" fill="none" stroke="${color}" stroke-width="22" stroke-linecap="round"/>
      <path d="M335 270 C380 190, 520 190, 565 270" fill="none" stroke="#264653" stroke-width="18" stroke-linecap="round"/>
      <g fill="#3E2723" opacity="0.9">
        <circle cx="365" cy="335" r="18"/>
        <circle cx="450" cy="305" r="22"/>
        <circle cx="535" cy="335" r="18"/>
      </g>
      <text x="450" y="530" text-anchor="middle" font-family="Georgia, serif" font-size="48" font-weight="700" fill="#3E2723">${title}</text>
      <text x="450" y="580" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" letter-spacing="5" fill="#7A6758">${motif.toUpperCase()} MOTIF</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const significanceByCategory = {
  Painting: "Painted traditions preserve devotional memory, royal patronage, festival rituals, and regional imagination through disciplined motifs and handmade surfaces.",
  "Tribal Art": "Tribal art records community life, harvest cycles, spiritual beliefs, forests, animals, ceremonies, and the everyday dignity of rural makers.",
  Textile: "Textile crafts carry identity through dye, thread, pattern, touch, and labour, often marking weddings, festivals, seasons, and family heritage.",
  Embroidery: "Embroidery traditions turn fabric into memory through patient hand stitches, floral forms, mirror work, metallic thread, and local design vocabulary.",
  "Metal Craft": "Metal craft links utility with ritual, transforming wax, alloy, silver, enamel, or brass into heirloom objects shaped by generations of skill.",
  Pottery: "Pottery and clay craft connect earth, fire, mineral color, and domestic ritual into vessels, tiles, sculptures, and everyday handmade beauty.",
  Toys: "Traditional toys carry childhood, village stories, natural dyes, and regional carving practices into playful objects that remain deeply cultural."
};

export const getStorySections = (art) => ({
  origin: art.story.split(".")[0] + ".",
  cultural: significanceByCategory[art.category] || "This craft carries regional identity, ritual memory, and handmade knowledge from one generation to the next.",
  features: `${art.name} is known for its ${art.category.toLowerCase()} discipline, regional motifs, natural inspiration, and patient hand process. Each piece reflects the maker's village, material knowledge, and years of practice.`,
  historical: art.name.includes("Madhubani")
    ? "One beloved account links Mithila wall painting with the wedding of Ram and Sita, when homes were decorated to celebrate the sacred union."
    : art.name.includes("Kalamkari")
      ? "Kalamkari artists have long used cloth as a narrative surface, painting episodes from the Ramayana, Mahabharata, and temple lore."
      : art.name.includes("Warli") || art.category === "Tribal Art"
        ? "Its visual language grew around village life, farming, dance, rituals, and the relationship between people, land, and spirit."
        : "Its story lives through artisan families, temple spaces, courtly patronage, village markets, and buyers who keep handmade traditions alive."
});

export const artForms = [
  {
    id: "madhubani",
    name: "Madhubani Painting",
    region: "Bihar",
    category: "Painting",
    colors: "#C56B46",
    artisan: "Lakshmi Jha",
    village: "Jitwarpur, Madhubani",
    experience: "18 years",
    image: craftImages[0],
    story: "Madhubani, also called Mithila painting, grew from the Mithila region. Women traditionally painted walls during weddings and festivals, using natural colors and symbolic fish, peacocks, lotus forms, and divine scenes."
  },
  {
    id: "warli",
    name: "Warli Art",
    region: "Maharashtra",
    category: "Tribal Art",
    colors: "#5C3A21",
    artisan: "Ramesh Vangad",
    village: "Dahanu, Palghar",
    experience: "22 years",
    image: craftImages[1],
    story: "Warli art belongs to the Warli community of Maharashtra. Its simple stick figures, circles, and triangles depict farming, rituals, dance, and village life with remarkable visual rhythm."
  },
  {
    id: "kalamkari",
    name: "Kalamkari",
    region: "Andhra Pradesh",
    category: "Textile",
    colors: "#9B4D2D",
    artisan: "Anasuya Rao",
    village: "Srikalahasti",
    experience: "16 years",
    image: craftImages[2],
    story: "Kalamkari means pen work. The craft uses hand drawing, block printing, and natural dyes to narrate epics such as the Ramayana and Mahabharata on cotton and silk."
  },
  {
    id: "pattachitra",
    name: "Pattachitra",
    region: "Odisha & Bengal",
    category: "Scroll Painting",
    colors: "#B94E33",
    artisan: "Madhab Maharana",
    village: "Raghurajpur, Odisha",
    experience: "20 years",
    image: craftImages[3],
    story: "Pattachitra is an ancient cloth painting tradition from Odisha and Bengal. Chitrakars narrate stories of Lord Jagannath, Krishna, and temple legends through fine linework and mineral colors."
  },
  {
    id: "tanjore",
    name: "Tanjore Painting",
    region: "Tamil Nadu",
    category: "Painting",
    colors: "#D4A442",
    artisan: "Meenakshi Sundaram",
    village: "Thanjavur",
    experience: "14 years",
    image: craftImages[4],
    story: "Tanjore paintings are known for rich surfaces, relief work, glass stones, and gold foil. Emerging around temple culture, they often portray Hindu deities with a royal glow."
  },
  {
    id: "phad",
    name: "Phad Painting",
    region: "Rajasthan",
    category: "Scroll Painting",
    colors: "#C86A3D",
    artisan: "Gopal Joshi",
    village: "Bhilwara",
    experience: "19 years",
    image: craftImages[5],
    story: "Phad paintings are long narrative scrolls traditionally carried by Bhopas, who sing tales of local deities such as Pabuji from village to village."
  },
  {
    id: "gond",
    name: "Gond Art",
    region: "Madhya Pradesh",
    category: "Tribal Art",
    colors: "#6B8E23",
    artisan: "Sukhnandi Tekam",
    village: "Patan, Madhya Pradesh",
    experience: "15 years",
    image: craftImages[6],
    story: "Gond art is inspired by forests, birds, trees, and folklore. Dots and fine lines create movement, and the paintings are believed to bring auspicious energy."
  },
  {
    id: "bhil",
    name: "Bhil Art",
    region: "Madhya Pradesh",
    category: "Tribal Art",
    colors: "#8E6F3E",
    artisan: "Rekha Bhilala",
    village: "Jhabua",
    experience: "13 years",
    image: craftImages[7],
    story: "Bhil art is one of India’s old tribal visual traditions. Its dotted surfaces reflect folklore, rituals, memory, and everyday bonds with land and animals."
  },
  {
    id: "miniature",
    name: "Miniature Paintings",
    region: "Rajasthan & Mughal Courts",
    category: "Painting",
    colors: "#7C3F2C",
    artisan: "Iqbal Khan",
    village: "Udaipur",
    experience: "24 years",
    image: craftImages[8],
    story: "Miniature paintings flourished in royal courts, recording kings, battles, gardens, and love stories with extremely detailed brushwork on a small scale."
  },
  {
    id: "cheriyal",
    name: "Cheriyal Scroll Painting",
    region: "Telangana",
    category: "Scroll Painting",
    colors: "#B63E2E",
    artisan: "Venkatesh Nakashi",
    village: "Cheriyal",
    experience: "17 years",
    image: craftImages[9],
    story: "Cheriyal scrolls were used by storytellers to narrate village life, epics, and caste legends. Their bright red background is instantly recognizable."
  },
  {
    id: "rogan",
    name: "Rogan Art",
    region: "Gujarat",
    category: "Textile Art",
    colors: "#274D45",
    artisan: "Abdul Khatri",
    village: "Nirona, Kutch",
    experience: "28 years",
    image: craftImages[10],
    story: "Rogan art is a rare fabric painting technique using castor oil paste. Designs are drawn with a metal stylus and transferred without the hand touching the cloth."
  },
  {
    id: "chikankari",
    name: "Chikankari",
    region: "Lucknow",
    category: "Embroidery",
    colors: "#C8A98B",
    artisan: "Shabnam Ansari",
    village: "Chowk, Lucknow",
    experience: "21 years",
    image: craftImages[11],
    story: "Chikankari is delicate whitework embroidery from Lucknow, often linked to Mughal refinement and floral motifs with shadow-like stitches."
  },
  {
    id: "bandhani",
    name: "Bandhani",
    region: "Gujarat & Rajasthan",
    category: "Textile",
    colors: "#C34032",
    artisan: "Hiralben Solanki",
    village: "Bhuj",
    experience: "12 years",
    image: craftImages[12],
    story: "Bandhani is tie-dye textile art where each dot is tied by hand before dyeing. The fabric is deeply connected with weddings and festive clothing."
  },
  {
    id: "leheriya",
    name: "Leheriya",
    region: "Rajasthan",
    category: "Textile",
    colors: "#D98352",
    artisan: "Kusum Soni",
    village: "Jaipur",
    experience: "11 years",
    image: craftImages[13],
    story: "Leheriya creates wave-like tie-dye patterns associated with monsoon, water, and festive Rajasthani textiles."
  },
  {
    id: "blue-pottery",
    name: "Blue Pottery",
    region: "Jaipur",
    category: "Pottery",
    colors: "#2D6F8F",
    artisan: "Farida Bano",
    village: "Sanganer, Jaipur",
    experience: "18 years",
    image: craftImages[14],
    story: "Jaipur Blue Pottery is Persian-influenced and known for its blue glaze. It is made from quartz-based material rather than ordinary clay."
  },
  {
    id: "dhokra",
    name: "Dhokra Art",
    region: "Chhattisgarh & Odisha",
    category: "Metal Craft",
    colors: "#9A6C2F",
    artisan: "Mahadev Netam",
    village: "Bastar",
    experience: "26 years",
    image: craftImages[15],
    story: "Dhokra uses the lost-wax metal casting technique, a tradition thousands of years old, often forming tribal figures, animals, lamps, and ritual objects."
  },
  {
    id: "bidriware",
    name: "Bidriware",
    region: "Karnataka",
    category: "Metal Craft",
    colors: "#2B2723",
    artisan: "Imran Qureshi",
    village: "Bidar",
    experience: "23 years",
    image: craftImages[16],
    story: "Bidriware originated in Bidar and is known for black metal surfaces with silver inlay. It became prized during Deccan and Mughal-era patronage."
  },
  {
    id: "meenakari",
    name: "Meenakari",
    region: "Rajasthan",
    category: "Jewelry",
    colors: "#B84C46",
    artisan: "Pratap Soni",
    village: "Jaipur",
    experience: "20 years",
    image: craftImages[17],
    story: "Meenakari is enamel work on jewelry and decorative metal, famous for bright colors, floral details, and royal Rajasthani ornament traditions."
  },
  {
    id: "zardozi",
    name: "Zardozi",
    region: "Uttar Pradesh",
    category: "Embroidery",
    colors: "#B99245",
    artisan: "Nusrat Fatima",
    village: "Lucknow",
    experience: "19 years",
    image: craftImages[18],
    story: "Zardozi is heavy embroidery using metallic gold and silver threads. It carries the grandeur of Mughal court textiles and ceremonial attire."
  },
  {
    id: "kutch-embroidery",
    name: "Kutch Embroidery",
    region: "Gujarat",
    category: "Embroidery",
    colors: "#B54932",
    artisan: "Jiviben Rabari",
    village: "Kutch",
    experience: "25 years",
    image: craftImages[19],
    story: "Kutch embroidery reflects desert culture with mirror work, dense thread patterns, and community-specific motifs used on garments and home textiles."
  },
  {
    id: "pashmina",
    name: "Pashmina Weaving",
    region: "Kashmir",
    category: "Textile",
    colors: "#9E8C7A",
    artisan: "Yusuf Dar",
    village: "Srinagar",
    experience: "27 years",
    image: craftImages[20],
    story: "Pashmina weaving uses fine wool from Himalayan goats and is cherished as soft gold for its warmth, lightness, and painstaking handwork."
  },
  {
    id: "ikat",
    name: "Ikat Weaving",
    region: "Odisha & Telangana",
    category: "Textile",
    colors: "#9B3429",
    artisan: "Savitri Devi",
    village: "Pochampally",
    experience: "17 years",
    image: craftImages[21],
    story: "Ikat is woven from yarn dyed before weaving. The blurred pattern comes from precise alignment of dyed warp and weft threads on the loom."
  },
  {
    id: "channapatna",
    name: "Channapatna Toys",
    region: "Karnataka",
    category: "Toys",
    colors: "#D6A044",
    artisan: "Ravi Nayak",
    village: "Channapatna",
    experience: "14 years",
    image: craftImages[22],
    story: "Channapatna toys are GI-tagged wooden toys shaped on lathes and colored with natural dyes, known for safe forms and cheerful lacquer finishes."
  },
  {
    id: "kondapalli",
    name: "Kondapalli Toys",
    region: "Andhra Pradesh",
    category: "Toys",
    colors: "#C87D3A",
    artisan: "Vijaya Lakshmi",
    village: "Kondapalli",
    experience: "16 years",
    image: craftImages[23],
    story: "Kondapalli toys are wooden figurines made with softwood, often showing rural scenes, animals, dancers, and mythological characters."
  },
  {
    id: "thangka",
    name: "Thangka Painting",
    region: "Ladakh & Sikkim",
    category: "Painting",
    colors: "#8B3F3B",
    artisan: "Tsering Dolma",
    village: "Leh",
    experience: "15 years",
    image: craftImages[24],
    story: "Thangka paintings are Buddhist scroll artworks used in meditation and teaching. Their iconography follows disciplined spiritual and artistic rules."
  },
  {
    id: "aipan",
    name: "Aipan Art",
    region: "Uttarakhand",
    category: "Ritual Art",
    colors: "#A9302B",
    artisan: "Nandini Bisht",
    village: "Almora",
    experience: "10 years",
    image: craftImages[25],
    story: "Aipan is a ritual floor and wall art of Uttarakhand, created during festivals and ceremonies with red backgrounds and white rice-paste patterns."
  },
  {
    id: "saura",
    name: "Saura Painting",
    region: "Odisha",
    category: "Tribal Art",
    colors: "#6E4C33",
    artisan: "Laxman Saura",
    village: "Rayagada",
    experience: "18 years",
    image: craftImages[26],
    story: "Saura painting is a tribal wall art tradition from Odisha, visually related to Warli but rooted in Saura spiritual beliefs and community rituals."
  },
  {
    id: "pichwai",
    name: "Pichwai Painting",
    region: "Rajasthan",
    category: "Painting",
    colors: "#315B45",
    artisan: "Harsh Vyas",
    village: "Nathdwara",
    experience: "19 years",
    image: craftImages[27],
    story: "Pichwai paintings are cloth backdrops placed behind Krishna idols, especially Shrinathji. They depict festivals, seasons, lotuses, cows, and devotion."
  },
  {
    id: "terracotta",
    name: "Terracotta Art",
    region: "West Bengal & Tamil Nadu",
    category: "Clay Craft",
    colors: "#C56B46",
    artisan: "Biren Pal",
    village: "Bishnupur",
    experience: "22 years",
    image: craftImages[28],
    story: "Terracotta is among the oldest clay craft traditions in India. Fired earth becomes sculpture, temple relief, pottery, horses, and ritual objects."
  },
  {
    id: "palm-leaf",
    name: "Palm Leaf Engraving",
    region: "Odisha & Kerala",
    category: "Engraving",
    colors: "#8B6F47",
    artisan: "Saraswati Moharana",
    village: "Puri",
    experience: "21 years",
    image: craftImages[29],
    story: "Palm leaf engraving preserves an ancient manuscript tradition. Artists incise drawings and text into treated leaves, recalling a time before paper."
  }
].map((form, index) => ({
  ...form,
  image: artImageSets[form.id]?.[0] || form.image,
  productImages: artImageSets[form.id]?.slice(1, 5) || [],
  artisanImage: artisanImages[index % artisanImages.length],
  fallbackImage: makeCraftImage(form.name.replace(" Painting", ""), form.colors, index + 1)
}));

export const categories = ["All", ...artForms.map((form) => form.name)];

export const products = artForms.flatMap((form, formIndex) =>
  productTypes.map((type, index) => ({
    id: `${form.id}-${index + 1}`,
    title: `${form.name} ${type}`,
    category: form.name,
    artFormId: form.id,
    region: form.region,
    price: priceBase[index] + formIndex * 130,
    rating: Number((4.55 + ((formIndex + index) % 5) * 0.08).toFixed(1)),
    artisan: form.artisan,
    location: form.village,
    handmade: `Handmade in ${form.region}`,
    image: form.productImages[index % form.productImages.length] || form.image,
    stock: index === 3 && formIndex % 5 === 0 ? 0 : 4 + ((formIndex + index) % 7),
    fallbackImage: makeCraftImage(type.replace("Handmade ", ""), form.colors, formIndex * 10 + index + 1),
    story: form.story
  }))
);

export const featuredProducts = products.filter((_, index) => index % 7 === 0).slice(0, 12);
export const getArtFormById = (id) => artForms.find((form) => form.id === id);
export const getProductsByArtId = (id) => products.filter((product) => product.artFormId === id);

export const stories = artForms.map((form) => ({
  title: `${form.name}: ${form.village.split(",")[0]} to your home`,
  craft: form.name,
  artisan: form.artisan,
  location: form.village,
  experience: form.experience,
  image: form.artisanImage,
  preview: `"I began with ${form.name.toLowerCase()} because it was already part of home life in ${form.village}. Today I still feel proud when a buyer understands the work behind each line, stitch, or shape."`,
  full: `I am ${form.artisan} from ${form.village}. I started learning ${form.name.toLowerCase()} when I was young, first by watching elders prepare materials, repeat patterns, and correct tiny mistakes with patience. What began as helping at home slowly became my profession. After ${form.experience} of practice, I still feel that every piece carries my village, my family, and my own discipline. I love this work because it gives shape to memory. Some days are slow and difficult, but when my hands settle into the rhythm of ${form.category.toLowerCase()}, I feel peaceful. Buyers usually see the finished product; I want them to also feel the hours of attention, the respect for tradition, and the joy I put into each handmade piece.`
}));

export const testimonials = [
  "The products feel warm and personal, like buying from the artisan's own studio.",
  "The KYC verified badge gives confidence without making the marketplace feel corporate.",
  "The cultural story beside each product makes the craft meaningful, not just decorative."
];
