import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar.jsx";
import Home from "./Pages/Home.jsx";
import Contact from "./Pages/Contact.jsx";
import Aboutus from "./Pages/Aboutus.jsx";
import Desti from "./Pages/Desti.jsx";
import Footer from "./Components/Footer.jsx";
import Admin from "./Pages/Admin.jsx";
import SingleBlog from "./Pages/singleBlog.jsx";
import Allblogs from "./Pages/Allblogs.jsx";
import { AnimatePresence } from "framer-motion";

const App = () => {
  const location = useLocation();
  return (
    <div>
      <Navbar />
      <AnimatePresence mode={"wait"}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/blogs/:id" element={<SingleBlog />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/aboutus" element={<Aboutus />}></Route>
          <Route path="/destination" element={<Desti />}></Route>\
          <Route path="/admin" element={<Admin />}></Route>
          <Route path="/blogs" element={<Allblogs />}></Route>
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export default App;
