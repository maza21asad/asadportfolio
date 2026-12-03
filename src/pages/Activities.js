import { Link } from "react-router-dom";
import PageStub from "../components/PageStub/pagestub";

const TILES = [
  {
    to: "/activities/events",
    title: "Events",
    text: "Talks, camps and competitions I joined.",
  },
  {
    to: "/activities/running",
    title: "Running",
    text: "Race results, certificates and Strava.",
  },
  {
    to: "/activities/certificates",
    title: "Certificates",
    text: "Courses and event awards.",
  },
  {
    to: "/activities/photography",
    title: "Photography",
    text: "Photos from my camera.",
  },
];

function Activities() {
  return (
    <PageStub
      eyebrow="Activities"
      title="Life beyond the screen"
      note="Events I joined, races I finished, certificates I earned and photos I took."
    >
      <div className="stub-cards">
        {TILES.map((tile) => (
          <Link key={tile.to} to={tile.to} className="stub-card">
            <h2>{tile.title}</h2>
            <p>{tile.text}</p>
          </Link>
        ))}
      </div>
    </PageStub>
  );
}

export default Activities;
