/* Each project has a stable id, one or more category ids, a stage, and a brief.
   Add a project here to update its detail page, category listings, search and counts.
   A planned project appears in Project plans automatically. */
window.northspokeCatalog = {
  categories: [
    { id: "calgary", title: "Calgary Local", description: "Project plans for Calgary retailers, contractors and property teams, plus a reusable retail brief." },
    { id: "games", title: "Games", description: "Play a browser game, explore an iPhone release, or read a design brief for an upcoming experiment." },
    { id: "tools", title: "Tools & workflows", description: "Software ideas for handling records, comparing costs and making repeatable work easier." },
    { id: "creative", title: "Prompts & media", description: "Original prompts you can copy and production plans for interactive stories, sound and video." }
  ],
  stages: { plan: "Project plan", browser: "Browser game", ios: "iPhone game", prompt: "Usable prompt" },
  projects: [
    {
      id: "demo-recap", title: "Grocery demo recap", categories: ["calgary", "tools"], stage: "plan",
      summary: "Turn a sampling shift into a one-page report a food brand can use to plan its next store visit.",
      audience: "Calgary food brands and coordinators running in-store tastings.",
      deliverable: "A shift sheet with the store, product, hours, samples handed out, units sold when known, shopper comments and stock issues. A coordinator reviews the numbers before sharing the recap.",
      test: "Ask a coordinator to use the sheet for one shift. Time the write-up and ask which observation would change their next booking.",
      sampleTitle: "Copy the pilot shift sheet",
      sample: "Store and date:\nProduct and shift hours:\nSamples handed out:\nUnits sold (leave blank if unknown):\nStock or setup issues:\nOne shopper comment:\nWhat should change next time?\nReviewed by:"
    },
    {
      id: "contractor-renewals", title: "Contractor renewal tracker", categories: ["calgary", "tools"], stage: "plan",
      summary: "Give a small contractor one place to see whose certificate or insurance document needs attention before the next job.",
      audience: "Owners and office coordinators at small Calgary contracting firms.",
      deliverable: "A roster showing document type, expiry date, responsible person and renewal status. A weekly list highlights upcoming dates and missing records.",
      test: "Start with ten sample records from one trade. Check whether the coordinator catches the next renewal faster than with their current calendar."
    },
    {
      id: "cleaning-handover", title: "Cleaning sign-off report", categories: ["calgary", "tools"], stage: "plan",
      summary: "Hand a site manager a room-by-room record of a commercial clean, including anything that still needs attention.",
      audience: "Calgary cleaning crews and the managers who accept completed work.",
      deliverable: "A mobile room checklist with space for a photo, an exception and the name of the reviewer. The handover groups unresolved items on the first page.",
      test: "Use the checklist at one site and ask the manager to identify outstanding work without calling the crew."
    },
    {
      id: "bid-packet", title: "Bid document checklist", categories: ["calgary", "tools"], stage: "plan",
      summary: "Pull submission requirements, attachments and deadlines out of a tender so a small bidder can check its package.",
      audience: "Estimators and owners preparing construction or engineering bids in the Calgary area.",
      deliverable: "A review sheet with a source page for each requirement, an owner, a due date and a space for questions. The bidder signs off on the final interpretation.",
      test: "Compare the sheet against one completed tender and have an estimator flag omissions, ambiguous wording and time-consuming steps."
    },
    {
      id: "label-review", title: "Food label review packet", categories: ["calgary", "tools"], stage: "plan",
      summary: "Put package artwork and product specifications side by side so a reviewer can resolve discrepancies before printing.",
      audience: "Small food importers, distributors and label reviewers serving local retailers.",
      deliverable: "A comparison of product names, ingredients, quantities and language versions with page references and a list of open questions for the qualified reviewer.",
      test: "Try one product with two artwork revisions. Record which changes the reviewer accepts, corrects or escalates."
    },
    {
      id: "supplier-quotes", title: "Supplier quote comparison", categories: ["calgary", "tools"], stage: "plan",
      summary: "Compare quotes after pack size, minimum order and delivery fees have been brought onto the same basis.",
      audience: "Independent grocers, cafés and wholesale buyers in Calgary.",
      deliverable: "A comparison sheet showing unit cost and delivered order total at the buyer’s chosen quantity, with missing terms flagged before a supplier is selected.",
      test: "Rework one past purchase using two quotes. Ask the buyer whether the same supplier still wins when freight and case counts are included."
    },
    {
      id: "property-handover", title: "Property handover record", categories: ["calgary", "tools"], stage: "plan",
      summary: "Pair move-in and move-out observations by room so a property manager can trace when a condition was recorded.",
      audience: "Small Calgary property management teams handling unit turnovers.",
      deliverable: "A dated room-by-room packet with matched photos, notes, missing views and space for both parties’ observations.",
      test: "Compare two inspections of the same example unit and time how long a reviewer needs to find the evidence for one disputed mark."
    },
    {
      id: "invoice-match", title: "Invoice and work-log check", categories: ["calgary", "tools"], stage: "plan",
      summary: "Match billed visits and hours against completed job records before an invoice goes out.",
      audience: "Local service companies that bill for shifts, visits or hours on site.",
      deliverable: "A reconciliation table linking each invoice line to a job, date and recorded hours. Unmatched entries and rate differences go into a review list.",
      test: "Use a redacted billing batch. Compare the review time and confirmed discrepancies with the company’s usual manual check."
    },
    {
      id: "aurelride", title: "AurelRide", categories: ["games"], stage: "browser",
      summary: "Ride through cherry orchards, open meadows and the walls of a mountain fortress in a WebGL cycling world.",
      audience: "Players who enjoy an unhurried ride and a distant horizon.",
      deliverable: "A stylized Three.js world with custom shaders, camera views and procedural sound. The game launches directly in the browser.",
      link: "./aurelride/", action: "Play AurelRide", image: "./aurelride/preview.webp", alt: "A cyclist approaching a mountain fortress through a cherry orchard", video: "./aurelride/preview.mp4"
    },
    {
      id: "photon-maze", title: "Photon Maze", categories: ["games"], stage: "browser",
      summary: "Guide a beam through an optical maze where the angle of a mirror changes the entire path.",
      audience: "Puzzle players interested in light and geometry.",
      deliverable: "A Canvas puzzle built around light paths, reflection and refraction. Move through the browser game and watch how the beam responds.",
      link: "/photon-maze/", action: "Play Photon Maze"
    },
    {
      id: "teris", title: "Teris Tower Defense", categories: ["games"], stage: "ios",
      summary: "Stack character blocks into a tower that can hold its balance and defend against enemies on both sides.",
      audience: "iPhone players who enjoy physics puzzles and tower defense.",
      deliverable: "A Unity strategy game with mergeable character blocks and an endless mode unlocked after the opening level.",
      link: "https://apps.apple.com/ca/app/teris-tower-defense/id6814631623", action: "View on the App Store"
    },
    {
      id: "chonky-hop", title: "Chonky Hop", categories: ["games", "creative"], stage: "plan",
      summary: "A round cat hops between soft surfaces, with a different landing sound and bounce for each one.",
      audience: "Mobile players and viewers who enjoy tactile animation and relaxing sound.",
      deliverable: "A short route across three materials, playable by tapping or watchable as a continuous loop.",
      test: "Show the same short route with two sound treatments. Ask viewers which landing they want to hear again."
    },
    {
      id: "snowboard", title: "Alpine snowboard", categories: ["games"], stage: "plan",
      summary: "Follow a snowboarder down a long mountain slope, with the landscape, speed and recovery from a fall at the centre of the experience.",
      audience: "Browser players looking for a short, scenic downhill run.",
      deliverable: "One continuous descent with a readable rider silhouette, a broad turn, a drop and a recoverable tumble.",
      test: "Give a new player one run on a laptop. Watch whether they can steer, recover and keep the mountain in view."
    },
    {
      id: "livingpond", title: "LivingPond", categories: ["games", "creative"], stage: "plan",
      summary: "An interactive desktop pond where koi respond differently to the same ripple.",
      audience: "People who like quiet, lightly interactive desktop scenes.",
      deliverable: "A public preview built around one pond, clusters of lotus leaves and a ripple that a viewer can trigger.",
      test: "Record a calm scene followed by one interaction. Check whether viewers can distinguish the bold fish from the cautious ones."
    },
    {
      id: "quiz-engine", title: "Quiz Engine", categories: ["tools", "creative"], stage: "plan",
      summary: "Turn a short set of questions and scoring rules into a mobile-friendly quiz with a shareable result.",
      audience: "Creators who want to publish and revise a themed quiz.",
      deliverable: "One complete quiz with editable questions, transparent scoring and a distinct result for each outcome.",
      test: "Watch five people finish the quiz. Check which question slows them down and whether anyone chooses to share their result."
    },
    {
      id: "data-impact", title: "Data Impact Engine", categories: ["tools", "creative"], stage: "plan",
      summary: "Edit a long time series into a short video where viewers can follow the turning points.",
      audience: "Video creators explaining market history, games or other subjects with time-series data.",
      deliverable: "A captioned sequence with consistent axes, dated milestones and sound cues matched to the underlying numbers.",
      test: "Cut two versions of the same series. Ask viewers to identify the largest change and when it happened."
    },
    {
      id: "prompt-catalog", title: "Prompt card library", categories: ["tools", "creative"], stage: "plan",
      summary: "Pair each original prompt with the task it solves and a small example of the expected output.",
      audience: "Creators who keep rewriting prompts for repeatable tasks.",
      deliverable: "A browsable set of cards with a short brief, editable inputs and a copyable prompt. The two browser exercises here are early examples.",
      test: "Give a reader one card and a fresh input. Check whether they can use it without asking the author for clarification."
    },
    {
      id: "study-practice", title: "Math practice notebook", categories: ["tools"], stage: "plan",
      summary: "Help a student find the first incorrect step in a worked problem and retry that step on a nearby example.",
      audience: "Introductory university mathematics students and tutors.",
      deliverable: "One topic with worked examples, a short hint at each common mistake and a fresh problem to try independently.",
      test: "Ask a tutor and a student to try the same exercise. Check whether the student can explain the corrected step unaided."
    },
    {
      id: "conversation-companion", title: "AI conversation companion", categories: ["tools"], stage: "plan",
      summary: "Explore how a fictional conversation partner can remember chosen details across short sessions.",
      audience: "People interested in character-driven conversation.",
      deliverable: "A single character and a small set of user-editable memories, with a clear way to start fresh.",
      test: "Try two short conversations a day apart. Ask participants which remembered details felt useful and which they would remove."
    },
    {
      id: "retail-photo-brief", title: "Retail photo brief", categories: ["calgary", "creative"], stage: "prompt",
      summary: "Turn a real shelf photo into an English design brief that keeps the product packaging legible.",
      audience: "Retail teams briefing a designer on a product post.",
      deliverable: "Use the prompt with a store photo and verified product facts. Replace the bracketed text before copying it into your editor.",
      sampleTitle: "Copy the retail brief",
      sample: "Create a one-image retail post from [photo] for [product]. Keep the actual packaging, proportions, visible labels and shelf context. Use one short headline based on [verified feature]. Add two light hand-drawn accents using colours from the packaging. Place the headline where it will not cover the product name. Return the headline, a layout note and an English alt-text description. Flag any product claim that needs confirmation."
    },
    {
      id: "chalkboard-runner", title: "Chalkboard runner prompt", categories: ["creative"], stage: "prompt",
      summary: "A one-button game brief with a repeatable opening sequence and an accessible restart.",
      audience: "Anyone practising browser-game prototyping with Canvas.",
      deliverable: "Copy the brief into a coding assistant or use it as a small implementation exercise.",
      sampleTitle: "Copy the game prompt", sample: "Build a one-button game in a single HTML file. A chalk dot rolls across a blackboard. Let the player press Space or tap to jump over erasers. Score one point for each eraser cleared.\n\nGive the first three jumps equal spacing. After that, vary the gaps while keeping every jump reachable. On a collision, freeze for half a second and show a Retry button. Replay the same opening sequence so the player can learn its rhythm.\n\nDraw everything with Canvas. Put the score in the corner and make Retry work with a keyboard or a tap. Return the complete HTML file."
    },
    {
      id: "pocket-aquarium", title: "Pocket aquarium prompt", categories: ["creative"], stage: "prompt",
      summary: "A small Canvas exercise in fish movement, population controls and pausing a scene.",
      audience: "Creators learning to specify interactive animations.",
      deliverable: "Copy the brief and test whether the controls preserve each school’s movement when the count changes.",
      sampleTitle: "Copy the aquarium prompt", sample: "Create a small 2D fish tank in one self-contained HTML file. Draw two schools of fish with simple shapes. Give each school its own color and cruising speed.\n\nAdd controls for 8, 32 and 96 fish, plus a Pause button. When the count goes up, have new fish swim in from the edges while the others keep their positions. Pause should freeze the entire tank until I press it again.\n\nUse Canvas and plain JavaScript. On a phone, place the controls below the tank and keep them reachable by keyboard. Return the complete HTML file."
    },
    {
      id: "comic-storyboards", title: "Short comic storyboard", categories: ["creative"], stage: "plan",
      summary: "Plan a vertical comic around a final image that changes how the audience reads the opening scene.",
      audience: "Independent creators making short English-language comics.",
      deliverable: "A four-page storyboard with a visible action, a camera choice and a dialogue limit for each page.",
      test: "Show the sequence without narration. Ask readers what they thought the character wanted before and after the final page."
    }
  ]
};
