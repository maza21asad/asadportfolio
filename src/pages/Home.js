import ActivitiesPreview from "../components/Home/activitiespreview";
import ContactCta from "../components/Home/contactcta";
import FeaturedProjects from "../components/Home/featuredprojects";
import Hero from "../components/Home/hero";
import Journey from "../components/Home/journey";
import Marquee from "../components/Home/marquee";
import AboutTeaser from "../components/Home/aboutteaser";
import Stats from "../components/Home/stats";
import WhatIDo from "../components/Home/whatido";

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutTeaser />
      <WhatIDo />
      <Stats />
      <FeaturedProjects />
      <ActivitiesPreview />
      <Journey />
      <ContactCta />
    </>
  );
}

export default Home;
