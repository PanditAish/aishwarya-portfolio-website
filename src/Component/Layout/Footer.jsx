import { List, ListItem, Typography,  } from "@material-tailwind/react";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";
import { motion } from "framer-motion";
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <>
      <section className="min-h-[65vh] bg-gradient-to-b from-[#0000ff] to-[#000c66] lg:px-28 px-8 py-3 lg:py-12 ">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 1.2,
                duration: 0.8,
            }}
           className="md:w-96 bg-[#1919ff]">
            <Typography variant="h5" className="px-4 pt-4">Quick Links</Typography>
              <List>
                <Link to="/" className="text-initial">
                 <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:text-gray-200">Home</ListItem>
                </Link>
                <Link to="about" spy={true} smooth={true} offset={50} duration={500} className="text-initial">
                 <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:text-gray-200">About</ListItem>
                </Link>
                <Link to="skillsection" spy={true} smooth={true} offset={50} duration={500} className="text-initial">
                 <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:text-gray-200">Skills</ListItem>
                </Link>
                <Link to="project" spy={true} smooth={true} offset={50} duration={500} className="text-initial">
                 <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:text-gray-200">Portfolio</ListItem>
                </Link>
                <Link to="expsection" spy={true} smooth={true} offset={50} duration={500} className="text-initial">
                 <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:text-gray-200">Experience</ListItem>
                </Link>
                <Link to="contact" spy={true} smooth={true} offset={50} duration={500} className="text-initial">
                 <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:text-gray-200">Contact</ListItem>  
                </Link>
              </List>
          </motion.div>

          <div className="">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 1.4,
                duration: 0.8,
              }}
              className="bg-[#1919ff] md:w-96 mb-4 pb-2 md:pb-4">
              <Typography variant="h5" className="px-4 pt-4">Contact</Typography>
                <a href="#" className="block m-2">
                  <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:p-1 p-1 hover:text-gray-200">
                    <MdEmail className="px-2 h-[32px] w-[32px]"/>
                    abpandit28@gmail.com
                  </ListItem>
                </a>
                <a href="#" className="block m-2">
                  <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:p-1 p-1 hover:text-gray-200">
                    <FaPhoneSquareAlt className="px-2 h-[32px] w-[32px]" />
                    7767883364
                  </ListItem>
                </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 1.6,
                duration: 0.8,
              }}
              className="bg-[#1919ff] md:w-96 pb-2 md:pb-4">
              <Typography variant="h5" className="px-4 pt-4">Socials</Typography>

                <a href="https://www.linkedin.com/in/aishvarya-b-pandit" className="block m-2">
                  <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:p-1 p-1 hover:text-gray-200">
                    <FaLinkedin className="px-2 h-[32px] w-[32px]"/>
                    LinkedIn
                  </ListItem>
                </a> 
                <a href="https://github.com/PanditAish" className="block m-2">
                  <ListItem className="text-gray-300 hover:bg-[#2f2fff] hover:p-1 p-1 hover:text-gray-200">
                    <FaSquareGithub className="px-2 h-[32px] w-[32px]"/>
                    Github
                  </ListItem>
                </a>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 1.8,
                duration: 0.8,
            }}
            className="bg-[#1919ff] md:w-96 bg-tech">
             <Typography variant="paragraph" className="px-4 pt-4 text-gray-500">Enhance your creative approach by hiring</Typography>
             <Typography variant="h5" className="px-4 pt-4">Aishwarya Pandit</Typography>
          </motion.div>

        </div>
      </section>
    </>
  )
}

export default Footer
