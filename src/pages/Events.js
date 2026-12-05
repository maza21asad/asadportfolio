import { BackLink, Block, Card, Feed, PageHeader, Page, Sample } from "../components/Inner/inner";
import { SAMPLE_EVENTS } from "../data/content";
import { QUERIES, formatDate, imageUrl, useSanity } from "../lib/sanity";

function Events() {
  const state = useSanity(QUERIES.events);
  return (
    <Page>
      <PageHeader eyebrow="Activities" title="Events" note="Talks, camps and competitions I have joined.">
        <p style={{ marginTop: 20 }}><BackLink /></p>
      </PageHeader>
      <Block>
        <Feed
          state={state}
          samples={SAMPLE_EVENTS}
          emptyText="No events added yet."
          renderSample={(e, i) => (
            <Card key={i} delay={i * 0.07}>
              <Sample />
              <h3>{e.title}</h3>
              <span className="in-meta">{e.date} · {e.place}</span>
              <p>{e.text}</p>
            </Card>
          )}
          renderItem={(e, i) => (
            <Card key={e._id} delay={(i % 3) * 0.07}>
              {e.imageUrl && (
                <img className="in-img" src={imageUrl(e.imageUrl, 700)} alt={e.imageAlt || ""} loading="lazy" />
              )}
              <h3>{e.title}</h3>
              <span className="in-meta">{[formatDate(e.date), e.place].filter(Boolean).join(" · ")}</span>
              {e.description && <p>{e.description}</p>}
            </Card>
          )}
        />
      </Block>
    </Page>
  );
}

export default Events;
