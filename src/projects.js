window.portfolioCatalog = {
  categories: [
    { id: "games", title: "Games" },
    { id: "worlds", title: "Interactive Worlds" },
    { id: "experiments", title: "Experiments" }
  ],
  projects: [
    {
      id: "qingming-scroll", title: "Along the Bian River", categories: ["games"], stage: "browser",
      cover: "./games/qingming-scroll/cover.webp?v=e9b8f124", link: "./games/qingming-scroll/?lang=en",
      action: "Play in English", alternate: {link: "./games/qingming-scroll/?lang=zh", label: "汴河入画 · 中文游览", lang: "zh-CN"},
      summary: "Watch a grain barge lower its mast at Rainbow Bridge. Walk on into a dye shop, tea house or pharmacy, or open the original Qingming handscroll to see the same stretch of river."
    },
    {
      id: "milkfrog-ai", title: "MilkFrog AI", categories: ["experiments"], stage: "browser",
      cover: "./milkfrog-ai/cover.webp", link: "./milkfrog-ai/",
      action: "Ask MilkFrog",
      summary: "Ask Naiwa a question in English or Chinese. Open its thinking log if you catch it laughing."
    },
    {
      id: "aurelride", title: "AurelRide", categories: ["worlds"], stage: "browser",
      cover: "./assets/covers/aurelride.webp", link: "https://henryshi11.github.io/aurelride/",
      gameplayPoster: "./assets/work/aurelride.webp",
      action: "Play AurelRide", video: "https://henryshi11.github.io/aurelride/preview.mp4",
      summary: "Cycle through cherry orchards, along riverbeds and around a mountain fortress."
    },
    {
      id: "photon-maze", title: "Photon Maze", categories: ["games"], stage: "browser",
      cover: "./assets/covers/photon-maze.webp", link: "https://henryshi11.github.io/photon-maze/",
      action: "Play Photon Maze",
      summary: "Guide a beam through mirrors and glass prisms in six puzzle chambers or an endless maze."
    },
    {
      id: "livingpond", title: "LivingPond", categories: ["worlds"], stage: "wallpaper",
      cover: "./assets/covers/livingpond.webp", link: "https://henryshi11.github.io/lotus-pond/",
      action: "Open the pond", download: "https://henryshi11.github.io/lotus-pond/lotus-pond-github-repo.zip",
      summary: "Touch the water to scatter the koi. The desktop download supports Lively Wallpaper and Wallpaper Engine."
    },
    {
      id: "snowboard", title: "Aurel Peak · Halo Run", categories: ["games"], stage: "browser",
      cover: "./assets/covers/snowboard.webp", link: "./games/aurel-peak/index.html",
      action: "Ride Crown Ridge",
      summary: "Carve an endless alpine ridge, pick a jump and line up your landing."
    },
    {
      id: "teris", title: "Teris Tower Defense", categories: ["games"], stage: "ios",
      cover: "./assets/covers/teris.webp",
      link: "https://apps.apple.com/ca/app/teris-tower-defense/id6814631623", action: "View on the App Store",
      summary: "An iPhone strategy game. Stack and merge defenders on a tower that has to stay balanced."
    }
  ]
};
