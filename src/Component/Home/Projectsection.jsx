import info from "./Infoproject";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";
import { Link } from "react-router-dom";

const Projectsection = () => {

  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["0.2 1", "0.5 1"],
  });

  // Global animations
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const imageBlur = useTransform(scrollYProgress, [0, 0.3], [10, 0]);
  const imageFilter = useTransform(imageBlur, (v) => `blur(${v}px)`);

  const fade = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  const headingY = useTransform(scrollYProgress, [0, 0.4], [-100, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  const balls = [
    { id: 1, size: 35, top: "5%", left: "20%", color: "#60A5FA" },
    { id: 2, size: 27, top: "18%", left: "85%", color: "#60A5FA" },
    { id: 3, size: 24, top: "45%", left: "10%", color: "#3B82F6" },
    { id: 4, size: 26, top: "15%", left: "60%", color: "#60A5FA" },
    { id: 5, size: 19, top: "40%", left: "45%", color: "#DBEAFE" },
    { id: 6, size: 22, top: "65%", left: "49%", color: "#3B82F6" },
    { id: 7, size: 25, top: "75%", left: "90%", color: "#3B82F6" },
  ];

  return (
    <section
      id="project"
      ref={sectionRef}
      className="relative min-h-[90vh] bg-gradient-to-br from-[#ffffff] via-[#f7f9fb] to-[#e9eef5]
       lg:px-44 px-8 overflow-hidden pt-20"
    >

      {/* Floating Balls */}
      {balls.map((ball) => {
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
      })}

      {/* Heading */}
      <motion.h1
        style={{ opacity: headingOpacity, y: headingY }}
        className="text-2xl md:text-3xl lg:text-4xl text-[#000c66] font-bold text-center mb-10"
      >
        Featured Projects
      </motion.h1>

      {/* Small Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-11 pb-16">

        {info.map((item, index) => {

          // Movement
          const fromLeftX = useTransform(scrollYProgress, [0, 0.4], [-200, 0]);
          const fromRightX = useTransform(scrollYProgress, [0, 0.4], [200, 0]);
          const cardX = index % 2 === 0 ? fromLeftX : fromRightX;

          return (
            <motion.div
              key={item.id}
              style={{ x: cardX, opacity: fade }}
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="group relative rounded-2xl
               shadow-[0_8px_25px_rgba(0,0,0,0.12)] p-1 w-[19rem] md:w-[22rem] lg:w-[30rem]
               mx-auto"
            >
                <div className="absolute inset-0 rounded-xl overflow-hidden">
                  <div className="w-full h-full
                    bg-[conic-gradient(transparent,transparent,#008FE0)] 
                    animate-spin-slow
                  "/>
                </div>
              
              <div className="relative bg-white rounded-2xl z-10 overflow-hidden p-4">
              <div className="flex flex-col justify-center">
              {/* SMALL Image */}
              <motion.img
                src={item.img}
                alt="portfolio"
                className="h-[10rem] w-full object-cover rounded-xl mb-4"
                style={{ filter: imageFilter }}
              />

              {/* SMALL Text */}
              <p className="text-lg text-gray-900 group-hover:text-[#0000ff] font-bold text-center tracking-wide mb-1">
                {item.title}
              </p>
              <p className="text-sm text-gray-700 group-hover:text-gray-900 text-center px-2 leading-relaxed">{item.description}</p>
              </div>
              <div className="flex flex-row justify-between mx-5 md:mx-12"> 
                 <div className="flex flex-wrap gap-3 mt-3 text-xl">
                    {item.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 bg-gray-400 px-1.5 rounded-lg shadow-md group-hover:bg-white group-hover:text-[#0000ff] transition-all"
                      >
                        {skill.icon}
                      </div>
                    ))}
                  </div>
                <div className="flex items-center gap-3 mt-3">
                  <Link to={item.Demolink} className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#111] text-white text-xl shadow-md 
                    transition-all duration-300 hover:bg-[#1E40FF] hover:shadow-[0_0_12px_#1E40FF] active:scale-95
                     group-hover:bg-white group-hover:text-[#0000ff]">
                    <BiLinkExternal />
                  </Link>
                  <Link to={item.githubLink} className=" flex items-center justify-center w-8 h-8 rounded-lg bg-[#111] text-white text-xl shadow-md 
                    transition-all duration-300 hover:bg-[#1E40FF] hover:shadow-[0_0_12px_#1E40FF] active:scale-95
                     group-hover:bg-white group-hover:text-[#0000ff]">
                    <FaGithub />
                  </Link>
                </div>
              </div> 
              </div>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
};

export default Projectsection;
