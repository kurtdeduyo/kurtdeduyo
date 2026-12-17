import type { ProjectMedia, ProjectSectionProps } from "./ProjectSection"
import { assetUrl } from "./assets"

export const PROJECTS_PATH = "/projects"

export const PROJECT_COLLECTIONS = {
  "1": {
    key: "1",
    title: "Graphic Design",
    id: "graphic-design",
  },
  "2": {
    key: "2",
    title: "Illustration",
    id: "illustration",
  },
  "3": {
    key: "3",
    title: "Branding",
    id: "branding",
  },
} as const

export type ProjectKey = keyof typeof PROJECT_COLLECTIONS
export type ProjectCollection = (typeof PROJECT_COLLECTIONS)[ProjectKey]

export const projectCollectionPath = (id: ProjectCollection["id"]) =>
  `${PROJECTS_PATH}#${id}`

export function isProjectKey(key: string): key is ProjectKey {
  return Object.prototype.hasOwnProperty.call(PROJECT_COLLECTIONS, key)
}

const yearLogSpread = (
  file: string,
  alt: string,
  width = 1080,
  height = 1350,
): ProjectMedia => ({
  src: assetUrl(`2025-year-log/${file}.webp`),
  alt,
  width,
  height,
})

const gridAndChaosMockup = (file: string, alt: string): ProjectMedia => ({
  src: assetUrl(`grid-and-chaos/${file}.webp`),
  alt,
  width: 1424,
  height: 1350,
})

const isangPirasoLangBoard = (file: string, alt: string): ProjectMedia => ({
  src: assetUrl(`isang-piraso-lang/${file}.webp`),
  alt,
  width: 2560,
  height: 1440,
})

const illustrationPiece = (
  file: string,
  alt: string,
  height = 1760,
  width = 1760,
): ProjectMedia => ({
  src: assetUrl(`illustration/${file}.webp`),
  alt,
  width,
  height,
})

function shuffleIllustrations(pieces: ProjectMedia[]) {
  for (let i = pieces.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const piece = pieces[i]
    pieces[i] = pieces[j]
    pieces[j] = piece
  }
  return pieces
}

const heraniBoard = (
  file: string,
  alt: string,
  height = 1413,
  width = 2000,
): ProjectMedia => ({
  src: assetUrl(`herani/${file}.webp`),
  alt,
  width,
  height,
})

const newBeginningsBoard = (
  file: string,
  alt: string,
  width: number,
  height: number,
): ProjectMedia => ({
  src: assetUrl(`new-beginnings/${file}.webp`),
  alt,
  width,
  height,
})

const honeyconGraphic = (
  file: string,
  alt: string,
  width = 1920,
  height = 1920,
): ProjectMedia => ({
  src: assetUrl(`pxh-honeycon/${file}`),
  alt,
  width,
  height,
})

export const PROJECTS_BY_COLLECTION: Record<
  ProjectCollection["id"],
  readonly ProjectSectionProps[]
