import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./vision-studio.css";

const BUSINESS_TYPES = [
  "Cleaning & Home Services",
  "Real Estate & Property",
  "Fitness & Wellness",
  "Retail & Online Shops",
  "Professional Services",
  "Transport & Logistics",
  "Education & Childcare",
  "Coaching & Consulting",
  "Other",
];

const SERVICES = [
  "Website design or redesign",
  "CRM setup and configuration",
  "Workflow and customer communication automation",
  "Website and CRM integration",
  "Interactive learning or eLearning experience",
  "Presentation and visual communication",
  "Complete digital solution",
  "Not sure yet — help me explore",
];

const STYLES = [
  "Modern and premium",
  "Minimal and clean",
  "Bold and creative",
  "Corporate and professional",
  "Warm and welcoming",
];

const STEPS = [
  { key: "business", title: "About your business" },
  { key: "services", title: "What you need" },
  { key: "goals", title: "Goals and requirements" },
  { key: "visual", title: "Visual direction" },
  { key: "contact", title: "Contact details" },
  { key: "review", title: "Review and submit" },
];

function emptyBrief() {
  return {
    businessName: "",
    businessType: "",
    businessTypeOther: "",
    businessDescription: "",
    services: [],
    goals: "",
    painPoints: "",
    customerActions: "",
    style: "",
    brandColors: "",
    websiteUrl: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    consent: false,
  };
}

function validate(step, data) {
  const errors = {};
  if (step === 0) {
    if (!data.businessName.trim()) errors.businessName = "Business name is required.";
    if (!data.businessType) errors.businessType = "Choose a business type.";
    if (data.businessType === "Other" && !data.businessTypeOther.trim())
      errors.businessTypeOther = "Please describe your business type.";
    if (!data.businessDescription.trim())
      errors.businessDescription = "Tell us what the business does.";
  }
  if (step === 1) {
    if (data.services.length === 0) errors.services = "Select at least one option.";
  }
  if (step === 2) {
    if (!data.goals.trim()) errors.goals = "Tell us what you want to achieve.";
    if (!data.painPoints.trim()) errors.painPoints = "Tell us what is difficult or missing.";
  }
  if (step === 3) {
    if (!data.style) errors.style = "Choose a visual direction.";
  }
  if (step === 4) {
    if (!data.contactName.trim()) errors.contactName = "Contact name is required.";
    if (!data.contactEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contactEmail))
      errors.contactEmail = "A valid business email is required.";
    if (!data.consent) errors.consent = "You must consent to be contacted.";
  }
  return errors;
}

function Field({ label, error, children, hint }) {
  return (
    <label className="vs-field">
      <span className="vs-label">{label}</span>
      {children}
      {hint ? <span className="vs-hint">{hint}</span> : null}
      {error ? <span className="vs-error">{error}</span> : null}
    </label>
  );
}

