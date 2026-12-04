import { BackLink, Block, Card, ExternalLink, Feed, PageHeader, Page, Sample } from "../components/Inner/inner";
import { SAMPLE_RUNS, STRAVA_URL } from "../data/content";
import { QUERIES, formatDate, imageUrl, useSanity } from "../lib/sanity";

export function CertificateLink({ url, type }) {
  if (!url) return null;
  if (type && type.startsWith("image/")) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Open the certificate picture">
        <img className="in-img" src={imageUrl(url, 700)} alt="Certificate" loading="lazy" />
      </a>
    );
  }
  return <ExternalLink href={url}>Certificate (PDF)</ExternalLink>;
}

function Running() {
  const state = useSanity(QUERIES.runs);
  const settings = useSanity(QUERIES.settings);
  const strava = (settings.data && settings.data.stravaUrl) || STRAVA_URL;
  return (
    <Page>
      <PageHeader eyebrow="Activities" title="Running" note="Races I finished, with the official result and certificate.">
        <p style={{ marginTop: 20 }}><BackLink /></p>
        {strava && (
          <a className="in-btn" href={strava} target="_blank" rel="noopener noreferrer">
            Follow me on Strava
          </a>
        )}
      </PageHeader>
      <Block>
        <Feed
          state={state}
          samples={SAMPLE_RUNS}
          emptyText="No race results added yet."
          renderSample={(r, i) => (
            <Card key={i} delay={i * 0.07}>
              <Sample />
              <h3>{r.title}</h3>
              <span className="in-meta">{r.date} · {r.distance}</span>
              <p>{r.text}</p>
              <div className="in-cert">Certificate: picture or PDF</div>
            </Card>
          )}
          renderItem={(r, i) => (
            <Card key={r._id} delay={(i % 3) * 0.07}>
              <CertificateLink url={r.certUrl} type={r.certType} />
              <h3>{r.title}</h3>
              <span className="in-meta">{[formatDate(r.date), r.distance].filter(Boolean).join(" · ")}</span>
              {r.description && <p>{r.description}</p>}
              <div className="in-cert">
                {r.certUrl && !(r.certType || "").startsWith("image/") && (
                  <CertificateLink url={r.certUrl} type={r.certType} />
                )}
                {r.resultLink && (
                  <>
                    {r.certUrl && !(r.certType || "").startsWith("image/") ? " · " : ""}
                    <ExternalLink href={r.resultLink}>Official result</ExternalLink>
                  </>
                )}
              </div>
            </Card>
          )}
        />
      </Block>
    </Page>
  );
}

export default Running;
