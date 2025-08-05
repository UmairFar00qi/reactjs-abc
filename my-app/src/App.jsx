import React from "react";
import { Routes, Route } from 'react-router-dom';
// components 
import Header from './components/Header'; 
import Footer from './components/Footer'; 

// pages 
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from "./pages/NotFound";

function App() {
   return (
    <>

    <Header />

    <Routes>
   <Route path="/"  element={<Home />} />
   <Route path="/About"  element={<About />} />
   <Route path="/Contact"  element={<Contact />} />

   <Route path="*"  element={<NotFound />} />

    </Routes>

    <Footer /> 
    </>
   );
}

export default App