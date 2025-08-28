import { IoHome } from "react-icons/io5";
import { MdWorkHistory } from "react-icons/md";
import { MdContactPhone } from "react-icons/md";
import { LuContactRound } from "react-icons/lu";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import img1 from '../../assets/image/Portfolio.png'
import img2 from '../../assets/image/02.jpg'
import img3 from '../../assets/image/2.png'
import img4 from '../../assets/image/03.jpg'
// import img5 from '../../assets/image/04.jpg'
// import img6 from '../../assets/image/4.png'
import img7 from '../../assets/image/04.png'
import img8 from '../../assets/image/5.png'
// import img9 from '../../assets/image/7.png'
import backend from '../../assets/image/Backend.jpg'
import Design from '../../assets/image/Design.jpg'
import Frontend from '../../assets/image/frontend.jpg'
import Manage from '../../assets/image/ManageProject.jpg'
import img10 from '../../assets/image/5.png'
import img11 from '../../assets/image/7.png'
import img12 from '../../assets/image/11.png'
import img13 from '../../assets/image/13.png'
import img14 from '../../assets/image/17.png'
import img15 from '../../assets/image/20.png'
import img16 from '../../assets/image/21.png'
import img17 from '../../assets/image/22.png'
import img18 from '../../assets/image/24.png'
import img19 from '../../assets/image/31.png'
import img20 from '../../assets/image/32.png'
import img21 from '../../assets/image/33.png'
import img22 from '../../assets/image/44.png'
import img23 from '../../assets/image/55.png'
import img24 from '../../assets/image/77.png';
import { img, path, title } from "framer-motion/client";
export const links = [
    {
    id: 1,
    title: 'Home',
    icon: <IoHome className='nav__icon' />,
    path: '/',
  },

  {
    id: 2,
    title: 'About',
    icon: <LuContactRound className='nav__icon' />,
    path: '/about',
  },

  {
    id: 3,
    title: 'Portfolio',
    icon: <MdWorkHistory className='nav__icon' />,
    path: '/portfolio',
  },

  {
    id: 4,
    title: 'Contact',
    icon: <MdContactPhone className='nav__icon' />,
    path: '/contact',
  },
];

export const PurpleImages =[
  
  {
    img:img2,
  },
  {
    img:img3,
  },
  {
    img:img4,
  },
  
 
  
  {
    img:img10,
  },
    {
    img:img11,
  },
  {
    img:img12,
  },
  {
    img:img13,
  },
  {
    img:img14,
  },
  {
    img:img15,
  },
  {
    img:img16,
  },
  {
    img:img17,
  },
  {
    img:img18,
  },
  {
    img:img19,
  },
  {
    img:img20,
  },
  {
    img:img21,
  },
  {
    img:img22,
  },
  {
    img:img23,
  },
  {
    img:img24,
  },
];

export const blogPosts = [
  {
    title: 'Portfolio',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: img3,
  },
  {
    title: 'E-Comerce',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: img1,
  },
  {
    title: 'Documentation',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: img2,
  },
];

export const Info =[
  {
    title : "First Name : Bun",
  },
  {
    title : "Last Name : Sreyneth",
  },
  {
    title : "FreeLand : Available",
  },
  {
    title : "Nationality : Cambodian",
  },
  {
    title : "Address : #105, St. 271, Phnom Penh City, Cambodia",
  },
  {
    title : "Language : Khmer, English(Fairly Good)",
  },
  
];
 export const FooterD =[
  {
    title: 'facebook',
    icon: <FaSquareFacebook className='nav__icon' />,
    path : 'https://www.facebook.com/Mss.SmallerButDanger',
  },
  {
    title: 'Linkin',
    icon: <FaLinkedin className='nav__icon' />,
    path : 'https://www.facebook.com/Mss.SmallerButDanger',
  },
  {
    title: 'telegram',
    icon: <FaTelegramPlane className='nav__icon' />,
    path : 'https://t.me/TinyGrowthdotcom',
  },
  {
    title: 'github',
    icon: <FaGithubSquare className='nav__icon' />,
    path : 'https://www.facebook.com/Mss.SmallerButDanger',
  },
 ];

 export const ContactD =[
  {
    title: 'Telegram',
    icon: <FaTelegramPlane/>,
    description: 'Tel: 011 49 73 88 / link: https://t.me/TinyGrowthdotcom',
    path : 'https://t.me/TinyGrowthdotcom',
  },
  {
    title: 'Linkedin',
    icon: <FaLinkedin/>,
    description: 'Tel: 011 49 73 88 /link: https://t.me/TinyGrowthdotcom',
    path : 'https://t.me/TinyGrowthdotcom',
  },
  {
    title: 'Phone',
    icon: <FaPhone/>,
    description: 'Tel: 011 49 73 88 / link: https://t.me/TinyGrowthdotcom',
    path : 'https://t.me/TinyGrowthdotcom',
  },
  {
    title: 'Email',
    icon: <MdEmail/>,
    description: 'Tel: 011 49 73 88 / link: https://t.me/TinyGrowthdotcom',
    path : 'https://www.facebook.com/Mss.SmallerButDanger',
  },
 ];

 export const PorWeb = [
  {
    title: 'Portfolio',
    img: img1,
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    click: 'View',
    path: "http://localhost:5173/",
  },
  {
    title: 'Portfolio',
    img: img1,
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    click: 'View',
    path: "http://localhost:5173/",
  },
  {
    title: 'Portfolio',
    img: img1,
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    click: 'View',
    path: "http://localhost:5173/",
  },
  {
    title: 'Portfolio',
    img: img1,
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    click: 'View',
    path: "http://localhost:5173/",
  },
 ];

 export const Skills = [
  {
    title: "Backend",
    image: backend,
    description: "Basic understanding of Django for backend development, including building models, views, templates, handling forms, and connecting with databases",
  },
  {
    title: "Frontend",
    image: Frontend,
    description: "Basic understanding of front-end development using HTML, CSS, Tailwind, and React to build simple, responsive web pages. Able to create clean layouts, style elements, and add basic interactivity, while learning to improve user-friendly interfaces with modern tools.",
  }, 
  {
    title: "Designing Tool",
    image: Design,
    description: "foundational self learning in Django backend development, RESTful APIs complemented by skills in Figma, Photoshop, Canva, and short video editing to create simple UI/UX designs, branding, and digital content, while developing the ability to integrate technical and creative workflows effectively.",
  },
  {
    title: "Project Management",
    image: Manage,
    description: "Experienced in project management with a focus on planning, organizing, and delivering projects on time and within scope. Skilled in using tools like . Committed to efficient workflows and achieving project goals with quality results.",
  },
 ]

 export const PortData1 = [
    {
      title: "Project1",
      text: 'Lorem Ipsum',
      img: img10,
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      path: "https://www.dreamslab.dev/",
    },
    {
      title1: "Project2",
      text1: 'Lorem Ipsum',
      img1: img11,
      description1: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      path1: "https://www.dreamslab.dev/",
    },
    {
      title2: "Project3",
      text2: 'Lorem Ipsum',
      img2: img12,
      description2: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      path3: "https://www.dreamslab.dev/",
    },
    {
      title: "Project4",
      text: 'Lorem Ipsum',
      img: img13,
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      path: "https://www.dreamslab.dev/",
    },
 ]