import {
  Navbar,
  Typography,
  Button,
  IconButton,
  Collapse,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactMe from "../../Pages/ContactMe";
import { Link } from 'react-scroll';

export function Header() {
  const [openNav, setOpenNav] = useState(false);

  const [contactFormOpen, setContactFormOpen] = useState(false);

  const openContactForm = () => setContactFormOpen(true);
  const closeContactForm = () => setContactFormOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) setOpenNav(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
   
      <Navbar container={false} className="fixed top-0 left-0 right-0 z-50
             !bg-[#0000ff2d]  !backdrop-blur-xl !shadow-none !border-none !rounded-tl-none !rounded-tr-none
             !max-w-full !mx-0 
             px-4 py-3 lg:px-24 lg:py-4">
        
        {/* TOP ROW */}
        <div className="flex items-center justify-between text-blue-gray-900">
          {/* LOGO */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 25,
              delay: 0.3,
              duration: 1.2,
            }}
            className="flex gap-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-gray-500 to-gray-100
            flex justify-center items-center text-[#0000ff] font-bold">
               AP
            </div>
            <Typography
             as="a"
             href="/"
             className="cursor-pointer py-1.5 font-bold text-xl bg-gradient-to-r from-gray-300 to-gray-100 bg-clip-text text-transparent"
            >
              Aishwarya
            </Typography>
          </motion.div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-6">
            <motion.div
               initial={{ opacity: 0, y: -20}} 
               animate={{ opacity: 1, y: 0 }}
               transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 0.7,
               }}>
              <Typography as="a" href="/" 
                className="cursor-pointer text-gray-200
               hover:text-[#598eff] transition-colors duration-300 group">
                 Home
              </Typography>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: -20}} 
               animate={{ opacity: 1, y: 0 }}
               transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 0.9,
               }}>
               <Link to="about" spy={true} smooth={true} offset={50} duration={500}>
                <Typography className="cursor-pointer text-gray-200
                  hover:text-[#598eff] transition-colors duration-300 group">
                    About
                </Typography>
               </Link>
            </motion.div>
             <motion.div 
               initial={{ opacity: 0, y: -20}} 
               animate={{ opacity: 1, y: 0 }}
               transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 1.1,
               }}>
               <Link to="skillsection" spy={true} smooth={true} offset={50} duration={500}>
                <Typography className="cursor-pointer text-gray-200
                  hover:text-[#598eff] transition-colors duration-300 group">
                    Skills
                </Typography>
               </Link>
            </motion.div>
            <motion.div
               initial={{ opacity: 0, y: -20}} 
               animate={{ opacity: 1, y: 0 }}
               transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 1.3,
               }}>
               <Link to="project" spy={true} smooth={true} offset={50} duration={500}>
                <Typography className="cursor-pointer text-gray-200
                hover:text-[#598eff] transition-colors duration-300 group">
                    Project
                </Typography>
               </Link>
            </motion.div>
             <motion.div
               initial={{ opacity: 0, y: -20}} 
               animate={{ opacity: 1, y: 0 }}
               transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 1.5,
               }}>
               <Link to="expsection" spy={true} smooth={true} offset={50} duration={500}>
                <Typography className="cursor-pointer text-gray-200
                hover:text-[#598eff] transition-colors duration-300 group">
                    Experience
                </Typography>
               </Link>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: -20}} 
               animate={{ opacity: 1, y: 0 }}
               transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 1.7,
               }}>
                <Link to="contact" spy={true} smooth={true} offset={50} duration={500}>
                  <Typography className="cursor-pointer text-gray-200
                    hover:text-[#598eff] transition-colors duration-300 group">
                    Contact
                  </Typography>
                </Link>
            </motion.div>
          </div>

          {/* DESKTOP BUTTONS */}
          <div className="hidden lg:flex items-center gap-x-3">
            <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{
                 delay: 1.6,
                 duration: 0.8,
                 type: "spring",
                 stiffness: 100,
                 damping: 15,
               }}>
               <Button onClick={openContactForm} size="sm" className="px-5 py-2 capitalize rounded-xl bg-gradient-to-r from-gray-400
               to-gray-100 text-[#0000ff] font-bold hover:from-[#0000b4] hover:to-[#5858ff]
               hover:text-white transition-all duration-500 ">
                 Hire Me
              </Button>
            </motion.div>
          </div>

          {/* MOBILE HAMBURGER */}
          <IconButton
            variant="text"
            className="lg:hidden"
            onClick={() => setOpenNav(!openNav)}
          >
            {openNav ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                className="h-6 w-6 text-[#0000ff] bg-gray-300 font-semibold"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              > 
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-[#0000ff] bg-gray-300 font-semibold"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </IconButton>
        </div>

        {/* MOBILE MENU */}
        <Collapse open={openNav} className="lg:hidden mt-3 bg-gray-900 rounded-lg">
          <div className="flex flex-col gap-4 px-4 py-3">
            <Typography as="a" href="/" className="cursor-pointer text-gray-300 hover:text-[#598eff]">
              Home
            </Typography>
            <Link to="about" spy={true} smooth={true} offset={50} duration={500}>
              <Typography  className="cursor-pointer text-gray-300 hover:text-[#598eff]">
                About
              </Typography>
            </Link>
            <Link to="skillsection" spy={true} smooth={true} offset={50} duration={500}>
              <Typography  className="cursor-pointer text-gray-300 hover:text-[#598eff]">
                Skills
              </Typography>
            </Link>
            <Link to="project" spy={true} smooth={true} offset={50} duration={500}>
              <Typography  className="cursor-pointer text-gray-300 hover:text-[#598eff]">
                Project
              </Typography>
            </Link>
            <Link to="expsection" spy={true} smooth={true} offset={50} duration={500}>
              <Typography  className="cursor-pointer text-gray-300 hover:text-[#598eff]">
                Experience
              </Typography>
            </Link>
            <Link to="contact" spy={true} smooth={true} offset={50} duration={500}>
              <Typography className="cursor-pointer text-gray-300 hover:text-[#598eff]">
                Contact
              </Typography>
            </Link>

            <Button variant="gradient" size="sm" 
                onClick={() => { 
                  setOpenNav(false) ;
                  openContactForm();
                }}
                className="capitalize rounded-xl bg-gradient-to-r from-[#0000ff]
                to-[#3e78ff] transition-all duration-500 font-bold">
                  Contact Me
            </Button>
          </div>
        </Collapse>

        <AnimatePresence>
          {
            contactFormOpen && (
              <ContactMe closeContactForm={closeContactForm} />
            )
          }
        </AnimatePresence>
      </Navbar>
 
  );
}
