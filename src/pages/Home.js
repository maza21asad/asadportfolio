import About from "../components/About/about";
import Contact from "../components/Contact/contact";
import Intro from "../components/Intro/intro";
import Services from "../components/Services/services";

// The current sections stay until the new Home page is built.
function Home() {
  return (
    <>
      <Intro />
      <About />
      <Services />
      <Contact />
    </>
  );
}

export default Home;
