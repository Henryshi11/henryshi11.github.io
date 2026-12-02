window.portfolioCatalog = {
  categories: [
    { id: "games", title: "Games" },
    { id: "worlds", title: "Interactive Worlds" }
  ],
  projects: [
    {
      id: "aurelride", title: "AurelRide", categories: ["worlds"], stage: "browser",
      image: "./assets/work/aurelride.webp", link: "https://henryshi11.github.io/aurelride/",
      action: "Play AurelRide", video: "https://henryshi11.github.io/aurelride/preview.mp4",
      summary: "Cycle through cherry orchards, along riverbeds and around a mountain fortress."
    },
    {
      id: "photon-maze", title: "Photon Maze", categories: ["games"], stage: "browser",
      image: "./assets/work/photon-maze.webp?v=alpine1", link: "https://henryshi11.github.io/photon-maze/",
      action: "Play Photon Maze",
      summary: "Guide a beam through mirrors and glass prisms in six puzzle chambers or an endless maze."
    },
    {
      id: "livingpond", title: "LivingPond", categories: ["worlds"], stage: "wallpaper",
      image: "./assets/work/livingpond.jpg", link: "https://henryshi11.github.io/lotus-pond/",
      action: "Open the pond", download: "https://henryshi11.github.io/lotus-pond/lotus-pond-github-repo.zip",
      summary: "Touch the water to scatter the koi. The desktop download supports Lively Wallpaper and Wallpaper Engine."
    },
    {
      id: "snowboard", title: "Aurel Peak · Halo Run", categories: ["games"], stage: "browser",
      image: "./assets/work/snowboard.webp?v=alpine1", link: "./games/aurel-peak/index.html",
      action: "Ride Crown Ridge",
      summary: "Carve an endless alpine ridge, pick a jump and line up your landing."
    },
    {
      id: "teris", title: "Teris Tower Defense", categories: ["games"], stage: "ios",
      link: "https://apps.apple.com/ca/app/teris-tower-defense/id6814631623", action: "View on the App Store",
      summary: "An iPhone strategy game. Stack and merge defenders on a tower that has to stay balanced."
    }
  ]
};
