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
    "question": "Drag and rearrange the following jumbled C program lines into the correct sequence (from first to last).",
    "jumbledLines": [
      "int main() {",
      "int arr[5], i, evenSum = 0;",
      "printf(\"Enter 5 numbers:\\n\");",
      "for(i = 0; i < 5; i++) {",
      "scanf(\"%d\", &arr[i]);",
      "if(arr[i] % 2 == 0) {",
      "evenSum += arr[i];",
      "} else {",
      "printf(\"Odd number skipped: %d\\n\", arr[i]);",
      "}",
      "}",
      "printf(\"Sum of even numbers: %d\\n\", evenSum);",
      "return 0;",
      "}"
    ],
    "answer": [
      "int main() {",
      "int arr[5], i, evenSum = 0;",
      "printf(\"Enter 5 numbers:\\n\");",
      "for(i = 0; i < 5; i++) {",
      "scanf(\"%d\", &arr[i]);",
      "if(arr[i] % 2 == 0) {",
      "evenSum += arr[i];",
      "} else {",
      "printf(\"Odd number skipped: %d\\n\", arr[i]);",
      "}",
      "}",
      "printf(\"Sum of even numbers: %d\\n\", evenSum);",
      "return 0;",
      "}"
    ]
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
    { "puzzle": "/uploads/puzzle1.png", "grid": 3 }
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
