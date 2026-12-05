// Content for the inner pages. In Stage 5 the four "sample" lists below
// (events, runs, certificates, photos) move into Sanity. Until then they hold
// clearly labelled placeholders, so each page shows how a real entry looks.

export const STRAVA_URL = process.env.REACT_APP_STRAVA_URL || "";

export const PROJECTS = [
  { category: "Games", initials: "CL", mix: 70, title: "Cabin Ludo", tags: ["Unity 2D", "Photon Fusion", "PlayFab"], text: "Real-time multiplayer Ludo with rooms, logins, turns, dice and shop systems." },
  { category: "Games", initials: "GH", mix: 50, title: "GalaxyHunt", tags: ["AR", "Firebase", "DOTween"], text: "Location-based AR egg hunt with four mini-games: Snake, Tower Stack, Ball Swipe and Chix." },
  { category: "Games", initials: "TF", mix: 62, title: "Tory Farm", tags: ["Unity 2D", "PlayFab"], text: "Educational mini-games with 10+ activities, from farming and racing to cooking." },
  { category: "Games", initials: "WL", mix: 44, title: "Weelove Traffic Rules", tags: ["Unity 3D", "7 languages"], text: "3D trivia game across five levels that teaches road safety." },
  { category: "Games", initials: "MM", mix: 56, title: "MedMagic Kids", tags: ["Unity", "Education"], text: "Educational game for children." },
  { category: "Games", initials: "DZ", mix: 38, title: "Danger Zone Finding Game", tags: ["Unity"], text: "A game about spotting danger zones." },
  { category: "Apps", initials: "FR", mix: 48, title: "Food Recognition App", tags: ["Android", "Java", "TensorFlow Lite", "Firebase"], text: "Android app that recognises food from a photo and estimates its nutrients." },
  { category: "Web", initials: "AP", mix: 66, title: "Asad Portfolio", tags: ["React", "Vercel"], text: "This website, built in React and hosted on Vercel." },
  { category: "Web", initials: "SH", mix: 42, title: "Shopify Stores", tags: ["Shopify", "Liquid", "JavaScript"], text: "More than 15 stores delivered at Softvence Agency with a consistent 5-star Fiverr rating." },
];

export const SAMPLE_EVENTS = [
  { title: "Event name", date: "Month Year", place: "City", text: "A short note about what the event was and what you did there." },
  { title: "Event name", date: "Month Year", place: "City", text: "Added from the editing screen with a title, date, place and note." },
  { title: "Event name", date: "Month Year", place: "City", text: "Published entries show up here for visitors straight away." },
];

export const SAMPLE_RUNS = [
  { title: "Race name", date: "Month Year", distance: "42 km", text: "A short description of the race and how it went.", resultLink: "" },
  { title: "Race name", date: "Month Year", distance: "21 km", text: "Each entry has a name, description, certificate picture or PDF and a result link.", resultLink: "" },
  { title: "Race name", date: "Month Year", distance: "10 km", text: "New results are added from the editing screen with no code.", resultLink: "" },
];

export const CERTIFICATES = [
  { title: "Unity Essentials: One Month to Game Development Proficiency", issuer: "Nagorik Technologies Ltd.", date: "", sample: false },
  { title: "Certificate name", issuer: "Issuer", date: "Month Year", sample: true },
  { title: "Certificate name", issuer: "Issuer", date: "Month Year", sample: true },
];

export const SAMPLE_PHOTOS = [
  "Photo title", "Photo title", "Photo title", "Photo title", "Photo title", "Photo title",
];

export const BIO = [
  "I'm Mohammed Asaduzzaman Asad, a game developer and software engineer from Chattogram, Bangladesh. I hold a BEng in Software Engineering from Xiamen University Malaysia.",
  "At work I build Unity games for Android, iOS, PC and WebGL, with multiplayer, live backends, ads and in-app purchases. I also build websites in React and Shopify.",
  "Away from the screen I run marathons, take photographs and play cricket, football and other sports. This site keeps all of it in one place.",
];

export const SKILL_GROUPS = [
  { title: "Languages", items: ["C#", "C++", "Java", "JavaScript", "Python"] },
  { title: "Game & backend", items: ["Unity", "Photon Fusion / PUN", "PlayFab", "Firebase", "AR / VR"] },
  { title: "Web", items: ["React", "Shopify Liquid", "HTML & CSS"] },
  { title: "Tools", items: ["Git & GitHub", "VS Code", "UnityHub", "Android Studio"] },
];

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-asaduzzaman-asad-ab25a11b3" },
  { label: "GitHub", href: "https://github.com/maza21asad" },
];
