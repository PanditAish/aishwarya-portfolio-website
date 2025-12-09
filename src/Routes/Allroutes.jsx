import { Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
// import About from "../Pages/About";
// import Contact from "../Pages/Contact";
import Mainlayout from "../Component/Layout/Mainlayout";
// import Project from "../Pages/Project";

const Allroutes = () => {
  return (
    <>
      <Routes>
        <Route element={<Mainlayout />}>
          <Route path="/" element={<Home />} />
          {/* <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/contact" element={<Contact />} /> */}
        </Route>
      </Routes>
    </>
    
  )
}

export default Allroutes;
