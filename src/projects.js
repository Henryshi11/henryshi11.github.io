window.portfolioCatalog = {
  categories: [
    { id: "games", title: "Games" },
    { id: "worlds", title: "Interactive Worlds" },
    { id: "experiments", title: "Experiments" }
  ],
  projects: [
    {
      id: "calgary-city", title: "Calgary City", categories: ["games"], stage: "browser",
      cover: "./games/calgary-city/cover.webp", link: "./games/calgary-city/",
      action: "Play Calgary City",
      summary: "Drive north across the Centre Street Bridge, follow the Bow River or park downtown and explore Stephen Avenue on foot. Play on a desktop with a keyboard and mouse."
    },
    {
      id: "qingming-scroll", title: "Along the Bian River", categories: ["worlds"], stage: "browser",
      cover: "./games/qingming-scroll/cover.webp?v=e9b8f124", link: "./games/qingming-scroll/?lang=en",
      action: "Walk in English", alternate: {link: "./games/qingming-scroll/?lang=zh", label: "汴河入画 · 中文游览", lang: "zh-CN"},
      summary: "Watch a grain barge lower its mast at Rainbow Bridge. Walk through six districts in the late sun, save a postcard or compare the view with the original handscroll."
    },
    {
      id: "milkfrog-ai", title: "MilkFrog AI", categories: ["experiments"], stage: "browser",
      cover: "./milkfrog-ai/cover.webp", link: "./milkfrog-ai/",
      action: "Ask MilkFrog",
      summary: "Chat with Naiwa in English or Chinese. Turn the funniest replies into a three-panel comic and save it as a PNG."
    },
    {
      id: "aurelride", title: "AurelRide", categories: ["worlds"], stage: "browser",
      cover: "./assets/covers/aurelride.webp", link: "./aurelride/",
      gameplayPoster: "./assets/work/aurelride.webp?v=classicride1",
      action: "Play AurelRide", video: "./aurelride/silk-in-motion.mp4?v=classicride1", originalRide: "./aurelride/preview.mp4",
      summary: "Choose a rider and bike, lean into the orchard bends and play a melody on eight wind chime trails."
    },
    {
      id: "photon-maze", title: "Photon Maze", categories: ["games"], stage: "browser",
      cover: "./assets/covers/photon-maze.webp", link: "./photon-maze/",
      action: "Play Photon Maze",
      summary: "Bend light through glass and rotate mirrors across 12 chambers, a daily puzzle and endless mazes."
    },
    {
      id: "livingpond", title: "LivingPond", categories: ["worlds"], stage: "wallpaper",
      cover: "./assets/covers/livingpond.webp", link: "./lotus-pond/",
      action: "Open the pond", download: "./lotus-pond/lotus-pond-github-repo.zip",
      summary: "Feed the koi, change the rain and watch fireflies gather at dusk. The desktop download supports Lively Wallpaper and Wallpaper Engine."
    },
    {
      id: "snowboard", title: "Boreal", categories: ["games"], stage: "browser",
      cover: "./assets/covers/snowboard.webp?v=boreal-air", link: "./games/aurel-peak/?v=boreal-air",
      gameplayPoster: "./assets/work/snowboard.webp?v=boreal-air", video: "./games/aurel-peak/ridge-run.mp4?v=boreal-air",
      previewTitle: "Watch the descent",
      action: "Start riding",
      summary: "Ski or snowboard down an endless mountain. Carve through powder, race an avalanche or launch off Big Air Ridge. Pause to switch gear and choose a starting point."
    },
    {
      id: "teris", title: "Teris Tower Defense", categories: ["games"], stage: "ios",
      cover: "./assets/covers/teris.webp",
      link: "https://apps.apple.com/ca/app/teris-tower-defense/id6814631623", action: "View on the App Store",
      summary: "An iPhone strategy game. Stack and merge defenders on a tower that has to stay balanced."
    }
  ]
};
