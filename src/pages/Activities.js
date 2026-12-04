import { Link } from "react-router-dom";
import { Block, PageHeader, Page } from "../components/Inner/inner";
import { Reveal } from "../components/Home/shared";
import { ACTIVITY_TILES } from "../data/profile";

function Activities() {
  return (
    <Page>
      <PageHeader
        eyebrow="Activities"
        title="Life beyond the screen"
        note="Events I joined, races I finished, certificates I earned and photos I took."
      />
      <Block>
        <div className="in-hub">
          {ACTIVITY_TILES.map((t, i) => (
            <Reveal key={t.to} delay={i * 0.07}>
              <Link to={t.to} className="in-card">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <span className="in-link">
                  Open <span aria-hidden="true">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Block>
    </Page>
  );
}

export default Activities;
