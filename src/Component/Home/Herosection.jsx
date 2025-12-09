import { Typography } from "@material-tailwind/react";
import { motion } from 'framer-motion';
import Typewriter from "typewriter-effect";
import imgone from '../../Assets/Images/portfoliogirl3.png';
import Displayicons from "./Displayicons";

const Herosection = () => {
  return (
    <>
      <section id="home" className='min-h-[100dvh] w-full bg-gradient-to-b from-[#0000ff] to-black flex xl:flex-row 
        flex-col-reverse items-center justify-between lg:px-28 px-8 relative overflow-hidden'>

        <div className="z-20 xl:mb-0 mt-5 mb-[20%] md:mt-4">
           <motion.div 
            initial={{ opacity: 0, y: 80}} 
            animate={{ opacity: 1, y: 0}}
            transition={{
                type: "spring",
                damping: 25,
                stiffness: 40,
                delay: 1.3,
                duration: 1.5,
            }}>
            <Typography variant="lead" className="text-sm md:text-lg lg:text-2xl font-bold mb-2 lg:mb-6 z-10 text-center md:text-start">Hello! I'm Aishwarya Pandit</Typography>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 80}} 
            animate={{ opacity: 1, y: 0}}
            transition={{
                type: "spring",
                damping: 25,
                stiffness: 40,
                delay: 1.8,
                duration: 1.5,
            }}>
            <Typography variant="h1" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 z-10 text-center md:text-start">
              <Typewriter
                options={{
                  strings: [
                      "Frontend Developer",
                      "ReactJS Developer",
                      "WordPress Expert",
                      "Mern Developer",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 80, 
                  deleteSpeed: 50,
                }}   
               />
            </Typography>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 80}} 
            animate={{ opacity: 1, y: 0}}
            transition={{
                type: "spring",
                damping: 25,
                stiffness: 40,
                delay: 2.0,
                duration: 1.5,
            }}>
            <Typography variant="small" className="text-sm md:text-md lg:text-md md:mb-6 z-10 max-w-[500px] leading-relaxed tracking-[0.6px] text-center md:text-start">
              I build clean, modern, and responsive web applications using ReactJS, JavaScript, 
              Tailwind CSS & Material Tailwind. With a strong foundation in Computer Engineering,
              I create user-focused websites and dynamic UI experiences.
            </Typography>
          </motion.div>
          <motion.div
             initial={{ opacity: 0, y: 80}} 
             animate={{ opacity: 1, y: 0}}
             transition={{
                type: "spring",
                damping: 25,
                stiffness: 40,
                delay: 2.2,
                duration: 1.5,
             }}  
          >
            <Displayicons />
          </motion.div>
        </div>

        <div className="z-30">
          <motion.img 
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            src={imgone} alt="profileimg" className="lg:h-[23rem] md:h-[10rem] h-[16rem] mt-28 md:mt-0 mix-blend-lighten lg:mr-20"/>
        </div>
      </section>
    </>
  )
}

export default Herosection;
