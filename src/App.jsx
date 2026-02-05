import React from "react";
import Navigation from "./components/Navigation";
import { useIntersectionobserver } from "./hooks/useIntersectionObserver";
import { useScrollToTop } from "./hooks/useScrollToTop";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  const hasAnimated = useIntersectionobserver();
  const showScrollTop = useScrollToTop();

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation></Navigation>
      <Hero hasAnimated={hasAnimated}></Hero>
      <About hasAnimated={hasAnimated}></About>
      <Projects hasAnimated={hasAnimated}></Projects>
      <Skills hasAnimated={hasAnimated}></Skills>
      <Contact hasAnimated={hasAnimated}></Contact>
      <Footer />
      <ScrollToTop showScrollTop={showScrollTop}/>
    </div>
  );
};

export default App;
