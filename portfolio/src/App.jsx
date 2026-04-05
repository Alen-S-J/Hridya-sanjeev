import { useState } from "react";
import { Helmet } from "react-helmet-async";
import IntroLoader from "./components/IntroLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import SocialMediaFeed from "./components/SocialMediaFeed";
import Metrics from "./components/Metrics";
import Qualifications from "./components/Qualifications";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { profile } from "./data/profile";

const metaDescription = profile.summary.slice(0, 158).trim();
const siteTitle = "Hridyaz — Hridya Sanjeev";
const siteUrl = typeof window !== "undefined" ? window.location.origin : "";

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>{siteTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content="digital marketing, SEO, content strategy, Kerala, social media" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={siteTitle} />
        <meta property="og:description" content={metaDescription} />
        {siteUrl ? <meta property="og:url" content={siteUrl} /> : null}
        {siteUrl ? (
          <meta property="og:image" content={`${siteUrl.replace(/\/$/, "")}/brand-logo.svg`} />
        ) : null}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={siteTitle} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}

      {introDone && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Services />
            <Qualifications />
            <Portfolio />
            <SocialMediaFeed />
            <Metrics />
            <Blog />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
