import { useState } from "react";
import { Block, Card, Empty, ExternalLink, Grid, PageHeader, Page } from "../components/Inner/inner";
import { PROJECTS } from "../data/content";
import { QUERIES, imageUrl, projectBadge, useSanity } from "../lib/sanity";

const FILTERS = ["All", "Games", "Apps", "Web"];

function ProjectCard({ p, i }) {
  const badge = projectBadge(p.title);
  return (
    <Card delay={(i % 3) * 0.07}>
      {p.coverUrl ? (
        <img className="in-img in-cover-img" src={imageUrl(p.coverUrl, 700)} alt={p.coverAlt || ""} loading="lazy" />
      ) : (
        <div className="in-cover" style={{ "--mix": (p.mix || badge.mix) + "%" }} aria-hidden="true">
          <span>{p.initials || badge.initials}</span>
        </div>
      )}
      <span className="in-meta">{p.category}</span>
      <h3>{p.title}</h3>
      {p.description && <p>{p.description}</p>}
      {p.tags && p.tags.length > 0 && (
        <ul className="in-tags">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {p.link && (
        <p style={{ marginTop: 14 }}>
          <ExternalLink href={p.link}>Open</ExternalLink>
        </p>
      )}
    </Card>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const state = useSanity(QUERIES.projects);

  // Sample list (from the code) only while Sanity is not set up.
  const all =
    state.status === "off"
      ? PROJECTS.map((p) => ({ ...p, _id: p.title, description: p.text }))
      : state.data || [];
  const shown = all.filter((p) => filter === "All" || p.category === filter);

  let body;
  if (state.status === "loading") body = <Empty>Loading...</Empty>;
  else if (state.status === "error") body = <Empty>Sorry, the projects could not be loaded right now. Please try again later.</Empty>;
  else if (shown.length === 0) body = <Empty>No projects here yet.</Empty>;
  else
    body = (
      <Grid cols={3}>
        {shown.map((p, i) => (
          <ProjectCard key={p._id} p={p} i={i} />
        ))}
      </Grid>
    );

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
        {body}
      </Block>
    </Page>
  );
}

export default Projects;
