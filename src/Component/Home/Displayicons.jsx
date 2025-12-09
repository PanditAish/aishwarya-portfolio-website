import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { motion } from 'framer-motion';
import { useRef } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Displayicons = () => {
   
  const inkedinRef = useRef(null);
  const githubRef = useRef(null);

  const [ inkedinPos, setInkedinPos] = useState({ x: 0, y: 0 });
  const [ githubPos, setgithubPos] = useState({ x: 0, y: 0 });

  const mouseMove = (e, ref, setPosition) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({x, y});
  }

  const mouseLeave = (setPosition) => {
    setPosition({ x: 0, y: 0 });
  }

  // const { x, y } = position;

  return (
    <>
      <div className="flex flex-row justify-center md:justify-start gap-7 mt-4">
        <motion.div 
          ref={inkedinRef} 
          onMouseMove={(e) => mouseMove(e, inkedinRef, setInkedinPos)}
          onMouseLeave={() => mouseLeave(setInkedinPos)}
          animate={inkedinPos}
          transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        >
          <Link to="https://www.linkedin.com/in/aishvarya-b-pandit">
            <FaLinkedin className="w-6 h-6"/>
          </Link>
        </motion.div>
        <motion.div 
          ref={githubRef} 
          onMouseMove={(e) => mouseMove(e, githubRef, setgithubPos)}
          onMouseLeave={() => mouseLeave(setgithubPos)}
          animate={githubPos}
          transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        >
          <Link to="https://github.com/PanditAish">
            <FaGithub className="w-6 h-6"/>
          </Link>
        </motion.div>
      </div>
    </>
  )
}

export default Displayicons;