> = {
  "graphic-design": [
    {
      id: "2025-year-log",
      title: "2025 Year Log",
      subtitle:
        "Consider this my 2025 highlight reel, minus the actual highlights. A little archive of places, people, projects, and moments that made their way into the year. Basically, 2025 as I remember it.",
      brief: "A personal visual year-end recap documenting the moments, and little things that made up 2025.",
      insight: "Not everything worth keeping needs to stay digital.",
      shift: {
        title: "Filed under 2025.",
        description:
          "A year-end archive that takes things beyond the screen. Bringing together printed photos, handwritten notes, and little keepsakes in a format worth holding onto.",
      },
      year: "2025",
      role: "Graphic Design, Editorial Layout",
      prioritizeCover: true,
      images: [
        yearLogSpread("01-cover", "2025 Year Log cover with an orange folder, paper clippings, and a portrait"),
        yearLogSpread("02-top-activities", "Top Activities collage on a cutting mat"),
        yearLogSpread("03-watchlist", "Favorite first watches arranged like postage stamps on a notebook sheet"),
        yearLogSpread("04-heavy-rotation", "Heavy Rotation spread with albums, artists, and songs on file tabs", 1082, 1352),
        yearLogSpread("05-app-rotation", "App Rotation presented as a receipt on orange paper"),
        yearLogSpread("06-everyday-carry", "Everyday Carry flat lay of a cap, phone, notebook, and other personal objects", 1083, 1353),
        yearLogSpread("07-coffee-wrapped", "Coffee Wrapped spread with a clipped sheet of coffee photos", 1082, 1352),
        yearLogSpread("08-recap", "2025 Recap photo collage", 1082, 1352),
        yearLogSpread("09-closing", "My 2025 Was All About closing spread, styled as a note in an envelope"),
      ],
    },
    {
      id: "grid-and-chaos",
      title: "Grid & Chaos",
      subtitle:
        "Grid & Chaos explores what happens when structure and spontaneity come together. Expressed through a woven poster, the design plays with grids, typography, images, and unexpected combinations. It's about bringing together things that seem out of place and seeing how they work as one.",
      brief: "Experiment with different approaches to visual composition.",
      insight: "Sometimes, breaking the pattern is what makes you notice it in the first place.",
      shift: {
        title: "Woven in Grid & Chaos.",
        description:
          "Taking the familiar structure of a grid and turning it on its head through a woven poster. A mix of order, disruption, and unexpected combinations that find their own way of working together.",
      },
      year: "2025",
      role: "Poster Design, Typography",
      images: [
        gridAndChaosMockup(
          "01-overlapping-posters",
          "Overlapping portrait and landscape Grid & Chaos posters on a light gray backdrop",
        ),
        gridAndChaosMockup(
          "02-landscape-poster",
          "Landscape Grid & Chaos poster with silver ellipses, type, and collage on an orange grid",
        ),
        gridAndChaosMockup(
          "03-portrait-poster",
          "Portrait Grid & Chaos poster with orange ellipses and cutout images on a silver grid",
        ),
        {
          src: assetUrl("grid-and-chaos/04-woven-poster.webp"),
          alt: "The finished Grid & Chaos poster, woven from orange and silver printed strips and photographed on concrete",
          width: 1800,
          height: 1800,
        },
      ],
    },
    {
      id: "simply-i-create",
      title: "Simply, I Create",
      subtitle: "A personal manifesto in portraits and handwritten notes.",
      brief: "Create a personal manifesto that reflects your creative values, principles, and aspirations.",
      insight: "I'm still figuring out who I am, but every time I create, I get to express a little more of it.",
      shift: {
        title: "Simply, I create.",
        description:
          "A personal manifesto exploring the values, experiences, and intentions that shape who I am and the creative I aspire to become.",
      },
      year: "2025",
      role: "Graphic Design",
      images: [
        {
          src: assetUrl("simply-i-create/manifesto.webp"),
          alt: "Two orange folders on a cutting mat: a clipped portrait collage titled Simply, I Create and a handwritten manifesto of principles, practices, and promises",
          width: 3261,
          height: 2100,
        },
      ],
    },
    {
      id: "on-my-putte",
      title: "On My Puter",
      subtitle:
        "Inspired by the things I love about both worlds, On My Puter brings together technology, physical objects, and the charm of making things by hand. Reimagining the digital workspace through an analog lens, with a touch of old-school nostalgia.",
      brief: "Explore the relationship between digital and analog through a visual design experiment.",
      insight:
        "We can love the convenience of the digital world while still finding joy in things we can touch, collect, and make by hand.",
      shift: {
        title: "On my puter.",
        description:
          "Reimagining the familiar computer desktop through an analog lens, bringing together digital elements, physical objects, and the charm of making things by hand.",
      },
      year: "2026",
      role: "Graphic Design, Digital Illustration",
      images: [
        {
          src: assetUrl("on-my-putte/01-cover.webp"),
          alt: "An open orange-and-gray ring binder with lettering on the left, a laptop keyboard on the right, and a virtual pet keychain hanging from the rings",
          width: 1080,
          height: 1350,
        },
      ],
    },
    {
      id: "loonatic",
      title: "LOONATIC",
      subtitle:
        "A kinetic typography piece for “LOONATIC” by LOONA Odd Eye Circle, translating the song’s quirky, dreamlike sound into moving type. Through playful letter distortions, shifting layouts, and rhythmic transitions.",
      year: "2024",
      role: "Kinetic Typography",
      images: [],
      video: {
        sources: [
          {
            src: assetUrl("loonatic/loonatic-hd.webm"),
            type: 'video/webm; codecs="av01.0.08M.08, opus"',
          },
          {
            src: assetUrl("loonatic/loonatic.mp4"),
            type: "video/mp4",
          },
        ],
        poster: assetUrl("loonatic/loonatic-poster.webp"),
        label: "LOONATIC kinetic typography video set to music by LOONA Odd Eye Circle",
        width: 1920,
        height: 1080,
      },
    },
    {
      id: "isang-piraso-lang",
      title: "Saka Na Kalendaryo",
      subtitle: "A 2025 calendar sold one month at a time.",
      brief:
        "Challenge Joaquin’s view of Filipino “smallness” by highlighting the strengths and cultural value found within it.",
      insight: "Some filipinos dont live by the year, we live by the now",
      shift: {
        title: "Isang piraso lang.",
        description:
          "Reclaiming smallness as a mindful way of living through a single piece-sold calendar, showing how even the simplest acts of care, survival, and choice can be enough.",
      },
      year: "2024",
      role: "Calendar Design, Typography",
      images: [
        isangPirasoLangBoard("01-january-to-june", "Six brightly colored calendar cards from January through June, arranged in a staggered row"),
        isangPirasoLangBoard("02-calendar-packaging", "Saka Na Kalendaryo packaging with a green 2025 date and the words “sold per month”"),
        isangPirasoLangBoard("03-july-to-december", "Calendar cards from July through December fanned out against a dark background"),
        isangPirasoLangBoard("04-all-twelve-months", "All twelve illustrated calendar cards on a dark background, arranged in two rows"),
      ],
    },
  ],
  illustration: [
    {
      id: "illustration-compilation",
      title: "Selected Illustrations",
      subtitle:
        "Aside from design, illustration is another creative outlet of me exploring ideas, experimenting with different styles, and bringing all sorts of characters and concepts to life. A collection of personal works, visual experiments, and everything in between.",
      year: ["2024", "2026"],
      role: "Digital Illustration",
      imageLayout: "paired",
      // Shuffle once per page load so scrolling and category jumps keep the same order.
      images: shuffleIllustrations([
        illustrationPiece("01-shared-earbuds", "Two passengers share wired earbuds on a bus, one resting on the other’s shoulder", 1408),
        illustrationPiece("02-bus-ride", "Two passengers lean together on a bus in amber light", 1408),
        illustrationPiece("03-learning-to-love", "Braids frame lettering on a shirt: “learning to love without letting it consume me”"),
        illustrationPiece("04-headphones", "A person with headphones and closed eyes, surrounded by glowing circles"),
        illustrationPiece("05-under-the-umbrella", "Two people face each other beneath a translucent umbrella", 1408),
        illustrationPiece("06-tall-grass", "A figure in a field of tall grass with orange clouds overhead"),
        illustrationPiece("07-sunflowers", "A portrait of a person surrounded by sunflowers"),
        illustrationPiece("08-window-seat", "Two people look at each other beside a sunlit window", 1408),
        illustrationPiece("09-desk-fan", "A person beside a fan in a room lit by the late sun"),
        illustrationPiece("10-braiding-hair", "One person braids another’s hair in a sunlit room", 1408),
        illustrationPiece("11-classroom-desk", "Two students in uniform by a wooden classroom desk, with an orange backpack at their feet", 1760, 1408),
        illustrationPiece("12-library", "Two readers peek sideways over an open book and a ring-bound notebook in front of bookshelves", 1408),
        illustrationPiece("13-train-carriage", "Two passengers wearing earbuds look in opposite directions in an amber train carriage", 1173),
        illustrationPiece("14-camera-portrait", "A student with a notebook stands in front of an enlarged portrait of someone holding a camera", 1408),
      ]),
    },
  ],
  branding: [
    {
      id: "herani",
      title: "Herani",
      subtitle:
        "A rebrand for Herani, a DIY hair color brand, built around the freedom to experiment. Through vibrant gradients, playful forms, and rounded typography, the identity captures the expressive side of hair color. The packaging takes this a step further, encouraging users to mix and match shades and create colors of their own. Made for those who aren't afraid to dye it loud.",
      brief:
        "Rebrand Herani, a DIY hair color brand, with an identity that reflects self-expression and the freedom to experiment with color.",
      insight:
        "Hair color is more than changing how you look. It's a way to play around with who you want to be.",
      shift: {
        title: "Dye it loud.",
        description:
          "A vibrant identity that celebrates the freedom to experiment, mix and match shades, and create a look that's entirely your own.",
      },
      year: "2026",
      role: "Brand Identity, Packaging Design",
      images: [
        heraniBoard(
          "01-brand-identity",
          "Herani identity board with a palette-shaped lowercase h, logo variants, color palette, typography, and campaign applications",
          2300,
          1626,
        ),
        heraniBoard(
          "02-dye-it-loud",
          "Dye It Loud campaign artwork with rainbow-colored hair and the white Herani wordmark",
        ),
        heraniBoard(
          "03-kit-insert",
          "Open Herani kit topped by a gradient insert reading “Color that’s unmistakably yours”",
          1500,
        ),
        heraniBoard(
          "04-color-kit",
          "Color Kit board showing the bleach set, hair color conditioners, and mixing tools",
        ),
        heraniBoard(
          "05-boxed-kit",
          "Open Herani box with color bottles, bleach products, and printed campaign materials",
          1500,
        ),
        heraniBoard(
          "06-shade-mixing",
          "Herani shade guide with color bottles and examples of shades made by mixing them",
        ),
        heraniBoard(
          "07-mixing-tools",
          "A mixing palette and applicator brushes resting inside the open Herani kit",
          1500,
        ),
      ],
    },
    {
      id: "new-beginnings",
      title: "PXH New Beeginnings 2025",
      subtitle: "A futuristic event identity for Pixel Hive’s General Assembly.",
      brief: "Refresh the comics organization’s event identity with a futuristic visual direction.",
      insight: "Every new chapter brings an opportunity to explore new possibilities.",
      shift: {
        title: "Code-GA.",
        description:
          "A fresh visual identity that marks a new era for the organization, reimagining its comic book roots through a futuristic lens.",
      },
      year: "2025",
      role: "Event Identity, Graphic Design",
      images: [
        newBeginningsBoard(
          "01-event-cover",
          "New Beeginnings event cover with a yellow wordmark and colorful honeycomb outlines",
          1920,
          1080,
        ),
        newBeginningsBoard(
          "02-wordmark-and-emblem",
          "Cyan New Beeginnings wordmark and orange Pixel Hive emblem against contrasting gradients",
          2408,
          915,
        ),
        newBeginningsBoard(
          "04-color-palette",
          "Eight event color swatches with hex codes, led by bright yellow",
          2408,
          1099,
        ),
        newBeginningsBoard(
          "03-event-and-characters",
          "General Assembly event poster paired with two illustrated characters in bright futuristic suits",
          2175,
          1350,
        ),
        newBeginningsBoard(
          "05-event-reminder",
          "Yellow halftone reminder reading “Code GA: Starting now”",
          1116,
          1116,
        ),
        newBeginningsBoard(
          "06-typography",
          "Typography board comparing Golden Circle headlines with Inter Tight body text",
          2408,
          1099,
        ),
        newBeginningsBoard(
          "07-welcome-to-the-hive",
          "Four-panel Welcome to the Hive announcement with new member lists in orange frames",
          2796,
          2800,
        ),
      ],
    },
    {
      id: "pxh-honeycon",
      title: "PXH Honeycon: Flowers and Thorns",
      subtitle: "An event identity for Pixel Hive’s Honeycon 2025.",
      brief: "Create an event identity for Pixel Hive that brings together two contrasting themes: Flowers and Thorns.",
      insight: "We all have sides that bloom and sides that bite.",
      shift: {
        title: "Flowers & thorns.",
        description:
          "A dual-themed event identity that explores the contrast between softness and edge through expressive visuals, bold colors, and contrasting design elements.",
      },
      year: "2025",
      role: "Event Identity, Graphic Design",
      imageLayout: "paired",
      fullWidthImageCount: 2,
      images: [
        honeyconGraphic(
          "banner.webp",
          "Wide Honeycon: Flowers and Thorns banner with a gilded bee crest and blackletter wordmark on parchment",
          1920,
          711,
        ),
        honeyconGraphic(
          "01-event-banner.jpg",
          "Main Honeycon poster with a gilded bee crest, July 14–16, 2025 dates, and the Interweave Campus venue",
          1620,
          2025,
        ),
        honeyconGraphic(
          "flowers-spotlight.webp",
          "Delicate as a Flower spotlight with a pink tulip, gold bee, and an illustrated letter about rebirth",
        ),
        honeyconGraphic(
          "thorns-spotlight.webp",
          "A Thorn By My Side spotlight with a copper bee, dark envelopes, and a letter about growing through adversity",
        ),
        honeyconGraphic(
          "pixel-hive-emblem.webp",
          "Gold Pixel Hive monogram inside a hexagonal seal over textured parchment",
        ),
        honeyconGraphic(
          "02-guest-artists.jpg",
          "Guest Artists announcement in red blackletter over a faint castle illustration",
        ),
        honeyconGraphic(
          "03-flowers-artist.jpg",
          "AWORKOFKART guest artist graphic with a glowing portrait framed by pink roses and a golden bee",
        ),
        honeyconGraphic(
          "04-thorns-artist.jpg",
          "Vexpyra guest artist graphic with jagged white lettering framed by dark briars and a copper bee",
        ),
        honeyconGraphic(
          "05-comics-contest.jpg",
          "Think Outside the Panel, a four-panel comics contest poster with red lettering over a wax-seal motif",
        ),
        honeyconGraphic(
          "06-contest-description.jpg",
          "Contest prompt inviting artists to push the boundaries of the four-panel comics format",
        ),
      ],
    },
  ],
}
