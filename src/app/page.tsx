import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { ProfileJsonLd } from "@/components/JsonLd";
import { siteMetadata } from "@/lib/data";

const Home = () => {
  return (
    <main className="min-h-screen">
      <ProfileJsonLd url={siteMetadata.siteUrl} />
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Footer />
      <ThemeSwitcher variant="floating" />
    </main>
  );
};

export default Home;
