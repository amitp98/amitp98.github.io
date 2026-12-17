const header = {
  // all the properties are optional - can be left empty or deleted
  homepage: 'https://amitp98.github.io/',
  title: 'amitp98.github.io',
}

const about = {
  // all the properties are optional - can be left empty or deleted
  name: 'Amit',
  // role: 'Full Stack Developer',
  description:
    'Experienced Software Developer with strong problem-solving skills and the ability to adapt quickly to new technologies.',
  // resume: 'https://amitp98.github.io/',
  social: {
    // linkedin: 'https://linkedin.com/',
    github: 'https://github.com/amitp98',
  },
}

const projects = [
  // projects can be added an removed
  // if there are no projects, Projects section won't show up
  {
    name: '(Ministry of Statistics, GoI) Digitalization of CPI',
    description:
      'Digitalization of Consumer Price Index (CPI) data collection and administration for rural and urban sectors through cross-platform mobile applications.',
    stack: ['Ionic framework', 'TypeScript'],
    // sourceCode: 'https://github.com',
    // livePreview: 'https://github.com',
  },
  {
    name: 'ML-based user authentication',
    description:
      'Multimodal Biometrics for user authentication using mouse dynamics, keystroke and face modalities through feature classification of modalities.',
    stack: ['Python', 'Machine Learning'],
    // sourceCode: 'https://github.com',
    // livePreview: 'https://github.com',
  },
  {
    name: 'Sentiment analysis',
    description:
      'Sentiment analysis on IMDb movie reviews to classify them as positive or negative. Applied standard NLP steps and language understanding algorithms to predict user sentiments.',
    stack: ['Python', 'NLP/ML'],
    // sourceCode: 'https://github.com',
    // livePreview: 'https://github.com',
  },
  {
    name: 'Voting system using Blockchain',
    description:
      'Voting portal based on Blockchain network created using Hyperledger Fabric.',
    stack: ['Hyperledger Fabric', 'TypeScript'],
    sourceCode: 'https://github.com/amitp98/E-Voting-portal-using-Hyperledger-Fabric-Blockchain',
    // livePreview: 'https://github.com',
  },
  {
    name: 'PC-Control Android app',
    description:
      'Android app to control a few actions on PC. Implemented using Socket Programming in Java.',
    stack: ['Android', 'Java'],
    sourceCode: 'https://github.com/amitp98/PC-Control-Android-App',
    // livePreview: 'https://github.com',
  },
  {
    name: 'Ionic To-do list App',
    description:
      'To-do List cross-platform app developed with Ionic framework. SQLite is used for local storage in the app.',
    stack: ['Ionic framework', 'TypeScript'],
    sourceCode: 'https://github.com/amitp98/Ionic-To-do-List-App',
    // livePreview: 'https://github.com',
  },
]

const skills = [
  {
    name: 'Programming Languages',
    items: [
      ['Python', 'Py', 'python'],
      ['JavaScript', 'JS', 'javascript'],
      ['TypeScript', 'TS', 'typescript'],
      ['C/C++', 'C++', 'cplusplus'],
    ],
  },
  {
    name: 'Frameworks and Libraries',
    items: [
      ['React', '⚛', 'react'],
      ['Node.js', 'JS', 'nodejs'],
      ['Rasa NLU', '💬', 'rasa'],
      ['Pandas', '▤', 'pandas'],
      ['NumPy', '∑', 'numpy'],
      ['Flask', '⚗', 'flask'],
      ['Express.js', 'EX', 'express'],
      ['Flutter', 'FL', 'flutter'],
      ['Ionic', '◉', 'ionic'],
    ],
  },
  {
    name: 'Others',
    items: [
      ['HTML', '</>', 'html5'],
      ['CSS', '#', 'css3'],
      ['AI/ML', '✦'],
      ['NLP/Chatbot', '💬'],
      ['SQL', '▤'],
      ['SQLite', '▤', 'sqlite'],
      ['MongoDB', '◈', 'mongodb'],
      ['InfluxDB', '▤', 'influxdb'],
      ['Elasticsearch', '⌕', 'elasticsearch'],
      ['Kibana', '▥', 'kibana'],
      ['Grafana', '◒', 'grafana'],
      ['Power Platform', '▦'],
      ['Android', '▣', 'android'],
      ['REST APIs', '⇄'],
      ['Claude Code', '✳', 'claude'],
      ['Copilot', '✧', 'githubcopilot'],
      ['Git', '⑂', 'git'],
      ['Linux', '🐧', 'linux'],
      ['DSA', '⋮'],
    ],
  },
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  // email: '@gmail.com',
}

export { header, about, projects, skills, contact }
