// setup-db.js
const { Sequelize } = require('sequelize');
require('dotenv').config();

const databaseUrl = process.env.DATABASE_URL;
let sequelize;

if (databaseUrl) {
  sequelize = new Sequelize(databaseUrl, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: {
        rejectUnauthorized: false
      }
    }
  });
} else {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
  });
}

// Define Question model
const Question = sequelize.define('Question', {
  level: {
    type: Sequelize.STRING(10),
    primaryKey: true
  },
  data: {
    type: Sequelize.JSON,
    allowNull: false
  }
});

const defaultQuestions = {
  "level1": [
    {
      "image": "/uploads/f.png",
      "options": [ "Firestore", "Supabase","Firebase", "AWS Amplify", "Appwrite"],
      "answer": "Firebase"
    },
    {
      "image": "/uploads/r.png",
      "options": [ "Vue.js","React", "Angular", "Svelte", "Next.js"],
      "answer": "React"
    },
    {
      "image": "/uploads/p.png",
      "options": [ "MySQL", "MariaDB", "OracleDB", "SQLite","PostgreSQL"],
      "answer": "PostgreSQL"
    },
    {
      "image": "/uploads/m.png",
      "options": [ "CouchDB", "DynamoDB","MongoDB", "Neo4j", "Redis"],
      "answer": "MongoDB"
    },
    {
      "image": "/uploads/c.png",
      "options": ["Sass", "Tailwind", "Bootstrap","CSS",  "HTML"],
      "answer": "CSS"
    }
  ],
 "level2": [
  {
    "type": "tower"
  }
],
 "level3": [
  {
    "categories": ["Frontend", "Backend", "Database"],
    "items": ["React", "Node.js", "HTML", "Express", "Angular", "Django", "CSS", "MongoDB", "PostgreSQL", "Firebase"],
    "answer": {
      "Frontend": ["React", "HTML", "Angular", "CSS"],
      "Backend": ["Node.js", "Express", "Django"],
      "Database": ["MongoDB", "PostgreSQL", "Firebase"]
    }
  }
]
,
  "level4": [
    {
      "layers": [
        "Application",
        "Presentation",
        "Session",
        "Transport",
        "Network",
        "Data Link",
        "Physical"
      ],
      "answer": [
        "Physical",
        "Data Link",
        "Network",
        "Transport",
        "Session",
        "Presentation",
        "Application"
      ]
    }
  ],
  "level5": [
    {
      "question": "Drag and rearrange the following jumbled Python program lines into the correct sequence (from first to last).",
      "jumbledLines": [
        "def factorial(n):",
        "if n == 0:",
        "return 1",
        "else:",
        "return n * factorial(n-1)",
        "print(factorial(5))"
      ],
      "answer": [
        "def factorial(n):",
        "if n == 0:",
        "return 1",
        "else:",
        "return n * factorial(n-1)",
        "print(factorial(5))"
      ]
    }
  ]
};

async function resetQuestions() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: false });

    for (const [level, data] of Object.entries(defaultQuestions)) {
      await Question.upsert({
        level: level,
        data: data
      });
    }
    console.log('Questions reset to default successfully');
    process.exit(0);
  } catch (err) {
    console.error('Error resetting questions:', err);
    process.exit(1);
  }
}

resetQuestions();
