// Pool of premium "AI-generated" builder titles.
// A no-repeat-until-exhausted shuffle bag keeps things fresh across generations.

export const BUILDER_TITLES = [
  'Neural Architect ⚡',
  'Prompt Wizard 🪄',
  'Code Samurai 🥷',
  'Bug Hunter 🐞',
  'Pixel Hacker 🎨',
  'Cloud Ninja ☁️',
  'Tensor Master 🧠',
  'Full Stack Hero 🦸',
  'Algorithm Alchemist ⚗️',
  'System Whisperer 🛰️',
  'Vision Builder 👁️',
  'Kernel Sorcerer 🔮',
  'Latency Slayer ⚔️',
  'Data Shaman 📡',
  'Chaos Engineer 🌪️',
  'Byte Bender 🌀',
  'Pipeline Poet 📜',
  'Quantum Tinkerer ⚛️',
  'Terminal Gladiator 🖥️',
  'Refactor Renegade 🔧',
  'Midnight Shipper 🚀',
  'Edge Case Explorer 🧭',
  'GPU Whisperer 🔥',
  'API Alchemist 🧪',
  'Sandbox Sovereign 🏝️',
  'Merge Conflict Monk 🧘',
  'Stack Overflow Sage 📚',
  'Rogue Compiler 🛠️',
  'Deploy Daredevil 🪂',
  'Signal Hunter 📶',
]

const MOTIVATIONAL_QUOTES = [
  'Ship it before you overthink it.',
  'Great builders debug the world, not just the code.',
  'The beach can wait — the build cannot.',
  'Every hackathon starts with a bad idea and worse coffee.',
  'Talk is cheap. Show me the deploy.',
  'Goa in the evenings, git commits at night.',
  'Your MVP doesn\u2019t need to be perfect, just alive.',
  'Turn the chaos into a changelog.',
  'Real builders ship with the sunset in the background.',
  'The best code is written one hour before demo day.',
]

let bag = []

function refillBag() {
  bag = [...BUILDER_TITLES]
  // Fisher-Yates shuffle
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[bag[i], bag[j]] = [bag[j], bag[i]]
  }
}

/**
 * Returns a random builder title, guaranteed not to repeat
 * until every title in the pool has been used once.
 */
export function getRandomTitle() {
  if (bag.length === 0) refillBag()
  return bag.pop()
}

export function getRandomQuote() {
  return MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]
}

export const STACK_SUGGESTIONS = [
  'AI Engineer',
  'Full Stack',
  'ML Engineer',
  'Cyber Security',
  'Web Developer',
  'Blockchain',
  'DevOps',
  'Mobile Developer',
  'Data Scientist',
  'Product Designer',
]
