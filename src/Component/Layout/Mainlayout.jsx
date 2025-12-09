import Footer from "./Footer";
import { Outlet } from 'react-router-dom';
import { Header } from "./Header";
import ScrollToTop from "react-scroll-to-top";

const Mainlayout = () => {
  return (
    <>
       <Header />
       <Outlet />
       <Footer />
       <ScrollToTop smooth color='white' style={{ backgroundColor: "dodgerblue", borderRadius: "50px", padding: "5px", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.5)"}}/>
    </>
  )
}

export default Mainlayout