function StepBusiness({ data, setData, errors }) {
  return (
    <>
      <Field label="Business name" error={errors.businessName}>
        <input
          type="text"
          value={data.businessName}
          onChange={(e) => setData({ ...data, businessName: e.target.value })}
          placeholder="e.g. Example Cleaning Co."
        />
      </Field>
      <Field label="Business type / industry" error={errors.businessType}>
        <select
          value={data.businessType}
          onChange={(e) => setData({ ...data, businessType: e.target.value })}
        >
          <option value="">Select a type</option>
          {BUSINESS_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>
      {data.businessType === "Other" ? (
        <Field label="Describe your business type" error={errors.businessTypeOther}>
          <input
            type="text"
            value={data.businessTypeOther}
            onChange={(e) => setData({ ...data, businessTypeOther: e.target.value })}
            placeholder="e.g. Pet grooming and boarding"
          />
        </Field>
      ) : null}
      <Field
        label="Short description of what the business does"
        error={errors.businessDescription}
        hint="Plain language is fine. No technical terms needed."
      >
        <textarea
          rows={4}
          value={data.businessDescription}
          onChange={(e) => setData({ ...data, businessDescription: e.target.value })}
          placeholder="e.g. We provide residential and office cleaning services across Lagos."
        />
      </Field>
    </>
  );
}

function StepServices({ data, setData, errors }) {
  const toggle = (s) => {
    setData({
      ...data,
      services: data.services.includes(s)
        ? data.services.filter((x) => x !== s)
        : [...data.services, s],
    });
  };
  return (
    <>
      <p className="vs-help">
        Select everything that applies. Generation follows what you choose.
      </p>
      <div className="vs-chips">
        {SERVICES.map((s) => (
          <button
            type="button"
            key={s}
            className={`vs-chip ${data.services.includes(s) ? "is-on" : ""}`}
            onClick={() => toggle(s)}
          >
            {s}
          </button>
        ))}
      </div>
      {errors.services ? <span className="vs-error">{errors.services}</span> : null}
    </>
  );
}

function StepGoals({ data, setData, errors }) {
  return (
    <>
      <Field
        label="What would you like the solution to help you achieve?"
        error={errors.goals}
        hint="Example: Help customers explore our services and request a cleaning quote."
      >
        <textarea
          rows={4}
          value={data.goals}
          onChange={(e) => setData({ ...data, goals: e.target.value })}
        />
      </Field>
      <Field
        label="What is currently difficult or missing?"
        error={errors.painPoints}
        hint="Example: We lose enquiries because nobody follows up quickly."
      >
        <textarea
          rows={4}
          value={data.painPoints}
          onChange={(e) => setData({ ...data, painPoints: e.target.value })}
        />
      </Field>
      <Field
        label="What should a customer or user be able to do?"
        hint="Example: View services, request a quote, and book a time slot."
      >
        <textarea
          rows={3}
          value={data.customerActions}
          onChange={(e) => setData({ ...data, customerActions: e.target.value })}
        />
      </Field>
    </>
  );
}

function StepVisual({ data, setData, errors }) {
  return (
    <>
      <p className="vs-help">Choose the overall feel of the concept.</p>
      <div className="vs-chips">
        {STYLES.map((s) => (
          <button
            type="button"
            key={s}
            className={`vs-chip ${data.style === s ? "is-on" : ""}`}
            onClick={() => setData({ ...data, style: s })}
          >
            {s}
          </button>
        ))}
      </div>
      {errors.style ? <span className="vs-error">{errors.style}</span> : null}
      <Field label="Preferred brand colors (optional)">
        <input
          type="text"
          value={data.brandColors}
          onChange={(e) => setData({ ...data, brandColors: e.target.value })}
          placeholder="e.g. Forest green and warm cream"
        />
      </Field>
      <Field label="Existing website URL (optional)">
        <input
          type="url"
          value={data.websiteUrl}
          onChange={(e) => setData({ ...data, websiteUrl: e.target.value })}
          placeholder="https://"
        />
      </Field>
      <Field label="Logo or brand reference (optional)" hint="Uploads are not stored in this first release; describe or link instead.">
        <input type="file" disabled />
      </Field>
    </>
  );
}

function StepContact({ data, setData, errors }) {
  return (
    <>
      <Field label="Contact name" error={errors.contactName}>
        <input
          type="text"
          value={data.contactName}
          onChange={(e) => setData({ ...data, contactName: e.target.value })}
        />
      </Field>
      <Field label="Business email" error={errors.contactEmail}>
        <input
          type="email"
          value={data.contactEmail}
          onChange={(e) => setData({ ...data, contactEmail: e.target.value })}
        />
      </Field>
      <Field label="Phone / WhatsApp (optional)">
        <input
          type="tel"
          value={data.contactPhone}
          onChange={(e) => setData({ ...data, contactPhone: e.target.value })}
        />
      </Field>
      <label className="vs-consent">
        <input
          type="checkbox"
          checked={data.consent}
          onChange={(e) => setData({ ...data, consent: e.target.checked })}
        />
        <span>
          I consent to The Beakon contacting me about this request.{" "}
          <Link to="/contact">Privacy notice</Link>
        </span>
      </label>
      {errors.consent ? <span className="vs-error">{errors.consent}</span> : null}
    </>
  );
}

function Review({ data }) {
  const rows = [
    ["Business name", data.businessName],
    ["Business type", data.businessType === "Other" ? data.businessTypeOther : data.businessType],
    ["Description", data.businessDescription],
    ["Services", data.services.join(", ")],
    ["Goals", data.goals],
    ["Difficulties", data.painPoints],
    ["Customer actions", data.customerActions || "—"],
    ["Style", data.style],
    ["Brand colors", data.brandColors || "—"],
    ["Website URL", data.websiteUrl || "—"],
    ["Contact name", data.contactName],
    ["Email", data.contactEmail],
    ["Phone", data.contactPhone || "—"],
  ];
  return (
    <div className="vs-review">
      {rows.map(([k, v]) => (
        <div className="vs-review-row" key={k}>
          <span className="vs-review-key">{k}</span>
          <span className="vs-review-val">{v}</span>
        </div>
      ))}
    </div>
  );
}

function VisionStudioPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(emptyBrief);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const isReview = step === STEPS.length - 1;

  const tryAdvance = () => {
    const e = validate(step, data);
    setErrors(e);
    if (Object.keys(e).length === 0) {
      if (step < STEPS.length - 1) setStep(step + 1);
    }
  };

  const submit = () => {
    const e = validate(STEPS.length - 2, data);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    const ref = `VS-${Date.now().toString(36).toUpperCase()}`;
    const brief = { ...data, reference: ref, submittedAt: new Date().toISOString() };
    try {
      const existing = JSON.parse(localStorage.getItem("beakon-vs-submissions") || "[]");
      existing.push(brief);
      localStorage.setItem("beakon-vs-submissions", JSON.stringify(existing));
    } catch {
      /* ignore */
    }
    const subject = encodeURIComponent(`Vision Studio brief — ${data.businessName} (${ref})`);
    const body = encodeURIComponent(
      Object.entries(brief)
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
        .join("\n")
    );
    window.location.href = `mailto:hello@thebeakon.com?subject=${subject}&body=${body}`;
    navigate(`/vision-studio/preview`);
  };

  return (
    <section className="section-wrap vs-page">
      <div className="vs-intro">
        <span className="eyebrow">VISION STUDIO</span>
        <h1>Let's bring your business idea to life.</h1>
        <p>
          Tell us what you're trying to achieve. We'll create an initial visual concept to help
          you see what's possible.
        </p>
        <p className="vs-reassure">
          Your concept is an initial direction, not a commitment to purchase.
        </p>
      </div>

      <div className="vs-progress">
        {STEPS.map((s, i) => (
          <div key={s.key} className={`vs-progress-step ${i <= step ? "is-done" : ""} ${i === step ? "is-current" : ""}`}>
            <span className="vs-progress-dot">{i + 1}</span>
            <span className="vs-progress-label">{s.title}</span>
          </div>
        ))}
      </div>

      <div className="vs-card">
        <h2 className="vs-step-title">{STEPS[step].title}</h2>
        {step === 0 ? <StepBusiness data={data} setData={setData} errors={errors} /> : null}
        {step === 1 ? <StepServices data={data} setData={setData} errors={errors} /> : null}
        {step === 2 ? <StepGoals data={data} setData={setData} errors={errors} /> : null}
        {step === 3 ? <StepVisual data={data} setData={setData} errors={errors} /> : null}
        {step === 4 ? <StepContact data={data} setData={setData} errors={errors} /> : null}
        {isReview ? <Review data={data} /> : null}

        <div className="vs-actions">
          {step > 0 ? (
            <button type="button" className="button" onClick={() => setStep(step - 1)}>
              Back
            </button>
          ) : null}
          {!isReview ? (
            <button type="button" className="button button-gold" onClick={tryAdvance}>
              Continue
            </button>
          ) : (
            <button type="button" className="button button-gold" onClick={submit}>
              Create my concept
            </button>
          )}
        </div>
      </div>

      <p className="vs-note">
        Phase 1 foundation: structured brief capture. Concept generation and preview render in a
        later phase.
      </p>
    </section>
  );
}

