import { BackLink, Block, Card, Feed, PageHeader, Page, Sample } from "../components/Inner/inner";
import { SAMPLE_PHOTOS } from "../data/content";
import { QUERIES, imageUrl, useSanity } from "../lib/sanity";

function Photography() {
  const state = useSanity(QUERIES.photos);
  return (
    <Page>
      <PageHeader eyebrow="Activities" title="Photography" note="Photos from my camera.">
        <p style={{ marginTop: 20 }}><BackLink /></p>
      </PageHeader>
      <Block>
        <Feed
          state={state}
          samples={SAMPLE_PHOTOS}
          emptyText="No photos added yet."
          renderSample={(t, i) => (
            <Card key={i} delay={(i % 3) * 0.07}>
              <div className="in-photo" role="img" aria-label="Placeholder for a photo">Photo goes here</div>
              <Sample />
              <h3>{t}</h3>
            </Card>
          )}
          renderItem={(p, i) => (
            <Card key={p._id} delay={(i % 3) * 0.07}>
              <img className="in-img" src={imageUrl(p.url, 800)} alt={p.alt} loading="lazy" />
              {p.title && <h3>{p.title}</h3>}
              {p.caption && <p>{p.caption}</p>}
            </Card>
          )}
        />
      </Block>
    </Page>
  );
}

export default Photography;
