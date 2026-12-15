export type ProjectCategory = 'Developer' | 'Data' | 'Game'

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  title: string
  description: string
  tech: string[]
  image: string
  category: ProjectCategory
  links?: ProjectLink[]
  span?: number
  ai?: boolean
  // older or smaller work: folded into the lab's Archive
  archived?: boolean
}

export const projects: Project[] = [
  {
    title: 'Sermon Radio: Automated Sermon Summarizer',
    ai: true,
    description:
      'Every week an AWS Lambda workflow fetches the newest CCF sermon, summarizes the audio with Gemini and emails the recap, with DynamoDB making sure nothing is processed twice. At home, the PC turns each sermon into a private podcast episode: Whisper transcribes it on the GPU, Claude writes a fuller summary and Kokoro reads it aloud.',
    tech: ['AWS Lambda', 'EventBridge', 'DynamoDB', 'SES', 'Python', 'Gemini AI'],
    image: '/images/projects/automated-sermon-summarizer.png',
    category: 'Developer',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/AWS-automated-sermon-summarizer'
      }
    ],
    span: 1
  },
  {
    title: 'Sprout: Parenting App',
    ai: true,
    description:
      'Weekly development plans for my child, written by AI from the short notes we log each day. An LLM turns the messy daily notes into structured data, the AI work runs on AWS Lambda separately from the Next.js app, and profiles, logs and plans share one DynamoDB table.',
    tech: [
      'Next.js',
      'AWS Lambda',
      'DynamoDB',
      'S3',
      'OpenRouter API',
      'Gemini AI Models'
    ],
    image: '/images/projects/sprout-parenting-app.png',
    category: 'Developer',
    links: [
      {
        label: 'Live Demo',
        href: 'https://main.d4h79py8dy0s1.amplifyapp.com/'
      },
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/sprout-parenting-app'
      }
    ],
    span: 2
  },
  {
    title: 'Little Bloom Photography Website',
    description:
      'Designed and built a full photography business website with responsive layouts, SEO focus, and a custom contact flow.',
    tech: ['React', 'Tailwind CSS', 'Vercel', 'Resend', 'Ionos'],
    image: '/images/projects/little-bloom-photography.png',
    category: 'Developer',
    links: [
      {
        label: 'Live Site',
        href: 'https://www.littlebloomphotography.com/'
      },
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/little-bloom-website'}
    ],
    span: 2
  },
  {
    title: 'Camp Moses Website',
    description:
      'Redesigned a previously outdated nonprofit website with a modern, SEO-optimized stack that is more versatile and easier to extend in the future.',
    tech: ['NextJS', 'Tailwind', 'Vercel'],
    image: '/images/projects/camp-moses.webp',
    category: 'Developer',
    links: [
      {
        label: 'Live Site',
        href: 'https://www.campmoses.org/'
      },
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/camp-moses-website'}
    ]
  },
  {
    title: 'Inflation Effect on Common Goods',
    archived: true,
    description:
      'End-to-end data pipeline and React app that visualizes how everyday prices have shifted over time.',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Cloudflare'],
    image: '/images/projects/inflation-effect-app.png',
    category: 'Developer',
    links: [
      {
        label: 'Live Demo',
        href: 'https://victafrancis.github.io/inflation-effect/'
      },
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/inflation-effect'}
    ]
  },
  {
    title: 'GIFT Canada Website',
    archived: true,
    description:
      'Volunteer-built charity website, refreshed in 2026, plus the move of their email newsletter from MailerLite to Sender with full domain authentication.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/projects/gift-canada.png',
    category: 'Developer',
    links: [
      {
        label: 'Live Site',
        href: 'https://giftcanada.org/'
      }
    ],
    span: 2
  },
  {
    title: 'Job Hunter AI Assistant',
    ai: true,
    description:
      'Streamlit app that parses job posts with OpenAI, matches skills, and tracks applications with a PostgreSQL backend.',
    tech: ['Python', 'Streamlit', 'OpenAI', 'PostgreSQL'],
    image: '/images/projects/job-hunter-ai.png',
    category: 'Developer',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/jobhunter_ai'
      }
    ]
  },
  {
    title: 'Inventory Management System (TPC)',
    archived: true,
    description:
      'Inventory platform for a plant accessory business with web + mobile access, APIs, and AWS deployment.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'AWS'],
    image: '/images/projects/tpc-inventory.png',
    category: 'Developer',
    links: [
      {
        label: 'Web Snapshots',
        href: 'https://victafrancis.github.io/projects-image-gallery/tpc-web.html'
      },
      {
        label: 'Mobile Snapshots',
        href: 'https://victafrancis.github.io/projects-image-gallery/tpc-mobile.html'
      }
    ]
  },
  {
    title: 'Future Dining',
    archived: true,
    description:
      'Digital menu experience optimized for mobile browsers with favorites and server requests.',
    tech: ['React', 'JavaScript', 'AWS'],
    image: '/images/projects/future-dining.png',
    category: 'Developer',
    links: [
      {
        label: 'Snapshots',
        href: 'https://victafrancis.github.io/projects-image-gallery/futuredining.html'
      }
    ]
  },
  {
    title: 'Coronavirus Digital Agent',
    ai: true,
    description:
      'A neural network I trained in 2020 to answer COVID-19 questions, my first machine learning project.',
    tech: ['Python', 'Keras', 'Flask', 'Pandas', 'NumPy'],
    image: '/images/projects/coronavirus-agent.png',
    category: 'Developer',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/Coronavirus-Virtual-Agent-ML'
      },
      {
        label: 'Snapshots',
        href: 'https://victafrancis.github.io/projects-image-gallery/coronavirusagent.html'
      },
      {
        label: 'Live Demo',
        href: 'https://ask-covid-agent.herokuapp.com/'
      }
    ]
  },
  {
    title: 'Inflation Effects Power BI Report',
    archived: true,
    description:
      'Interactive Power BI dashboards comparing inflation to Bank of Canada targets and alternate pricing views.',
    tech: ['Power BI', 'Excel'],
    image: '/images/projects/inflation-effects-dashboard.png',
    category: 'Data',
    links: [
      {
        label: 'Download PBIX',
        href: '/files/inflation-effects.pbix'
      }
    ]
  },
  {
    title: 'NBA Player Comparison',
    archived: true,
    description:
      'Tableau dashboard comparing 2019-2020 NBA player stats with supporting Excel data preparation.',
    tech: ['Tableau', 'Excel'],
    image: '/images/projects/nba-player-comparison.png',
    category: 'Data',
    links: [
      {
        label: 'Tableau Demo',
        href: 'https://public.tableau.com/profile/francis.victa#!/vizhome/NBAPlayerComparison2019-2020/NBAPlayerComparison2019-2020'
      }
    ]
  },
  {
    title: 'College Application Regression + Classification',
    archived: true,
    ai: true,
    description:
      'Explored multiple ML models with Python, Scikit-learn, and visualization to predict outcomes.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    image: '/images/projects/college-apps-regression.png',
    category: 'Data',
    links: [
      {
        label: 'Snapshots',
        href: 'https://victafrancis.github.io/projects-image-gallery/collegeanalysis.html'
      }
    ]
  },
  {
    title: 'Client Report Dashboard',
    archived: true,
    description: 'Custom Excel reporting dashboard with streamlined monthly data updates for client reporting.',
    tech: ['Excel'],
    image: '/images/projects/client-report-dashboard.jpg',
    category: 'Data',
    links: [
      {
        label: 'Snapshots',
        href: ''
      }
    ]
  },
  {
    title: 'Golden Saucer: High-Low Casino Game',
    description:
      'Stranded on a casino island with 500 credits: guess higher or lower, count the cards, keep you and your friend fed, and win 100,000 to get home. Redesigned in 2026 with pixel art drawn on my own GPU.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    image: '/images/projects/high-low-casino.png',
    category: 'Game',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/high-low-strategy-game'
      },
      {
        label: 'Play Game',
        href: 'https://victafrancis.github.io/high-low-strategy-game/'
      }
    ]
  },
  {
    title: 'Brain Byte',
    description:
      'A pixel-art memory game: memorise the number, type it back, and it grows by one digit. Classic and Untimed modes, a Hall of Fame, and sprites drawn on my own GPU. My first game, from 2018 (as Remember My Number), redesigned in 2026.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    image: '/images/projects/brain-byte.png',
    category: 'Game',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/victafrancis/brain-byte'
      },
      {
        label: 'Play Game',
        href: 'https://victafrancis.github.io/brain-byte/'
      }
    ]
  }
]
