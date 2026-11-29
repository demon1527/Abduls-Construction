import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Overview from "./components/sections/Overview";
import Services from "./components/sections/Services";
import Projects from "./components/sections/Projects";
import Process from "./components/sections/Process";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Overview />
        <Services />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
