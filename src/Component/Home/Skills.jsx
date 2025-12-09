import { motion, useScroll, useTransform } from "framer-motion";
import icons from "../Home/Skillslist";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

const Skills = () => {

  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["0.3 1", "1 1"], 
  });


   const balls = [
    { id: 1, size: 20, top: "35%", left: "25%", color: "#e1e9f5" },
    { id: 2, size: 19, top: "25%", left: "80%", color: "#e1e9f5" },
    { id: 3, size: 18, top: "55%", left: "10%", color: "#e1e9f5" },
    { id: 4, size: 26, top: "38%", left: "58%", color: "#60A5FA" },
    { id: 5, size: 17, top: "25%", left: "45%", color: "#DBEAFE" },
    { id: 6, size: 20, top: "35%", left: "49%", color: "#3B82F6" },
    { id: 7, size: 20, top: "55%", left: "35%", color: "#e1e9f5" },   
  ];

  return (
    <>
      <section id="skillsection" ref={sectionRef} className="relative py-20 bg-gradient-to-b from-[#0000ff86] to-[#7a7afdde] 
         overflow-hidden flex flex-col justify-center">
       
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
       
        <div className="">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              damping: 25,
              duration: 1.5,
              stiffness: 40,
              delay: 1.0,
            }}
            className="text-lg md:text-xl lg:text-4xl text-white font-bold text-center mb-3">
            My Skills
          </motion.h1>

          <motion.h3 
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              damping: 25,
              duration: 1.3,
              stiffness: 40,
              delay: 1.2,
            }}  
            className="text-sm md:text-md lg:text-lg text-white text-center mb-10">
            My Go-To Tools For Crafting Solutions
          </motion.h3>
        </div>

        <div className="w-[70%] md:w-[65%] mx-auto">
         
          <Swiper
              modules={[Autoplay]}
              autoplay={{
                delay: 1000,
                disableOnInteraction: false,
              }}
              loop={true}
              speed={1000}
              breakpoints={{
                0: { slidesPerView: 3 },
                480: { slidesPerView: 3 },
                768: { slidesPerView: 4 },
                1024: { slidesPerView: 6 },
              }}
              spaceBetween={15}
          >
            {icons.map((icon, index) => (
              <SwiperSlide key={index}>
              <div key={index} className="relative md:w-24 md:h-24 w-20 h-20 py-2">
              <div className=" relative w-full h-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:shadow-[#1616ff]/50">
                
               <div className="absolute inset-0 z-0 overflow-hidden rounded-xl">
                  <div className="absolute -inset-8 
                    bg-[conic-gradient(transparent,transparent,#00a6ff)] 
                    animate-spin-slow
                  "/>
                  </div>

                  <div className="absolute inset-[5px] rounded-xl bg-black z-10 overflow-hidden
                   flex justify-center items-center">
                   <img
                    src={icon.image}
                    alt={icon.name}
                    className="md:size-16 size-10 object-contain size"
                    />
                  </div>
               
                </div>
              </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
        </div>
        </div>
      </section>
    </>
  );
};

export default Skills;

 