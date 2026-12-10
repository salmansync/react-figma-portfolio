import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Banner from "../layouts/Banner";
import Stats from "../layouts/Stats";
import About from "../layouts/About";
import Skills from "../layouts/Skills";
import Projects from "../layouts/Projects";
import Experience from "../layouts/Experience";
import Testimonials from "../layouts/Testimonials";
import Contact from "../layouts/Contact";

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <>
      <Banner />
      <Stats />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Testimonials />
      <Contact />
    </>
  );
};

export default Home;
