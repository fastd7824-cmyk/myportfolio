export const projects = [
  {
    id: 1,
    title: 'Ethiopian Top 10',
    description:
      'A music chart web application that tracks and displays the top 10 Ethiopian songs updated weekly, with streaming links, artist profiles, and chart history.',
    problem:
      'No dedicated platform existed to track and celebrate the most popular Ethiopian music each week.',
    solution:
      'Built a full-stack web app with a React frontend and a Node.js/Express REST API backed by PostgreSQL through Prisma ORM.',
    image: '/images/ethiopian top 10.png',
    tags: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma'],
    liveUrl: 'https://youtube-api-practice.vercel.app/',
    githubUrl: 'https://github.com/fastd7824-cmyk/youtube-api-practice',
    featured: true,
  },
  {
    id: 2,
    title: 'IoT Smart Environmental Monitor',
    description:
      'A real-time environmental monitoring system using an ESP32 simulation that publishes sensor data via MQTT and displays live readings on a React dashboard.',
    problem:
      'Remote environments need low-cost, real-time monitoring without expensive proprietary hardware.',
    solution:
      'Simulated an ESP32 microcontroller publishing temperature, humidity, and air-quality data over MQTT to a Node.js broker, visualised in a React dashboard.',
    image: '/images/project2.svg',
    tags: ['ESP32', 'MQTT', 'React', 'Node.js', 'IoT'],
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
  {
    id: 3,
    title: 'Bank Marketing Prediction',
    description:
      'A machine learning model that predicts whether a bank customer will subscribe to a term deposit, trained on the UCI Bank Marketing dataset with a Streamlit demo app.',
    problem:
      'Banks spend heavily on marketing campaigns without knowing which customers are likely to subscribe.',
    solution:
      'Applied classification algorithms (Logistic Regression, Random Forest, XGBoost) with feature engineering and deployed a Streamlit app for interactive predictions.',
    image: '/images/project3.svg',
    tags: ['Python', 'Machine Learning', 'Scikit-learn', 'Streamlit', 'Pandas'],
    liveUrl: '',
    githubUrl: '',
    featured: false,
  },
  {
    id: 4,
    title: 'Requirement Smell Classifier',
    description:
      'An NLP-powered tool that automatically detects quality issues (smells) in software requirement documents, helping teams catch ambiguity and inconsistency early.',
    problem:
      'Poorly written requirements lead to costly rework; manual review is slow and error-prone.',
    solution:
      'Trained a text classification model using NLP techniques on a labelled dataset of requirement smells, served through a Streamlit interface.',
    image: '/images/project4.svg',
    tags: ['Python', 'NLP', 'Machine Learning', 'Streamlit', 'NLTK'],
    liveUrl: '',
    githubUrl: '',
    featured: false,
  },
]
