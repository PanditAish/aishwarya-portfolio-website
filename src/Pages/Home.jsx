import Aboutsection from "../Component/About/Aboutsection";
import Contactsection from "../Component/Contact/Contactsection";
import Experience from "../Component/Home/Experience";
import Herosection from "../Component/Home/Herosection";
import Projectsection from "../Component/Home/Projectsection";
import Skills from "../Component/Home/Skills";

const Home = () => {
  return (
    <>
      <Herosection />
      <Aboutsection />
      <Skills />
      <Projectsection />
      <Experience />
      <Contactsection />
    </>
  )
}

export default Home
