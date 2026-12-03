import About from "../components/About/about";
import Contact from "../components/Contact/contact";
import Footer from "../components/Footer/footer";
import Intro from "../components/Intro/intro";
import Navbar from "../components/NavBar/navbar";
import Services from "../components/Services/services";

function Home() {
  return (
    <>
      <Navbar />
      <Intro />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;
