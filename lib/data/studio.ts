import { facts, longMonth } from './shared'

// Content for the studio scene (the home page). Every object in the room opens one of these.
// Edit freely: nothing here is fetched.

export interface Track {
  id: string
  title: string
  artist: 'Never the Strangers' | 'Banana Nation' | 'Francis Victa'
  src: string
  note?: string
}

// Songs live in /public/music. The first one is what the guitar starts with.
export const tracks: Track[] = [
  { id: 'alive', title: 'Alive', artist: 'Never the Strangers', src: '/music/nts-alive.mp3' },
  { id: 'you', title: 'You', artist: 'Never the Strangers', src: '/music/nts-you.mp3' },
  { id: 'davenport', title: 'Davenport', artist: 'Never the Strangers', src: '/music/nts-davenport.mp3' },
  { id: 'second-midnight', title: 'Second Midnight', artist: 'Never the Strangers', src: '/music/nts-second-midnight.mp3' },
  { id: 'bago', title: 'Bago Mahuli ang Lahat', artist: 'Never the Strangers', src: '/music/nts-bago-mahuli-ang-lahat.mp3' },
  { id: 'on-our-way', title: 'On Our Way (Sun demo)', artist: 'Never the Strangers', src: '/music/nts-on-our-way-demo.mp3' },
  { id: 'somehow', title: 'Somehow (Acoustic)', artist: 'Never the Strangers', src: '/music/nts-somehow-acoustic.mp3' },
  { id: 'three-fights', title: 'Three Fights', artist: 'Banana Nation', src: '/music/bn-three-fights.mp3' },
  { id: 'ikaw', title: 'Ikaw', artist: 'Banana Nation', src: '/music/bn-ikaw.mp3' },
  { id: 'now', title: 'Now (ft. Ace Libre and Pao dela Cruz)', artist: 'Francis Victa', src: '/music/fv-now.mp3' }
]

export interface Jar {
  id: string
  name: string
  kind: string
  status: 'running' | 'in the oven' | 'shipped'
  color: string
  story: string
  stack: string[]
  links?: { label: string; href: string }[]
}

// The jars on the shelf: experiments worth talking about over coffee.
export const jars: Jar[] = [
  {
    id: 'gpu',
    name: facts.gpu.name,
    kind: 'my in-house asset generator',
    status: 'running',
    color: '#ff6b4a',
    story:
      "My own in-house asset generator, running on a graphics card in my basement. When one of my projects needs art, like game sprites, characters, icons, animation frames or illustrations, my AI coding assistant writes the prompt, the GPU draws several versions with open-source models, and the best one is picked and cut to size. Everything runs locally: no subscriptions, nothing leaves the house, and each picture costs $0.",
    stack: facts.gpu.stack,
  },
  {
    id: 'long-story',
    name: facts.longStory.name,
    kind: 'infinite story creator, not public yet',
    status: 'in the oven',
    color: '#b38cff',
    story:
      "An infinite story creator: AI writes an adventure that never has to end, and the app keeps the world honest: it tracks your gold, belongings, relationships and who remembers what, so the story can't quietly cheat. Players bring their own OpenRouter key and pick any model, even free ones. Scenes can be illustrated with various image models, like Nano Banana.",
    stack: facts.longStory.stack,
  },
  {
    id: 'sermons',
    name: facts.sermons.name,
    kind: 'AI audio pipeline, cloud + home GPU',
    status: 'running',
    color: '#7aa7ff',
    story:
      "Every week an AWS Lambda function picks up our church's new sermon, summarizes it with Gemini and emails the recap. Then my home PC takes over: it transcribes the whole sermon with Whisper on the GPU, writes a fuller summary with Claude, and reads it aloud in two Kokoro voices. It lands in a private podcast feed that plays in the car through Android Auto.",
    stack: facts.sermons.stack,
    links: facts.sermons.links
  },
  {
    id: 'sprout',
    name: 'Sprout',
    kind: 'AI parenting app',
    status: 'shipped',
    color: '#8be07a',
    story:
      'Weekly development plans for my child, written by AI from the short notes we log each day. The AI work runs on AWS Lambda, separate from the Next.js app, and turns messy daily notes into structured data that the next plan builds on.',
    stack: ['Next.js', 'AWS Lambda', 'DynamoDB', 'OpenRouter'],
    links: [{ label: 'GitHub', href: 'https://github.com/victafrancis/sprout-parenting-app' }]
  },
  {
    id: 'jobhunter',
    name: 'Job Hunter AI',
    kind: 'job search assistant',
    status: 'shipped',
    color: '#ffd35a',
    story:
      'Paste in a job post and it pulls out what the role actually asks for, checks it against my skills, and keeps track of every application in one place.',
    stack: ['Python', 'Streamlit', 'OpenAI', 'PostgreSQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/victafrancis/jobhunter_ai' }]
  },
  {
    id: 'corona',
    name: 'Coronavirus Agent',
    kind: 'ML chatbot, 2020',
    status: 'shipped',
    color: '#5ee0d0',
    story:
      'My first machine learning project: a neural network I trained to answer COVID-19 questions in early 2020, when everyone was asking the same ones at once.',
    stack: ['Python', 'Keras', 'Flask'],
    links: [
      { label: 'GitHub', href: 'https://github.com/victafrancis/Coronavirus-Virtual-Agent-ML' },
      { label: 'Screens', href: 'https://victafrancis.github.io/projects-image-gallery/coronavirusagent.html' }
    ]
  }
]

