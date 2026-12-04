import { Link } from "react-router-dom";
import { Block, Grid, PageHeader, Page } from "../components/Inner/inner";
import { Reveal } from "../components/Home/shared";
import { BIO, SKILL_GROUPS } from "../data/content";
import { CERTIFICATION, EDUCATION, EXPERIENCE, FACTS } from "../data/profile";

function Timeline({ items }) {
  return (
    <ol className="in-timeline">
      {items.map((e) => (
        <li key={e.title + e.when}>
          {e.when && <span className="in-meta">{e.when}</span>}
          <h3>{e.title}</h3>
          <p>{e.text}</p>
        </li>
      ))}
    </ol>
  );
}

function About() {
  return (
    <Page>
      <PageHeader
        eyebrow="About"
        title="Mohammed Asaduzzaman Asad"
        note="Game developer, software engineer, marathoner and photographer."
      />
      <Block>
        <div className="in-two">
          <Reveal className="in-prose">
            {BIO.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Link to="/contact" className="in-btn">Get in touch</Link>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="hm-facts">
              {FACTS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Block>
      <Block title="Skills">
        <Grid cols={4}>
          {SKILL_GROUPS.map((g) => (
            <div key={g.title} className="in-card">
              <h3>{g.title}</h3>
              <ul className="in-tags">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </Grid>
      </Block>
      <Block title="Experience">
        <Timeline items={EXPERIENCE} />
      </Block>
      <Block title="Education">
        <Timeline items={EDUCATION} />
        <p className="in-prose"><strong>Certification.</strong> {CERTIFICATION}</p>
      </Block>
    </Page>
  );
}

export default About;
