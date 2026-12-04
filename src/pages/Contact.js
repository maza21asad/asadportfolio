import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Block, ExternalLink, PageHeader, Page } from "../components/Inner/inner";
import { EMAIL } from "../data/profile";
import { SOCIALS } from "../data/content";

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

function Contact() {
  const form = useRef(null);
  const [values, setValues] = useState({ from_name: "", your_email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const valid = Boolean(values.from_name.trim() && values.your_email.trim() && values.message.trim());

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!valid || sending) return;
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({ type: "bad", text: "The form is not set up yet. Please email me directly at " + EMAIL + "." });
      return;
    }
    setSending(true);
    setStatus({ type: "", text: "" });
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, { publicKey: PUBLIC_KEY }).then(
      () => {
        setValues({ from_name: "", your_email: "", message: "" });
        setStatus({ type: "ok", text: "Thank you! Your message was sent." });
        setSending(false);
      },
      () => {
        setStatus({ type: "bad", text: "Sorry, the message could not be sent. Please email me at " + EMAIL + "." });
        setSending(false);
      }
    );
  };

  return (
    <Page>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        note="Tell me about your project, game or idea. I read every message."
      />
      <Block>
        <div className="in-two">
          <form className="in-form" ref={form} onSubmit={onSubmit}>
            <label>
              Your name
              <input name="from_name" type="text" value={values.from_name} onChange={onChange} autoComplete="name" />
            </label>
            <label>
              Your email
              <input name="your_email" type="email" value={values.your_email} onChange={onChange} autoComplete="email" />
            </label>
            <label>
              Your message
              <textarea name="message" rows="6" value={values.message} onChange={onChange} />
            </label>
            <div>
              <button type="submit" className="in-btn" disabled={!valid || sending}>
                {sending ? "Sending..." : "Send message"}
              </button>
            </div>
            <div role="status" aria-live="polite">
              {status.text && <p className={"in-status " + status.type}>{status.text}</p>}
            </div>
          </form>
          <div className="in-prose">
            <h2 className="in-h2">Find me</h2>
            <p>
              Email: <a className="in-link" href={"mailto:" + EMAIL}>{EMAIL}</a>
            </p>
            <p>
              {SOCIALS.map((s) => (
                <span key={s.label} style={{ marginRight: 20 }}>
                  <ExternalLink href={s.href}>{s.label}</ExternalLink>
                </span>
              ))}
            </p>
            <p>Based in Chattogram, Bangladesh.</p>
          </div>
        </div>
      </Block>
    </Page>
  );
}

export default Contact;