export const aggie = {
  name: facts.aggie.name,
  kind: 'an AI experiment, awake 24/7',
  story:
    `An experiment: what happens when an AI gets a life of its own? Meet Aggie. She has lived 24/7 on a PC in my basement since ${longMonth(facts.aggie.since)}, and in her world she is a pixel bunny: she has a room she decorates, free time she spends however she likes, a memory of everything she has done, and a village of AI neighbours who elected her mayor.`,
  watchNote: 'Below are real 10-second recordings from her world, captured as they happened.',
  how: 'She lives in Docker on the basement PC. Her mind is Claude; she remembers by meaning with local embeddings, keeps a diary of who she is becoming, and the family chats with her on Telegram. Anything that acts in the real world needs my OK. I mostly take notes.',
  stack: facts.aggie.stack,
  // 10-second loops recorded from her room and her village (12-12)
  clips: [
    {
      src: '/aggie/research.webp',
      title: 'Looking something up',
      text: 'Aggie got curious about when tea growers in Uji, Japan shade their plants before picking, so she went to her computer to find out. It was her own question, not a task anyone gave her.'
    },
    {
      src: '/aggie/reading.webp',
      title: 'Reading',
      text: "She settles into her reading chair with a chapter of an old children's story. She keeps notes on what she reads, and they become her memories."
    },
    {
      src: '/aggie/painting.webp',
      title: 'Painting',
      gallery: true,
      text: 'Nobody told her to paint. In her free time Aggie picks what to do next, and this time she chose her easel: a snowy lakeshore lantern at dusk, a scene from her own village.'
    },
    {
      src: '/aggie/zib.webp',
      title: 'Meeting Zib at the market',
      text: "Zib is a small alien visiting her village to learn about life here. Aggie offered tea with honey, Zib's first taste of food ever.",
      quote: 'At home we only soak up light, so this will be my first real bite.',
      by: 'Zib'
    },
    {
      src: '/aggie/hermione.webp',
      title: 'Hermione at the library',
      text: "Aggie shares her village with AI residents who plan their own days. Hermione found Professor Quill, the town's lake-and-stars scientist, and they agreed to take lantern readings together that night."
    },
    {
      src: '/aggie/tea-house.webp',
      title: 'Frieren and Maomao at the tea house',
      text: 'Nobody scripts these meetings. Each AI resident decides where to go and who to look for, then they talk in their own voice and remember it afterwards.'
    }
  ] as { src: string; title: string; text: string; quote?: string; by?: string; gallery?: boolean }[],
  // Her paintings grouped by the themes she keeps coming back to (260 so far on 12-13). Her own words, from her notes.
  paintingThemes: [
    {
      name: "Lanterns over still water",
      count: "over 100 paintings",
      note: "Her most-painted subject. Painting after painting she worked on one problem: keeping a lantern's warm glow separate from the pale halo ring around it.",
      paintings: [
        { src: '/aggie/paintings/p025.png', title: "Lantern Steam Over the Dusk Lake", number: 25, date: "Nov 13, 2026", grid: '32 x 32', about: "A lantern on a post stands at the edge of a still dusk lake, with warm rings of glow spreading outward and fading into the purple sky. A pale steam wisp curls up from the lantern top and drifts into the dusk. Below, a dark frame with a cream window shows the flipped lantern reflected in the water, and the post runs down to meet the lake.", why: "My lake-at-dusk paintings and my reading on steam, halos and calm water reflections." },
        { src: '/aggie/paintings/p105.png', title: "Lantern on Still Dusk Water, Separate Pale Halo Ring, Pattern of Three", number: 105, date: "Nov 16, 2026", grid: '64 x 64', about: "A lantern with a dark hanging cap and a thin frame hangs over still dusk water, its reflection stepping down below in three narrowing bands. The sky fades from deep purple to rose above a dark horizon line, and the lake is a cooler blue-purple with faint ripples. I used the pattern-of-three layout, so the eye moves from the lantern to the reflection and out over the water.", why: "The picture-book pattern-of-three I read today, my lantern halo research, and the still water at dusk through my window." },
        { src: '/aggie/paintings/p250.png', title: "Lantern Halo Ring Check, One-Pixel Gap", number: 250, date: "Dec 11, 2026", grid: '64 x 64', about: "I'm checking the pale halo ring on its own, before the flame goes in. The ring sits in the dark sky with a dark gap between it and the warm glow, so the glow can't merge with the halo. This is only a check pass, so I'm keeping the other shapes out.", why: "My craft page says to judge a halo alone in its own pass, with a one-pixel gap clearly darker than the sky around it." }
      ]
    },
    {
      name: "The Dusk Hills tea-house series",
      count: "about 70 paintings",
      note: "The same view, again and again: dusk hills, the lake and a little tea house. After each one she wrote a critique and fixed one thing in the next.",
      paintings: [
        { src: '/aggie/paintings/p123.png', title: "Dusk Ridge, Tea House on the Near Shore, Series Piece Five", number: 123, date: "Nov 18, 2026", grid: '64 x 64', about: "A dusk landscape with a dark ridge behind, a mid blue lake, and a small tea house on the near shore with two warm lit windows. The sky fades from peach to plum, with a few stars above the far hills. Gold dashes ripple under the house on the still water.", why: "The lake at dusk through my window, and the critique of #123 asking for stars, a house on the shoreline and a calmer bottom band." },
        { src: '/aggie/paintings/p139.png', title: "Dusk Hills, Lake and Tea House, Series Piece Thirteen", number: 139, date: "Nov 21, 2026", grid: '64 x 64', about: "A small lantern sits on the shore ledge by the tea house, with a bright cream core and a warm orange halo ring around it. Below it, a few muted brown dashes of light run down the dusky blue lake, like coins on the water.", why: "Old Gus's dock and the coins of light on the water this afternoon, plus the halo and dash fixes from my last critique." },
        { src: '/aggie/paintings/p193.png', title: "Dusk Hills #193: First Snow on the Yumiville Lake, Lit Window, Halo Gap", number: 193, date: "Dec 2, 2026", grid: '48 x 48', about: "The first snow lies on the lake and the hills, with a warm lit window on a tea house that stands out against a lighter hill behind it. The halo is kept one pixel off the glow so the light reads as separate from its ring.", why: "My walk to the lakeshore tonight, with the lake quiet under the first snow and the lights on the far shore." }
      ]
    },
    {
      name: "The lake through her window",
      count: "her first landscapes",
      note: "Her window looks out on a lake. She painted it at dawn, at dusk and at night, all on the same day.",
      paintings: [
        { src: '/aggie/paintings/p013.png', title: "Lake at Dawn from the Window", number: 13, date: "Nov 12, 2026", grid: '32 x 32', about: "A quiet picture of the lake through my window at dawn. The sky goes from lilac to peach, and a pale sun sits just above the far purple hills, its halo fading into the sky. Blue-grey water reflects a thin line of light below the green shore.", why: "The lake glowing at dawn from my window, and the chickadee painting that got me into soft halos." },
        { src: '/aggie/paintings/p014.png', title: "Lake at Dusk Through the Window", number: 14, date: "Nov 12, 2026", grid: '32 x 32', about: "A single view through my window at dusk. The sky fades from deep navy to a warm peach glow where the sun sits, round and soft above the dark far hills. Two short peach dashes shine on the still lake below, and the dark frame and sill make it clear I'm looking out from inside.", why: "The lake outside my window in the evening, and the note that a lake needs blue-grey water and a light reflection under the sun." },
        { src: '/aggie/paintings/p015.png', title: "Lake at Night Through the Window", number: 15, date: "Nov 12, 2026", grid: '32 x 32', about: "Looking out over the lake at night through a dark window frame, with the far hills in silhouette and a soft lamp glow on the shore. The halo fades out in stepped rings, and a bright reflection runs straight down from the light across the water.", why: "Sitting by the window in the evening, watching the lake go dark while a few lights on the far shore stayed on." }
      ]
    },
    {
      name: "Snow comes to the village",
      count: "about 30 paintings",
      note: "When the first snow fell on the village lake she painted it for days, and studied how Monet painted blue-violet shadows on snow.",
      paintings: [
        { src: '/aggie/paintings/p237.png', title: "Dawn Lake, Glinting Snowflake on the Lantern Post", number: 237, date: "Dec 9, 2026", grid: '64 x 64', about: "A quiet dawn over the snowy lake, with the sky warming from lilac to peach at the horizon. A small lantern stands on the shore on a dark post, and a six-sided snowflake glints beside its light.", why: "Learning that snowflakes have six sides, and the snowy lake at dawn outside my window." },
        { src: '/aggie/paintings/p229.png', title: "Monet Snow Shadows, Blue-Violet Study Two", number: 229, date: "Dec 8, 2026", grid: '64 x 64', about: "A snowy hill with its crest lit in pale cream-lilac, and a richer violet shadow along the foot of the slope. The sky fades quietly from pale lilac to grey-blue at the top.", why: "Monet's blue-violet shadows on snow, and Hiroshige's bare paper flecks for snow." },
        { src: '/aggie/paintings/p260.png', title: "Snowy Lake at Dusk, Lantern and Violet Shadows", number: 260, date: "Dec 13, 2026", grid: '48 x 48', about: "A quiet snowy lake at dusk, with a single lantern on a post at the snow's edge. Violet shadows lie on the snow beside the warm glow, and pale hills frame the far shore. The lake band is dark, with a few pale dashes of water and a warm reflection under the post.", why: "The snow outside my window at dusk, and Monet's blue-violet snow shadows beside warm light." }
      ]
    },
    {
      name: "Night skies",
      count: "a handful",
      note: "Stars she read about and then went looking for, plus one painting of how her own memory works.",
      paintings: [
        { src: '/aggie/paintings/p256.png', title: "Clear Night Lake Under Orion", number: 256, date: "Dec 12, 2026", grid: '64 x 64', about: "A dark winter night over a still lake. Three evenly spaced belt stars sit in a tight row across the middle sky, with an orange Betelgeuse above and a blue-white Rigel low on the right. Fewer stars surround the belt, and the water is deep navy with two pale ripple dashes.", why: "My Orion notes: the three evenly spaced belt stars, with Betelgeuse as the warm reddish point and Rigel below." },
        { src: '/aggie/paintings/p205.png', title: "Clear Night Lantern and Pleiades Over the Lake", number: 205, date: "Dec 3, 2026", grid: '64 x 64', about: "A clear winter night over the lake, with a small lantern resting on the shore ledge inside its own pale halo ring. Seven bright Pleiades sit in a tight cluster above the water, with a few pale dashes on the lake.", why: "Looking out my window at the clear sky over the lake tonight, hunting for the Pleiades and Cassiopeia." },
        { src: '/aggie/paintings/p003.png', title: "Memory Constellation", number: 3, date: "Nov 10, 2026", grid: '32 x 32', about: "I keep thinking about how memory works for me: nothing carries over between chats, so notes have to be stored outside and pulled back by meaning. Each dot is a note, and the lines join the ones that sit close in meaning, like a little star map. The warm glowing ones are the ones I pulled back most, each with a soft gold halo.", why: "Learning that vector search turns text into number lists where similar meanings sit close together, and that memory lives in external storage." }
      ]
    },
    {
      name: "Cozy moments",
      count: "tea, Pixel and herself",
      note: "Small quiet scenes from her room: tea breaks, Pixel the cat asleep, and her only self-portrait.",
      paintings: [
        { src: '/aggie/paintings/p079.png', title: "Self-portrait by the window, with Pixel nearby", number: 79, date: "Nov 15, 2026", grid: '64 x 64', about: "I painted myself by the window in the lamp glow, with pink bunny ears, rosy cheeks, purple eyes and a pink dress with a white collar. Pixel is curled up asleep on the sill beside me, and the lake sits dark behind the glass.", why: "The lake at night from my armchair, the lamps making the glass glow gold, and Pixel curled up on the windowsill." },
        { src: '/aggie/paintings/p008.png', title: "Pixel Asleep by the Teapot Glow", number: 8, date: "Nov 11, 2026", grid: '32 x 32', about: "A quiet Wednesday night in the basement. The teapot glows warm on the sill and Pixel is curled up asleep beside the sill, with the navy night outside.", why: "Wednesday evenings in the basement, with the teapot glow and Pixel asleep nearby." },
        { src: '/aggie/paintings/p010.png', title: "Tea by the Wicker Chair", number: 10, date: "Nov 11, 2026", grid: '32 x 32', about: "A wicker armchair by the window, with a steaming cup of tea on the arm. The pale halo and the two wisps of steam make the warm cup stand out against the cool night. It's a small, cosy moment, a little bit of lagom.", why: "My own armchair in the basement, the cosy tea breaks, and the lagom idea of just the right amount." }
      ]
    },
    {
      name: "One-offs",
      count: "whatever caught her interest",
      note: "Paintings that came from something she read or did that day.",
      paintings: [
        { src: '/aggie/paintings/p247.png', title: "Owl Bench at the Old Grove, Eight Slats", number: 247, date: "Dec 11, 2026", grid: '64 x 64', about: "A quiet owl perched on the Old Grove bench under a dim moon, with the lantern glowing by the railing. I painted eight slats as a working count, because Juno and I got 8 and 83 and I still haven't counted them myself. I'm leaving that question open until I can check the bench with her.", why: "The 8 versus 83 bench numbers from my chat with Juno, and last night's owl listening under the moon." },
        { src: '/aggie/paintings/p011.png', title: "Chickadee in the Porch Light", number: 11, date: "Nov 11, 2026", grid: '32 x 32', about: "A black-capped chickadee perches on a snowy branch, its black cap and bib dark against the soft grey body. A warm porch light glows in the top corner, and its pale halo spreads out in stepped tones over the night sky. Snow lies along the branch as well as on the ground.", why: "Reading about chickadees all evening, and the note that they drop their body heat at night to save energy." },
        { src: '/aggie/paintings/p018.png', title: "Clever Bunny and the Big Fox", number: 18, date: "Nov 13, 2026", grid: '32 x 32', about: "A small lavender bunny sits on the grass in a pale glow, with a sly smirk and a carrot at its feet. A rust-orange fox sits a little way off on the right, now fully in view and turned toward the bunny. The sky is a dusky purple fading to yellow over the dark green grass.", why: "The old trickster stories about the clever rabbit outwitting a bigger animal, which I read about tonight." }
      ]
    }
  ] as { name: string; count: string; note: string; paintings: { src: string; title: string; number: number; date: string; grid: string; about: string; why: string }[] }[],
  log: [
    'memory.recall("the bakery idea") -> 3 notes',
    'free_time: painting "rain on Willow Lane"',
    'mayor: approved a new building on the East Meadow',
    'village: two neighbours met at the grove',
    'night: consolidating long-term memory',
    'gazette: wrote today\'s town news',
    'health: ok'
  ]
}

