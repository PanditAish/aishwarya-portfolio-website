import imgg1 from "../../Assets/Images/portfolioimg3.png";
import imgg2 from "../../Assets/Images/portfolioimg4.png";
import imgg3 from "../../Assets/Images/portfolioimg2.png";
import imgg4 from "../../Assets/Images/portfolioimg1.png";
import { FaReact, FaNodeJs, FaCss3Alt } from "react-icons/fa";
import { SiBootstrap, SiExpress, SiMongodb, SiMaterialdesign, SiTailwindcss } from "react-icons/si";

const info = [
    {
      id: 1,
      title: "Mern Stack Web App",
      img: imgg2,
      skills: [
       { icon: <FaReact />, name: "React.js" },
       { icon: <FaNodeJs />, name: "Node.js" },
       { icon: <SiExpress />, name: "Express.js" },
       { icon: <SiMongodb />, name: "MongoDB" },
       { icon: <SiMaterialdesign />, name: "Material Tailwind" }
      ],
      description: "Built a full-stack web application featuring user authentication, contact form data storage and an admin panel with CRUD operations for users and contacts",
      githubLink : "https://github.com/PanditAish/reactapp-host",
      Demolink: "https://reactapp-host-frontend.vercel.app/",
   },
   {
      id: 2,
      title: "Organic Food Store",
      img: imgg1,
      skills: [
       { icon: <FaReact />, name: "React.js" },
       { icon: <SiBootstrap />, name: "Bootstrap" },
       { icon: <FaCss3Alt />, name: "CSS3" },
      ],
      description: "This project has three modules organic food list on the website, view products and a shopping cart features using react.js, bootstrap and custom css",
      githubLink: "https://github.com/PanditAish/organicfood",   
      Demolink: "https://shop-organicfood.netlify.app/",
      
   },
   {
      id: 3,
      title: "Imaginary BooksLab",
      img: imgg3,
      skills: [
       { icon: <FaReact />, name: "React.js" },
       { icon: <SiBootstrap />, name: "Bootstrap" },
       { icon: <FaCss3Alt />, name: "CSS3" },
      ], 
      description: "A React.js website that uses a Books API to display a dynamic list of books, styled with Bootstrap and custom CSS.",
      githubLink: "https://github.com/PanditAish/reactbooksapp",
      Demolink: "https://bookslabreactproject.netlify.app/",
   },
   {
      id: 4,
      title: "IceLand Store",
      img: imgg4,
      skills: [
       { icon: <FaReact />, name: "React.js" },
       { icon: <SiTailwindcss />, name: "Tailwind CSS" },
      ],
      description: "A responsive React.js project with product listing, shopping cart features, and user login/signup, styled using Tailwind CSS.",
      githubLink: "https://github.com/PanditAish/iceland-reactwebsite",
      Demolink: "https://icelandreactwebsite.netlify.app/",
   },

];

export default info;