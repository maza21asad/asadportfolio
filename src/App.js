import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Activities from "./pages/Activities";
import Events from "./pages/Events";
import Running from "./pages/Running";
import Certificates from "./pages/Certificates";
import Photography from "./pages/Photography";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="activities">
            <Route index element={<Activities />} />
            <Route path="events" element={<Events />} />
            <Route path="running" element={<Running />} />
            <Route path="certificates" element={<Certificates />} />
            <Route path="photography" element={<Photography />} />
          </Route>
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
