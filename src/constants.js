// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';

import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';

import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';


import bootstrapLogo from './assets/tech_logo/bootstrap.png';

import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';

import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';

import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';


// Experience Section Logo's
import cts_logo from './assets/company_logo/cts_logo.jpg';


// Education Section Logo's
import lpu_logo from './assets/education_logo/lpu_logos.jpg';

import JSGS_logo from './assets/education_logo/school_logo.jpg';

import DaffLogo from './assets/education_logo/daffodils_logo.jpg';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/COUSECRAFT.jpg';
import csprepLogo from './assets/work_logo/flight.jpg';
import movierecLogo from './assets/work_logo/sharemarket.jpg';
import taskremLogo from './assets/work_logo/weather.jpg';
import npmLogo from './assets/work_logo/social.jpg';
import cognizant_logo from './assets/work_logo/tic tac toe.jpg';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
     
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
     
      
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
     
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
     
    ],
  },
  {
    title: 'Languages',
    skills: [
  
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
     
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: cts_logo,
      role: "Programmer Analyst Trainee",
      company: "Cognizant Technology Solution",
      date: "March 2022 - August 2022",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        " Next Js",
      ],
    },
    
  ]
     
  
  export const education = [
    {
      id: 0,
      img: lpu_logo,
      school: "Lovely Professional University, Punjab",
      // date: "August 2018 - July 2022",
      grade: "8.01 CGPA",
      desc: "I have completed my Bachelor of Technology degree (BTech) in Computer Science from Lovely Professional University, Punjab. During my time at LPU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at Lovely Professional University has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Bachelor of Technology - BTech",
    },
    
    {
      id: 2,
      img: JSGS_logo ,
      school: "JSGS Public School , Uttar Pradesh",
      // date: "Apr 2017 - March 2018",
      grade: "67%",
      desc: "I completed my class 12 education from JSGS Public School, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "CBSE(XII) - PCM with Computer Science",
    },
    {
      id: 3,
      img: DaffLogo,
      school: "Daffodils Public School , Uttar Pradesh",
      // date: "Apr 2015 - March 2016",
      grade: "68%",
      desc: "I completed my class 10 education from Daffodils Public School, under the CBSE board, where I studied Science with Computer.",
      degree: "CBSE(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Course Craft - An Educational Platform",
      description:
        "Engineered a responsive education platform using React.js, Tailwind CSS, and Redux, building over 50+ reusable components to deliver seamless and pixel-perfect interfaces for students, instructors, and admins. Developed and optimized scalable backend services with Node.js and Express.js, implementing 35+RESTful APIs with JWT authentication for secure, high-performance data handling and seamless frontend integration.",
      image: githubdetLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/praveensingh1999/Course-Craft",
      webapp: "https://course-craft-frontend-in-react-js.vercel.app/",
    },
    {
      id: 1,
      title: "Flight Bookig Application",
      description:
        "Built a scalable Flight Booking System using microservices architecture, implementing flight search, booking workflows, and admin-side flight management (Create, Read, Update, Delete). Developed user authentication (Login/Signup) functionality and integrated Sequelize ORM for efficient storage and management of user information, booking details, and flight records.",
      image: csprepLogo,
      tags: [ "Node.js", "MongoDB", "Express", "JavaScript"],
      github: "https://github.com/praveensingh1999/flight_application",
      webapp: "https://github.com/praveensingh1999/flight_application",
    },
    {
      id: 2,
      title: "Share Market Features",
      description:
        "Built a share market features like search coins and sort based on market capitals and sort by percentage.",
      image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/praveensingh1999/ShareMarket-Features",
      webapp: "https://share-market-features.vercel.app/",
    },
    {
      id: 3,
      title: "Social Media App",
      description:
        "Social Media app where all news are show in form of cards where there is option to show title and hide title and showing data from api. ",
      image: npmLogo,
      tags: ["React JS", "Node.js", "NPM", "Validation"],
      github: "https://github.com/praveensingh1999/Social-Media-App",
      webapp: "https://social-media-app-gules-mu.vercel.app/",
    },
    {
      id: 4,
      title: "Weather Website",
      description:
        "weather website provides accurate, real-time weather updates for locations worldwide. Users can easily check current conditions, hourly and weekly forecasts, temperature, humidity, wind speed, and precipitation chances",
      image: taskremLogo,
      tags: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/praveensingh1999/Weather-App-using-Reactjs",
      webapp: "https://weather-app-using-reactjs-omega.vercel.app/",
    },
    {
      id: 5,
      title: "Tic Tac Toe",
      description:
        " Play the classic game of Tic Tac Toe with a modern twist! Challenge your friends or play against the computer in an engaging, interactive grid. Take turns placing Xs and Os, strategize to block your opponent, and aim to line up three in a row to win. Simple to learn but fun to master, this game is perfect for quick matches or long gaming sessions. Enjoy a smooth interface, responsive gameplay, and endless fun wherever you are!",
      image: cognizant_logo,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/praveensingh1999/Tic-Tac-Toe",
      webapp: "https://praveensingh1999.github.io/Tic-Tac-Toe/",
    },
   
   
  ];  