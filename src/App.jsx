// import React from 'react'
// import Navbar from './components/Navbar'

// const App = () => {
//   return (
//     <div>
//       <Navbar/>
//     </div>
//   )
// }

// export default App

// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import Home from "@/pages/Home";
// import VisaTypes from "@/pages/VisaTypes";
// import VisaDetail from "@/pages/VisaDetail";
// import Contact from "@/pages/Contact";

// export default function App() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />
//       <main className="flex-1">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/visa" element={<VisaTypes />} />
//           <Route path="/visa/:slug" element={<VisaDetail />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   );
// }

import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";

/*
  NOTE:
  We keep a single-page app now (Home holds all sections).
  In future, if you want separate pages, create pages/Services.jsx, pages/About.jsx, pages/Contact.jsx
  and add Routes here like: <Route path="/services" element={<Services/>} /> etc.
*/

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