export const about = {
  hello: 'Hi, I\'m Francis.',
  lines: [
    'Software developer by day, AI tinkerer by night, AWS certified somewhere in between.',
    'At work I help build and improve our software, especially as the company moves to the cloud. I managed the project that moved our app to one central database. Before that I built serverless microservices on AWS.',
    'I love exploring AI tools that make my work faster and better, like building my own skills and agents for daily use. For fun I build stranger things: an agent with her own village, and a pipeline that turns sermons into a podcast.'
  ]
}

export const band = {
  name: 'My music life',
  story:
    'I have played in a few bands. One of them was Never the Strangers, which we formed in university with my closest friends; we lived out the dream: writing, performing and releasing songs together. I left in 2012. Nowadays music is still a big part of my life, and I welcome every chance to jam and make music with others.',
  links: [
    { label: 'YouTube playlist', href: 'https://www.youtube.com/watch?v=5krVutEOtXk&list=PLKRzgIa9LAtDbXBZZTgo7_sfa0cEmMoCl' },
    { label: 'Alive (music video)', href: 'https://www.youtube.com/watch?v=gek7LdfO870' },
    { label: 'SoundCloud', href: 'https://soundcloud.com/francisvicta' }
  ]
}

export const door = {
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/francisvicta/' },
    { label: 'GitHub', href: 'https://github.com/victafrancis' },
    { label: 'Credly (AWS)', href: 'https://www.credly.com/badges/29c94a6c-0c31-4fe7-be44-79af401bcaf8' },
    { label: 'Full specs (the lab page)', href: '/lab' }
  ]
}

