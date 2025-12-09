import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactMe from "../../Pages/ContactMe";
import { AnimatePresence } from "framer-motion";

const Contactsection = () => {
  
  const sectionRef = useRef(null);
  const circleBgRef = useRef(null);
  const initialTextRef = useRef(null);
  const finalTextRef = useRef(null);

  const [contactFormOpen, setContactFormOpen] = useState(false);
  
  const openContactForm = () => setContactFormOpen(true);
  const closeContactForm = () => setContactFormOpen(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.getAll().forEach(st => st.kill());

    // Initial circle size
    gsap.set(circleBgRef.current, {
      width: 120,
      height: 120,
      backgroundColor: "white",
      borderRadius: "50%",
      x: "-50%",
      y: "-50%",
      top: "50%",
      left: "50%",
      position: "absolute",
    });

    gsap.set(initialTextRef.current, { opacity: 1 });
    gsap.set(finalTextRef.current, { opacity: 0 });

    // Timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=200%",
        scrub: 0.5,
        pin: true,
      },
    });

    // Zoom by increasing width & height (NOT scale)
    tl.to(circleBgRef.current, {
      width: 400,
      height: 400,
      backgroundColor: "#9333ea",
      duration: 0.6,
      ease: "power2.inOut",
    });

    tl.to(
      initialTextRef.current,
      {
        opacity: 0,
      },
      0.2
    );

    // Final expansion to full background
    tl.to(circleBgRef.current, {
      width: 1500,
      height: 1500,
      backgroundColor: "#bfe0ff",
      duration: 1,
      ease: "power2.inOut",
    });

    // Reveal content
    tl.to(
      finalTextRef.current,
      {
        opacity: 1,
        duration: 0.7,
      },
      "-=0.5"
    );
  }, []);

  return (
    <div
      id="contact"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Circle Background */}
      <div
        ref={circleBgRef}
        className="rounded-full bg-blue-400"
      />

      {/* Center Content */}
      <div className="relative z-10 text-center flex flex-col items-center">
        <p
          ref={initialTextRef}
          className="text-white font-bold text-xl"
        >
          SCROLL DOWN
        </p>

        <div ref={finalTextRef} className="opacity-0">
          <h1 className="text-[#000c66] text-3xl md:text-5xl font-bold mb-4">
            Step Into The Future With Aishwarya
          </h1>
          <p className="text-black max-w-xl mx-auto px-4 md:px-0">
            I am a frontend developer focusing on modern and responsive
            websites using React.js, JavaScript, Material Tailwind, Tailwind CSs, Bootstrap, and CSS.
            I enjoy crafting clean UI, improving user experience, and
            learning new technologies to stay updated with industry standards.
          </p>
          <button onClick={openContactForm} className="mt-5 px-8 py-2 bg-[#000c66] font-bold text-white rounded-lg shadow-lg hover:bg-gradient-to-r from-blue-gray-300 to-gray-100 hover:text-[#0000ff] hover:shadow-xl hover:shadow-[#1616ff]/50 transition">
            Contact Me
          </button>

          <AnimatePresence>
            {
              contactFormOpen && (
                <ContactMe closeContactForm={closeContactForm} />
              )
            }
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Contactsection;
