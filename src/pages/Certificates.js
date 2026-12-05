import { BackLink, Block, Card, Feed, PageHeader, Page, Sample } from "../components/Inner/inner";
import { CERTIFICATES } from "../data/content";
import { QUERIES, formatDate, useSanity } from "../lib/sanity";
import { CertificateLink } from "./Running";

function Certificates() {
  const state = useSanity(QUERIES.certificates);
  return (
    <Page>
      <PageHeader eyebrow="Activities" title="Certificates" note="Courses and event awards.">
        <p style={{ marginTop: 20 }}><BackLink /></p>
      </PageHeader>
      <Block>
        <Feed
          state={state}
          samples={CERTIFICATES}
          emptyText="No certificates added yet."
          renderSample={(c, i) => (
            <Card key={i} delay={i * 0.07}>
              {c.sample && <Sample />}
              <h3>{c.title}</h3>
              <span className="in-meta">{c.issuer}{c.date ? " · " + c.date : ""}</span>
            </Card>
          )}
          renderItem={(c, i) => (
            <Card key={c._id} delay={(i % 3) * 0.07}>
              <CertificateLink url={c.fileUrl} type={c.fileType} />
              <h3>{c.title}</h3>
              <span className="in-meta">{[c.issuer, formatDate(c.date)].filter(Boolean).join(" · ")}</span>
            </Card>
          )}
        />
      </Block>
    </Page>
  );
}

export default Certificates;
