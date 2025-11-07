import { BrowserRouter, Routes, Route } from "react-router";
import Nav from "./components/Nav";
import Main from "./components/Main";
import Generating from "./components/Generating";
import Hero from "./pages/Hero";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import Loading from "./components/Loading";

function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/generating" element={<Generating />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/loading" element={<Loading />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
