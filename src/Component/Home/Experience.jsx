import { motion, useScroll, useTransform } from "framer-motion";
import experiences from "./Experiencelist";
import { useEffect, useMemo, useRef } from "react";
import { useState } from "react";

function ExperienceItem({ exp, idx, start, end, scrollYProgress, layout}) {
  const scale = useTransform(scrollYProgress, [start, end], [0, 1])
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1])
  const y = useTransform(scrollYProgress, [start, end], [idx%2===0 ? 8 : -8, 0])
  const x = useTransform(scrollYProgress, [start, end], [-24, 0])

  if(layout === "desktop"){
    return(
      <div className="relative flex flex-1 justify-center items-center min-w-0">
        <motion.div 
          style={{scale, opacity}}
          className="z-10 w-4 h-4 rounded-full bg-white shadow-[0_0_0_8px_rgba(255, 255, 255, 0.1)]">
        </motion.div>
        <motion.div 
          style={{height: 40, opacity}}
          className={`absolute ${idx%2 === 0 ? "-top-8" : "-bottom-8"} w-[3px] bg-white/40`}>
        </motion.div>
        <motion.article 
          style={{ opacity, y, maxWidth : "90vw"}}
          transition={{ duration: 0.4, delay : idx*0.15}}
          className={`absolute ${idx%2===0 ? "bottom-12" : "top-12"}
          bg-black/20  backdrop-blur border border-gray-400/50 rounded-xl p-5 w-[300px] shadow-lg hover:shadow-2xl hover:shadow-[#1616ff]/80`}>
          <h3 className="text-xl font-semibold">
            {exp.name}
          </h3>
          <p className="text-md text-gray-400 mb-2">
            {exp.branch} | {exp.duration}
          </p>
          <p className="text-sm text-gray-300 break-words leading-relaxed">
            {exp.description}
          </p>
        </motion.article>
      </div>
    )
  } 
  return(
    <div className="relative flex items-start">
      <motion.div 
       style={{ scale, opacity}} 
       className="absolute -left-[14px] top-3 z-10 w-3 h-3 rounded-full bg-white shadow-[0_0_0_8px_rgba(255, 255, 255, 0.1)]">

      </motion.div>
      <motion.article 
       style={{opacity, x}}
       transition={{ duration: 0.4, delay: idx*0.15}}
       className="bg-black/25 backdrop-blur border border-gray-700/70 rounded-xl p-5 w-[90vw] max-w-sm ml-5 shadow-lg">
        <h3 className="text-lg font-semibold break-words">
          {exp.name}
        </h3>
        <p className="text-sm text-gray-400 mb-2 break-words">
         {exp.branch}| {exp.duration}
        </p>
        <p className="text-sm text-gray-100 break-words">
          {exp.description}
        </p>
      </motion.article>
    </div>
  )
}

const Experience = () => {

  const sceneRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() =>{
    const checkMobile = () => setIsMobile(window.innerWidth < 768 );
    checkMobile();
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, []);

  const SCENE_HEIGHT_VH = isMobile ? 40*experiences.length : 28*experiences.length;
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start","end end"],
  });

  const thresholds = useMemo(() => experiences.map((_, i) => (i+1)/experiences.length),[]);
  const lineSize = useTransform(scrollYProgress, (v) => `${v*100}%`);

  return (
    <>
      <section id="expsection" className="relative bg-gradient-to-b from-[#7a7afdde] via-[#0000ff] to-black">
        <div ref={sceneRef} style={{height: `${SCENE_HEIGHT_VH}dvh`, minHeight: "120dvh"}} className="relative">
          <div className="sticky top-24 h-screen flex flex-col">
            <motion.h2 
              initial={{ opacity: 0 , y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 40,
                delay: 1.3,
                duration: 1.5, 
              }}
              className="text-2xl sm:text-4xl font-semibold mt-16 text-center md:mb-20">
              Experience And Qualification
            </motion.h2>
            <div className="flex flex-1 items-center justify-center px-6 py-16">
              {!isMobile && (
                 <div className="relative w-full max-w-5xl">
                   <div className="relative h-[5px] bg-white/15 rounded">
                    <motion.div 
                      style={{width: lineSize}}
                      className="absolute left-0 top-0 h-[5px] bg-white rounded origin-left">
                    </motion.div>
                   </div>

                   <div className="relative flex justify-between mt-0 ">
                   {
                     experiences.map((exp, idx) => (
                      <ExperienceItem key={idx} exp={exp} idx={idx} 
                        start={idx === 0 ? 0 : thresholds[idx-1]}
                        end={thresholds[idx]}
                        scrollYProgress={scrollYProgress}
                        layout="desktop"
                      />
                     ))
                   }
                   </div>
                 </div>
              )}

              {
                  isMobile && (
                    <div className="relative w-full max-w-md">
                      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-white/15 rounded">
                        <motion.div 
                          style={{ height: lineSize }}
                          className="absolute top-0 left-0 w-[4px] bg-white rounded origin-top"> 
                        </motion.div>
                      </div>
                      
                      <div className="relative flex flex-col gap-10 ml-5 mt-4 pb-28">
                        {
                           experiences.map((exp, idx) => {
                              return (
                                <ExperienceItem  
                                  key={idx} exp={exp} idx={idx} 
                                  start={idx === 0 ? 0 : thresholds[idx-1]}
                                  end={thresholds[idx]}
                                  scrollYProgress={scrollYProgress}
                                  layout="mobile"
                                />
                              )
                           })
                        }
                      </div>
                    </div>
                  )
              }
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Experience;
