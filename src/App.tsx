import { Routes, Route } from "react-router-dom";
import "./index.css";
import Landing from "./component/Landing";
import Blog from "./component/Blog";
import Testimonials from "./component/Testimonial";
import Ie from "./component/Iframe";
import Mainfeature from "./component/Mainfeature";
import Home from "./component/Home";
import Signup from "./component/Signup";
import Login from "./component/Signin";
import Footer from "./component/Footer";
import NotFound from "./component/NotFound";  

function App() {
  return (
    <div className="font-sans text-white bg-[#0b1220]">
      <Home />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<Ie />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Feature" element={<Mainfeature />} />
        <Route path="/Testimonial" element={<Testimonials />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Signin" element={<Login />} />
        <Route path="*" element={<NotFound />} /> 
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
