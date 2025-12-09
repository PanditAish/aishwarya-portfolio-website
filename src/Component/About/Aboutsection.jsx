import img2 from '../../Assets/Images/portfoliogirl3.png';
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Aboutsection = () => {

  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["0.3 1", "1 1"], 
  });

  // Fast Animation (0 → 0.4)
  const imageX = useTransform(scrollYProgress, [0, 0.4], [-250, 0]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const imageBlur = useTransform(scrollYProgress, [0, 0.3], [10, 0]);
  const imageFilter = useTransform(imageBlur, (v) => `blur(${v}px)`);

  const textX = useTransform(scrollYProgress, [0, 0.4], [250, 0]);
  const fade = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  const headingY = useTransform(scrollYProgress, [0, 0.4], [-100, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

   const balls = [
    { id: 1, size: 22, top: "5%", left: "20%", color: "#60A5FA" },
    { id: 2, size: 19, top: "18%", left: "80%", color: "#60A5FA" },
    { id: 3, size: 18, top: "45%", left: "10%", color: "#3B82F6" },
    { id: 4, size: 26, top: "15%", left: "58%", color: "#60A5FA" },
    { id: 5, size: 17, top: "40%", left: "45%", color: "#DBEAFE" },
    { id: 6, size: 20, top: "65%", left: "49%", color: "#3B82F6" },
    { id: 7, size: 20, top: "75%", left: "35%", color: "#3B82F6" },   
  ];

  //93c5fd, 
  return (
    <section 
      id='about'
      ref={sectionRef}
      className="relative min-h-[90dvh] bg-gradient-to-b from-black to-[#0000ff86] lg:px-28 px-8 overflow-hidden pt-20"
    >
      
      {
        balls.map((ball) => {
        const moveY = useTransform(scrollYProgress, [0, 1], [ball.id * 4, -ball.id * 6]);
        const moveX = useTransform(scrollYProgress, [0, 1], [-ball.id * 3, ball.id * 3]);

        return (
          <motion.div
            key={ball.id}
            className="absolute rounded-full opacity-80 blur-xl"
            style={{
              width: ball.size,
              height: ball.size,
              backgroundColor: ball.color,
              top: ball.top,
              left: ball.left,
              y: moveY,
              x: moveX,
              boxShadow: `0 0 ${ball.size * 2}px ${ball.color}`,
            }}
          />
        );
        })
      }

      <motion.h1
        style={{ opacity: headingOpacity, y: headingY }}
        className="text-lg md:text-xl lg:text-4xl text-white font-bold text-center mb-10"
      >
        About Me
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <motion.div
          style={{ x: imageX, opacity: imageOpacity }}
          className="flex justify-center items-center"
        >
          <motion.img
            src={img2}
            alt="portfolio"
            className="h-[19rem] pb-5"
            style={{ filter: imageFilter }}
          />
        </motion.div>

        <motion.div
          style={{ x: textX, opacity: fade }}
          className="flex flex-col justify-center"
        >
          <p className="text-sm text-blue-200 w-[18rem] md:w-[25rem] lg:w-[30rem] leading-relaxed p-3 tracking-[0.6px] mx-auto text-center md:text-left">
            I'm Aishwarya, a Frontend Developer with a Diploma in Computer Engineering and a Bachelor's degree 
            in Computer Science Engineering. Which has helped me build a solid understanding of programming fundamentals 
            and problem-solving. I build clean, modern, and responsive website using ReactJS,
            JavaScript, Tailwind CSS, and Material Tailwind. I also have strong experience in WordPress development.
            including custom themes creation, responsive UI, plugin setup, and website optimization, creating fast and scalable websites.
          </p>
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
               type: "spring",
               stiffness: 100,
               damping: 15,
               delay: 1.6,
               duration: 0.8,
            }}
            onClick={() => window.open('/AishwaryaResume2025.pdf', '_blank')}
            className='w-36 mx-auto md:mx-11 rounded-xl bg-gradient-to-r from-gray-500 to-gray-300 text-[#0000ff] shadow-lg
            px-4 py-2 font-semibold hover:from-[#6868fa] hover:to-[#a8a8fd] hover:text-white 
            transition-all duration-300 hover:shadow-xl hover:shadow-[#1616ff]/50 my-2 '>
            Download CV
          </motion.button>            
        </motion.div>

      </div>
    </section>
  );
};

export default Aboutsection;
