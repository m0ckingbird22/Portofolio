"use client";

import Lenis from "lenis";
import { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Tech from "./components/Tech";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Connect from "./components/Connect";

export default function Home() {
  const [loadingDone, setLoadingDone] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true });
    return () => {
      lenis.destroy();
    };
  }, []);

  if (!loadingDone) {
    return <LoadingScreen onComplete={() => setLoadingDone(true)} />;
  }

  return (
    <main>
      <Hero />
      <AboutMe />
      <Tech />
      <Projects />
      <Experience />
      <Connect />
    </main>
  );
}