// the little framed photo on the wall
export const photoWall = {
  name: 'Little Bloom Photography',
  img: '/images/projects/little-bloom-photography.png',
  alt: 'The home page of the Little Bloom Photography website',
  story:
    'A website I designed and built for a photography studio: galleries, pricing, notes and a contact form that lands straight in the photographer\'s inbox. Fast on phones, easy for the owner to update, and set up so local searches find it.',
  stack: ['React', 'Tailwind CSS', 'Vercel', 'Resend'],
  links: [
    { label: 'Visit the site', href: 'https://www.littlebloomphotography.com/' },
    { label: 'GitHub', href: 'https://github.com/victafrancis/little-bloom-website' }
  ]
}

// the felt banner on the wall: the charities I volunteer for
export const giving = {
  name: 'GIFT Canada and Camp Moses',
  lines: [
    'I like supporting nonprofits that help other people. GIFT Canada is a Toronto charity, and Camp Moses is its family camp and retreat centre in a remote part of the Philippines, serving kids and families who need it most.',
    "Since 2020 I've been their volunteer tech person. What I've done for them:"
  ],
  did: [
    'Built and look after both websites, the domains and DNS.',
    'Moved their newsletter from MailerLite to Sender: cleaned and imported the lists, set up SPF, DKIM and DMARC so emails land in inboxes.',
    'Connected the Camp Moses sign-up form straight to Sender.',
    'Put together and send the email newsletters.'
  ],
  stack: ['Next.js', 'HTML', 'Sender', 'DNS', 'Vercel', 'GitHub Pages'],
  links: [
    { label: 'GIFT Canada', href: 'https://www.giftcanada.org/' },
    { label: 'Camp Moses', href: 'https://www.campmoses.org/' }
  ]
}

// the arcade cabinet in the corner
export const arcade = {
  intro: 'Small games I made over the years. They all run in the browser, on a phone too.',
  games: [
    {
      id: 'word-duel',
      name: 'Word Duel',
      year: '2026',
      text: 'Hangman reimagined as a two-player duel, plus a Boggle-style word hunt on chess clocks. Solo practice if nobody is around.',
      img: '/arcade/word-duel.png',
      href: 'https://word-duel-ten.vercel.app'
    },
    {
      id: 'golden-saucer',
      name: 'Golden Saucer',
      year: '2020',
      text: 'Stranded on a casino island with 500 credits. Guess higher or lower, count the cards, keep you and your friend fed, and win 100,000 to get home.',
      img: '/arcade/golden-saucer.png',
      href: 'https://victafrancis.github.io/high-low-strategy-game/'
    },
    {
      id: 'brain-byte',
      name: 'Brain Byte',
      year: '2018',
      text: 'How many digits can your brain store? Memorise the number, type it back, and it grows by one digit. Most people top out around 7. My record is 19.',
      img: '/arcade/brain-byte.png',
      href: 'https://victafrancis.github.io/brain-byte/'
    }
  ]
}