function VisionStudioSuccess() {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get("ref") || "—";
  return (
    <section className="section-wrap vs-page">
      <div className="vs-intro">
        <span className="eyebrow">BRIEF RECEIVED</span>
        <h1>Thanks — your brief is in.</h1>
        <p>
          Reference <strong>{ref}</strong>. We'll review your request and follow up with an initial
          concept and a proposal. Your brief was also saved on this device.
        </p>
        <Link className="button button-gold" to="/vision-studio">
          Submit another brief
        </Link>
      </div>
    </section>
  );
}

function getLatestBrief() {
  try {
    const list = JSON.parse(localStorage.getItem("beakon-vs-submissions") || "[]");
    return list[list.length - 1] || null;
  } catch {
    return null;
  }
}

function serviceCardsFor(brief) {
  const industry = (brief.businessType || "").toLowerCase();
  if (industry.includes("clean")) {
    return [
      { title: "Home cleaning", body: "Regular upkeep for apartments and family homes." },
      { title: "Deep cleaning", body: "One-off intensive cleans for move-ins and events." },
      { title: "Office cleaning", body: "Scheduled cleaning for workspaces and shared areas." },
    ];
  }
  if (industry.includes("real estate") || industry.includes("property")) {
    return [
      { title: "Listings", body: "Browse available properties with clear details." },
      { title: "Enquiries", body: "Request a viewing or ask a question in one step." },
      { title: "Valuations", body: "Request a property valuation from the team." },
    ];
  }
  if (industry.includes("fitness") || industry.includes("wellness")) {
    return [
      { title: "Classes", body: "View the weekly schedule and book a slot." },
      { title: "Membership", body: "Compare plans and start a trial." },
      { title: "Coaching", body: "One-to-one sessions with certified trainers." },
    ];
  }
  return [
    { title: "Services", body: "A clear overview of what you offer." },
    { title: "Enquiry", body: "A simple way for customers to reach you." },
    { title: "Follow-up", body: "A clear next step after every enquiry." },
  ];
}

