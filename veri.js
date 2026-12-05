/* ============================================================
   TÜM TASARIMLAR BU DOSYADAN BESLENİR — sadece burayı düzenle.
   gorsel: kendi resmin için "resimler/dosya.jpg" yaz.
   Boş bırakılırsa örnek fotoğraf gösterilir (picsum.photos).
   ============================================================ */
window.VERI = {
  ad: "prupaze",
  slogan: "Gamer first, everything else second. Games, anime, movies, series and music — scroll and get to know me.",
  tarih: "October 2026",
  girisVideo: "ao4RCon11eY",   // giriş ekranından sonra çalan YouTube klibi (DVRST — Close Eyes); boş bırakılırsa giriş ekranı çıkmaz
  kick: "prupaze",   // Kick kanal adı: yayındaysa canlı yayın, değilse çevrimdışı kartı gösterilir; boş bırakılırsa bölüm çıkmaz
  sosyal: [
    { ad: "Kick",      kullanici: "prupaze", url: "https://kick.com/prupaze" },
    { ad: "Instagram", kullanici: "@prupaze", url: "https://www.instagram.com/prupaze/" },
    { ad: "Steam",     kullanici: "prupaze", url: "https://steamcommunity.com/id/prupaze/" },
    { ad: "FACEIT",    kullanici: "-prupaze", url: "https://www.faceit.com/tr/players/-prupaze" },
    { ad: "X",         kullanici: "@prupaze", url: "https://x.com/prupaze" }
  ],
  bolumler: [
    {
      id: "oyun", baslik: "Games", kisa: "Games",
      yazi: "Everyone who knows me knows it: games come first. Reflexes, teamwork and one more round. The games I've sunk the most hours into.",
      liste: [
        { ad: "Counter-Strike 2", yil: 2023, not: "A classic. Every round is a new story." },
        { ad: "Valorant", yil: 2020, not: "Agents, abilities, clean aim." },
        { ad: "ARC Raiders", yil: 2025, not: "Go topside, grab the loot, get out alive." }
      ],
      gorseller: ["resimler/cs2-kapak.jpg", "resimler/valorant-kapak.jpg", "resimler/arc-raiders-kapak.jpg"], tohum: "oyun"
    },
    {
      id: "anime", baslik: "Anime", kisa: "Anime",
      yazi: "My go-to between matches. Four elements, seven sins and plenty of chaos: shows whose openings I never skip.",
      liste: [
        { ad: "Avatar: The Last Airbender", yil: 2005, not: "Water, earth, fire, air. A legendary journey." },
        { ad: "The Seven Deadly Sins", yil: 2014, not: "Seven sins, one team." },
        { ad: "Dandadan", yil: 2024, not: "Aliens, ghosts and pure chaos." }
      ],
      gorseller: ["resimler/avatar-kapak.jpg", "resimler/seven-deadly-sins-kapak.jpg", "resimler/dandadan-kapak.jpg"], tohum: "anime"
    },
    {
      id: "film", baslik: "Movies", kisa: "Movies",
      yazi: "Even when I leave my screen, I'm in front of a screen. Survival, a quiet hitman and revenge: movies I rewatch again and again.",
      liste: [
        { ad: "The Martian", yil: 2015, not: "Alone on Mars, surviving with science." },
        { ad: "Léon: The Professional", yil: 1994, not: "A hitman, a girl and a potted plant." },
        { ad: "Kill Bill: Vol. 1", yil: 2003, not: "Yellow jumpsuit, katana and a kill list." }
      ],
      gorseller: ["resimler/the-martian-kapak.jpg", "resimler/leon-kapak.jpg", "resimler/kill-bill-vol1-kapak.jpg"], tohum: "film"
    },
    {
      id: "dizi", baslik: "Series", kisa: "Series",
      yazi: "Binges that start in the lobby queue and last until sunrise. Kitchen chaos, northern warriors and a zombie apocalypse.",
      liste: [
        { ad: "The Bear", yil: 2022, not: "Stress in the kitchen, art on screen. Yes, chef!" },
        { ad: "Vikings", yil: 2013, not: "The legend of Ragnar, the road to Valhalla." },
        { ad: "The Walking Dead", yil: 2010, not: "A masterclass in post-apocalyptic survival." }
      ],
      gorseller: ["resimler/the-bear-kapak.jpg", "resimler/vikings-kapak.jpg", "resimler/the-walking-dead-kapak.jpg"], tohum: "dizi"
    },
    {
      id: "muzik", baslik: "Music", kisa: "Music",
      yazi: "Hype before the match, calm after it. From Nordic rituals to French pop — what's always on repeat in my headphones.",
      liste: [
        { ad: "Heilung — Alfadhirhaiti", yil: 2015, not: "Drums, ritual and goosebump-level energy." },
        { ad: "Lady XO — One Thing About Me", yil: 2021, not: "Pure confidence, always on repeat." },
        { ad: "L.E.J — La dalle", yil: 2015, not: "French, energetic and contagious." }
      ],
      gorseller: ["resimler/heilung-ofnir-kapak.jpg", "resimler/lady-xo-fire-kapak.jpg", "resimler/lej-la-dalle-kapak.jpg"], tohum: "muzik"
    }
  ]
};

/* Yardımcı: kendi görselin yoksa örnek fotoğraf döner. */
window.gorsel = function (bolum, i, w, h, gri) {
  const kendi = bolum.gorseller && bolum.gorseller[i];
  if (kendi) return kendi;
  return `https://picsum.photos/seed/${bolum.tohum}${i}/${w}/${h}${gri ? "?grayscale" : ""}`;
};

/* Yardımcı: ekrana girince .gor sınıfı ekler (kayarken belirme efekti). */
window.belirt = function (secici) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("gor"); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(secici).forEach(el => io.observe(el));
};
