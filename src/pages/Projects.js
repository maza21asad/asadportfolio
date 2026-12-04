import { useState } from "react";
import { Block, Card, Grid, PageHeader, Page } from "../components/Inner/inner";
import { PROJECTS } from "../data/content";

const FILTERS = ["All", "Games", "Apps", "Web"];

function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = PROJECTS.filter((p) => filter === "All" || p.category === filter);
  return (
    <Page>
      <PageHeader
        eyebrow="Projects"
        title="Games, apps and websites"
        note="Unity games come first, followed by an Android app and web projects."
      />
      <Block>
        <div className="in-filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <Grid cols={3}>
          {shown.map((p, i) => (
            <Card key={p.title} delay={(i % 3) * 0.07}>
              <div className="in-cover" style={{ "--mix": p.mix + "%" }} aria-hidden="true">
                <span>{p.initials}</span>
              </div>
              <span className="in-meta">{p.category}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul className="in-tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Card>
          ))}
        </Grid>
      </Block>
    </Page>
  );
}

export default Projects;