function VisionStudioPreview() {
  const [brief, setBrief] = useState(getLatestBrief());
  const [view, setView] = useState("desktop");

  useEffect(() => {
    setBrief(getLatestBrief());
  }, []);

  if (!brief) {
    return (
      <section className="section-wrap vs-page">
        <div className="vs-intro">
          <span className="eyebrow">NO BRIEF FOUND</span>
          <h1>Start with a brief first.</h1>
          <p>
            <Link to="/vision-studio">Create a brief</Link> to generate a concept.
          </p>
        </div>
      </section>
    );
  }

  const cards = serviceCardsFor(brief);
  const isMobile = view === "mobile";

  return (
    <section className="section-wrap vs-page">
      <div className="vs-intro">
        <span className="eyebrow">PRELIMINARY CONCEPT</span>
        <h1>Your Beakon concept — {brief.businessName}</h1>
        <p>
          {brief.requestedServices ? brief.requestedServices.join(", ") : brief.services.join(", ")} · {brief.style}
        </p>
        <p className="vs-reassure">
          This is an early visual direction generated from your brief. It is not a completed or
          production-ready deliverable.
        </p>
      </div>

      <div className="vs-preview-toolbar">
        <button
          type="button"
          className={`vs-chip ${view === "desktop" ? "is-on" : ""}`}
          onClick={() => setView("desktop")}
        >
          Desktop
        </button>
        <button
          type="button"
          className={`vs-chip ${view === "mobile" ? "is-on" : ""}`}
          onClick={() => setView("mobile")}
        >
          Mobile
        </button>
      </div>

      <div className={`vs-preview-frame ${isMobile ? "is-mobile" : ""}`}>
        <div className="vs-mock">
          <header className="vs-mock-header">
            <span className="vs-mock-brand">{brief.businessName}</span>
            <nav className="vs-mock-nav">
              <span>Home</span>
              <span>Services</span>
              <span>About</span>
              <span>Contact</span>
            </nav>
          </header>
          <section className="vs-mock-hero">
            <h2>{brief.goals || "A professional website that works for your business."}</h2>
            <p>
              {brief.businessDescription}
            </p>
            <button type="button" className="vs-mock-cta">Request a quote</button>
          </section>
          <section className="vs-mock-cards">
            {cards.map((c) => (
              <div className="vs-mock-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </section>
          <section className="vs-mock-trust">
            <p>
              Proposed wording — replace with verified credentials, testimonials and real results
              before launch.
            </p>
          </section>
          <section className="vs-mock-form">
            <h3>Request a quote (preview only)</h3>
            <p>This form does not submit a real enquiry.</p>
            <input type="text" placeholder="Your name" disabled />
            <input type="email" placeholder="Your email" disabled />
            <button type="button" disabled>Submit (disabled in preview)</button>
          </section>
        </div>
      </div>

      {brief.services.some((s) => /crm/i.test(s)) ? (
        <div className="vs-card" style={{ marginTop: 32 }}>
          <h2 className="vs-step-title">Proposed CRM pipeline (concept)</h2>
          <p style={{ color: "var(--muted, #a8b0c0)", lineHeight: 1.7 }}>
            Proposed configuration, not a live connected CRM account.
          </p>
          <div className="vs-pipeline">
            {["New enquiry", "Contacted", "Qualified", "Proposal sent", "Won", "Not proceeding"].map((s, i) => (
              <div className="vs-pipe-stage" key={s}>
                <span className="vs-pipe-num">{i + 1}</span>
                <span>{s}</span>
              </div>
            ))}
          </div>
          <p style={{ color: "var(--muted, #a8b0c0)", fontSize: 12, marginTop: 12 }}>
            Suggested contact fields: name, email, phone, source, service interest, status, follow-up date.
          </p>
        </div>
      ) : null}

      {brief.services.some((s) => /automation|integration/i.test(s)) ? (
        <div className="vs-card" style={{ marginTop: 32 }}>
          <h2 className="vs-step-title">Proposed workflow (concept)</h2>
          <div className="vs-workflow">
            {["Website enquiry form", "Create lead in CRM", "Notify team", "Send acknowledgement", "Assign follow-up task", "Human handoff if exception"].map((n, i, arr) => (
              <div className="vs-wf-node" key={n}>
                <span>{n}</span>
                {i < arr.length - 1 ? <span className="vs-wf-arrow">→</span> : null}
              </div>
            ))}
          </div>
          <p style={{ color: "var(--muted, #a8b0c0)", fontSize: 12, marginTop: 12 }}>
            Suggested messages are draft examples only. Real activation requires implementation and account access.
          </p>
        </div>
      ) : null}

      {brief.services.some((s) => /integration/i.test(s)) ? (
        <div className="vs-card" style={{ marginTop: 32 }}>
          <h2 className="vs-step-title">Website → CRM flow (concept)</h2>
          <p style={{ color: "var(--muted, #a8b0c0)", lineHeight: 1.7 }}>
            Website → enquiry form → CRM contact / opportunity → team notification → follow-up workflow.
            Conceptual parts are labelled; implementation, account access and third-party services are required for the real thing.
          </p>
        </div>
      ) : null}

      <div className="vs-card" style={{ marginTop: 32 }}>
        <h2 className="vs-step-title">Why this direction</h2>
        <p style={{ color: "var(--muted, #a8b0c0)", lineHeight: 1.7 }}>
          The concept responds to your stated goal: {brief.goals}. Services shown are a starting
          suggestion based on your business type and may need refinement. Assumptions are labelled.
        </p>
        <h2 className="vs-step-title" style={{ marginTop: 16 }}>Suggested next steps</h2>
        <ul style={{ color: "var(--muted, #a8b0c0)", lineHeight: 1.8, paddingLeft: 18 }}>
          <li>Confirm brand details, content and imagery.</li>
          <li>Define the full page set and functionality.</li>
          <li>Provide account access for any CRM or automation work.</li>
        </ul>
        <div className="vs-actions">
          <Link className="button button-gold" to="/contact">
            Request a full proposal
          </Link>
          <Link className="button" to="/vision-studio/success">
            View brief summary
          </Link>
        </div>
      </div>
    </section>
  );
}

export { VisionStudioPage, VisionStudioSuccess, VisionStudioPreview };
export default VisionStudioPage;