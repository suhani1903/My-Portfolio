import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot,FaHtml5, FaCss3Alt,FaJs } from 'react-icons/fa';
import { 
  SiMongodb,
  SiExpress 
} from "react-icons/si";


import profileImg from '../assets/profile.avif';
import projectImg1 from '../assets/project1.avif';
import projectImg2 from '../assets/project2.avif';
import projectImg3 from '../assets/project3.avif';
import projectImg4 from '../assets/project4.avif';
//import projectImg5 from '../assets/project5.avif';
//import projectImg6 from '../assets/project6.avif';


export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['React', 'Vue.js', 'Angular', 'TypeScript']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express', 'Django', 'Laravel']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase']
  },
  {
    title: 'Mobile Development',
    icon: FaMobileAlt,
    description: 'Building cross-platform mobile applications with modern tools.',
    tags: ['React Native', 'Flutter', 'Ionic', 'Swift']
  },
  {
    title: 'Cloud & DevOps',
    icon: FaCloud,
    description: 'Deploying and managing applications in cloud environments.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
  },
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'Webpack', 'Figma', 'Jest']
  }
];



export const projects = [
  {
    title: "Sundown Studio Clone ",
    description: "A clean and minimal Sundown Studio clone website made using HTML, CSS, and JavaScript with simple animations.",
    image: projectImg1,
    tech: ["HTML", "CSS", "JavaScript"],
    icons: ["fa-html5", "fa-css3", "fa-js"],
    demo: "https://sundown-studio-clone-beige.vercel.app/",
    code: "https://github.com/suhani1903/Sundown_Studio_Clone",
  },
  {
    title: "Book Store Website",
    description: "A full-stack Book Store website built using the MERN stack, allowing users to browse, add, and manage books easily.",
    image: projectImg2,
    tech: ["React", "NodeJs","MongoDB","Tailwind CSS"],
    icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    demo: "https://glittery-belekoy-01e8cc.netlify.app/",
    code: "https://github.com/suhani1903/Book-Store-Website",
  },
  {
    title: "Doctors Appointment Booking System",
    description: "A simple and efficient system for booking doctor appointments, providing users with an easy way to select doctors, choose time slots, and confirm visits.",
    image: projectImg3,
    tech: ["MernStack", "TailwindCss", "JavaScript"],
    icons: [FaReact, FaDatabase],
    demo: "#",
    code: "https://github.com/suhani1903/Doctors-Appointment-Booking-System",
  },
  {
    title: "True Tales",
    description: "A clean and interactive True Tales website built using the MERN stack, allowing users to post and explore real-life stories.",
    image: projectImg4,
    tech: ["HTML", "Tailwind CSS", "JavaScript", "ReactJs"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  }
];


export const workData = [
  {
    role: "Frontend Developer Intern",
    company: "Primine Software PVT LTD Nagpur",
    duration: "Dec 2024 - March 2025",
    description:
      "Worked as a Frontend Developer Intern, developing clean and interactive UI components using modern web technologies.",
    color: "purple"
  },
  {
    role: "Fronted Intern",
    company: "Salesqueen Software Solution PVT LTD",
    duration: "June 2025 - Sep 2025",
    description:
      "Worked as a Frontend Intern focusing on creating responsive and clean UI designs with HTML and CSS.",
    color: "pink"
  }
];
