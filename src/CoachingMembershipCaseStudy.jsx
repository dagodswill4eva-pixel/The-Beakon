import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import "./midlife-case-study.css";
import "./coaching-membership-case-study.css";

const metaRows = [
  [
    "Project",
    "Paid membership, checkout and client onboarding for a 90-day coaching programme",
  ],
  [
    "Status",
    "Client engagement — scope, build plan and test set",
  ],
  [
    "What I did",
    "Checkout configuration, onboarding structure, automation logic and QA scenarios",
  ],
  [
    "Built with",
    "Circle.so · Stripe · Rewardful · WordPress · Zapier/Make",
  ],
];

const stats = [
  ["150+", "Active clients"],
  ["2", "Checkout options"],
  ["7", "Test scenarios"],
  ["90", "Day programme"],
];

const problems = [
  {
    number: "01",
    title: "Enrolment needed a person",
    body: "Every new client needed someone from the team before they could get into the community. A hundred and fifty clients and an entrance that still ran on admin.",
  },
  {
    number: "02",
    title: "Payment terms were set by hand",
    body: "Some clients paid in three instalments, some paid monthly. Each arrangement had to be configured manually, and each one was a chance to get the access wrong.",
  },
  {
    number: "03",
    title: "Onboarding changed every time",
    body: "Some joiners got a clear first day. Others got a link and whatever someone had time to send. The programme was consistent; the start was not.",
  },
  {
    number: "04",
    title: "The edges had no route",
    body: "A failed card, a refund, a cancellation, a client finishing on day 91. None of those had a defined path, so each one became a manual decision made under pressure.",
  },
];

const approach = [
  {
    number: "01",
    title: "Automate the whole entrance",
    body: "Agreement, payment and community access happen in one checkout. A client accepts the membership terms, pays, and lands in the right space without anyone from the team touching it.",
  },
  {
    number: "02",
    title: "Give every joiner the same first day",
    body: "One Start Here space, one checklist, one welcome video and a standing orientation session. The path from joining to first session stops depending on who joins in which week.",
  },
  {
    number: "03",
    title: "Plan the endings before they happen",
    body: "Failed payments, renewals, step-downs and day 91 each get a route written in advance. The system decides; a person only gets involved when something falls outside it.",
  },
];

const journey = [
  [
    "Enquire",
    "Landing page, referral or affiliate link",
  ],
  [
    "Enrol and pay",
    "Agreement, Stripe checkout, instant access",
  ],
  [
    "Begin",
    "Start Here, checklist, cohort group",
  ],
];

const buildSteps = [
  {
    number: "A",
    title: "Payment and checkout",
    body: "Two options configured through the client's Stripe account and Circle checkout: three monthly payments that end automatically after the third, or a single monthly rate. Both are tested end to end so payment success and community access agree.",
  },
  {
    number: "B",
    title: "Membership agreement",
    body: "The agreement is uploaded into the Circle checkout acceptance step. A new member cannot complete enrolment without accepting it, so the terms are signed before the first payment rather than chased afterwards.",
  },
  {
    number: "C",
    title: "Automated onboarding",
    body: "A Start Here space holding a personalised welcome, a welcome email, a new-member checklist, a welcome video, navigation instructions and a recurring orientation session. Every client knows what to do immediately after joining.",
  },
  {
    number: "D",
    title: "Private groups and access",
    body: "Private weekly process groups, one per cohort, with an access-management process that places new members in the right one. Where the existing Circle plan and available integrations support it, the assignment is automated rather than done by hand.",
  },
  {
    number: "E",
    title: "Failed payment management",
    body: "A recovery workflow covering automatic retries, failed-payment notices, grace periods and clear messaging to the member, with access restricted or reinstated according to payment status.",
  },
  {
    number: "F",
    title: "End of the 90 days",
    body: "A membership lifecycle for the end of the programme, with separate pathways for completion, renewal offers, step-down membership, and cancellation with the access changes that follow.",
  },
  {
    number: "G",
    title: "Affiliate tracking",
    body: "Rewardful connected to the WordPress landing page and the Circle checkout, with referral attribution configured and tested so an eligible referral is recorded through the whole enrolment journey.",
  },
];

const testScenarios = [
  ["New member signup", "Enrolment completes and access opens"],
  ["Successful payment", "Payment records and membership activates"],
  ["Failed card", "Retry runs and the member is notified"],
  ["Refund", "Payment and access are handled consistently"],
  ["Cancellation", "Subscription and access change correctly"],
  ["Affiliate referral", "Referral attribution is recorded"],
  ["Group assignment", "Member lands in the correct private group"],
];

const timeline = [
  {
    number: "W1",
    title: "Core implementation",
    body: "Community audit, Stripe configuration, checkout, agreement integration, onboarding structure, private groups and the first automation pass.",
  },
  {
    number: "W2",
    title: "Testing and refinement",
    body: "Payment tests, failed-payment scenarios, refund and cancellation tests, affiliate validation, access and onboarding checks, final adjustments.",
  },
  {
    number: "L",
    title: "Launch — 21 December",
    body: "Production deployment, a staff walkthrough, and written documentation handed over at the point of go-live.",
  },
  {
    number: "J",
    title: "January — post-launch",
    body: "Support through CRM integration, workflow adjustments, troubleshooting and optimisation once real enrolments are running.",
  },
];

const deliverables = [
  "Two functional Circle checkout options",
  "Stripe payment integration",
  "Membership agreement acceptance workflow",
  "Automated Start Here onboarding experience",
  "Private weekly process groups",
  "Payment failure and recovery workflows",
  "90-day membership lifecycle structure",
  "Renewal and step-down pathways",
  "Rewardful affiliate tracking integration",
  "End-to-end testing documentation",
  "Written staff operating guide",
  "30-minute staff training session",
];

const impact = [
  {
    tone: "t1",
    tag: "Designed for",
    heading: "What the build is meant to remove",
    items: [
      "Manual enrolment and the admin behind it",
      "An onboarding experience that varies by week",
      "Group access assigned one client at a time",
      "Payment problems surfacing only when a client complains",
      "Referrals that cannot be traced to a checkout",
      "Day 91 arriving with no agreed next step",
    ],
  },
  {
    tone: "t3",
    tag: "Not measured",
    heading: "What this page does not claim",
    items: [
      "No revenue, retention or completion figures",
      "No before-and-after performance numbers",
      "No testimonial from the client",
      "The client is unnamed and the programme is described, not branded",
    ],
  },
  {
    tone: "t4",
    tag: "Already theirs",
    heading: "What the client brings",
    items: [
      "An established Circle.so community on the Professional plan",
      "A Stripe account for payment collection",
      "A WordPress landing page and the Rewardful account",
      "The membership agreement and the coaching content",
    ],
  },
];

const moreWork = [
  {
    slug: "flowpilot-ai",
    av: "FP",
    cat: "CRM",
    title: "FlowPilot AI",
    blurb:
      "An AI CRM workspace where six lead sources land in one record.",
  },
  {
    slug: "midlife-wellness-alliance",
    av: "MW",
    cat: "Website",
    title: "Midlife Wellness Alliance",
    blurb:
      "A verified provider directory and webinar registration system.",
  },
  {
    slug: "bandit-transfers",
    av: "BT",
    cat: "Website",
    title: "Bandit Transfers",
    blurb: "A booking flow that stops losing enquiries.",
  },
];

function Frame({ url, children }) {
  return (
    <div className="mlw-frame">
      <div className="mlw-bar">
        <i />
        <i />
        <i />
        <span className="mlw-url">{url}</span>
      </div>
      <div className="mlw-screen">{children}</div>
    </div>
  );
}

function CheckoutMock() {
  return (
    <Frame url="Checkout · step 2 of 3">
      <div className="csm-checkout">
        <div className="csm-co-head">
          <div>
            <b>90-Day Coaching Programme</b>
            <i>Membership enrolment</i>
          </div>
          <span className="csm-chip">Circle</span>
        </div>

        <div className="csm-plans">
          <div className="csm-plan is-on">
            <span className="csm-plan-tag">Instalments</span>
            <b>$499</b>
            <i>per month · 3 payments</i>
            <em>Ends automatically after the third</em>
          </div>
          <div className="csm-plan">
            <span className="csm-plan-tag">Monthly</span>
            <b>$1,000</b>
            <i>per month</i>
            <em>Billed until cancelled</em>
          </div>
        </div>

        <div className="csm-agree">
          <span className="csm-box" />
          <div>
            <b>Membership agreement</b>
            <i>Accept to continue — required before payment</i>
          </div>
        </div>

        <div className="csm-pay">Complete enrolment</div>
        <p className="csm-co-foot">Stripe · payment collected on enrolment</p>
      </div>
    </Frame>
  );
}

function OnboardingMock() {
  return (
    <Frame url="Start Here">
      <div className="csm-start">
        <div className="csm-start-head">
          <div>
            <b>Start Here</b>
            <i>Same first day, every joiner</i>
          </div>
          <span className="csm-chip is-quiet">Welcome</span>
        </div>

        <div className="csm-tasks">
          {[
            ["Welcome message", "personalised to the client"],
            ["Welcome email", "sent on enrolment"],
            ["New-member checklist", "five steps"],
            ["Welcome video", "in the space"],
            ["How to navigate", "guide posted"],
          ].map(([title, meta]) => (
            <div className="csm-task" key={title}>
              <span className="csm-check">
                <Check size={9} strokeWidth={3} />
              </span>
              <div>
                <b>{title}</b>
                <i>{meta}</i>
              </div>
            </div>
          ))}
        </div>

        <div className="csm-session">
          <span className="csm-dot" />
          <div>
            <b>Orientation — recurring</b>
            <i>New clients attend before their first session</i>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function RecoveryMock() {
  return (
    <Frame url="Billing · recovery">
      <div className="csm-recover">
        <div className="csm-rec-head">
          <div>
            <b>Payment failed</b>
            <i>Cohort 12 · card declined</i>
          </div>
          <span className="csm-chip is-warn">Grace period</span>
        </div>

        <div className="csm-rec-steps">
          {[
            ["Retry", "Automatic retry on the next billing date"],
            ["Notify", "Member told what happened and what to do"],
            ["Grace", "Access held for a defined window"],
            ["Resolve", "Access reinstated, or restricted"],
          ].map(([title, meta], index) => (
            <div
              className={`csm-rec-step${index === 3 ? " is-last" : ""}`}
              key={title}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <b>{title}</b>
                <i>{meta}</i>
              </div>
            </div>
          ))}
        </div>

        <p className="csm-rec-foot">
          The same route covers refunds, cancellations and day 91
        </p>
      </div>
    </Frame>
  );
}

function LifecycleMock() {
  return (
    <Frame url="Day 91 · pathways">
      <div className="csm-life">
        <div className="csm-life-head">
          <div>
            <b>Programme complete</b>
            <i>Four agreed pathways</i>
          </div>
          <span className="csm-chip is-quiet">Membership</span>
        </div>

        <div className="csm-life-grid">
          {[
            ["Completion", "Access closed, record closed"],
            ["Renewal", "Offer sent before day 91"],
            ["Step-down", "Lower rate, lighter access"],
            ["Cancellation", "Access changes applied"],
          ].map(([title, meta]) => (
            <div className="csm-life-card" key={title}>
              <b>{title}</b>
              <i>{meta}</i>
            </div>
          ))}
        </div>

        <div className="csm-life-foot">
          <span>Chosen once, in advance — not decided per client</span>
        </div>
      </div>
    </Frame>
  );
}

export default function CoachingMembershipCaseStudy() {
  return (
    <div className="mlw csm">
      <section className="mlw-hero">
        <div className="mlw-wrap">
          <div className="mlw-hero-grid">
            <div>
              <span className="mlw-eb">Case study · Circle.so and Stripe</span>

              <h1>
                One entrance, and <em>no admin</em> behind it.
              </h1>

              <p className="mlw-lede">
                A coaching business runs a virtual 90-day programme for men
                with more than 150 active clients — and every new one still
                needed someone from the team before they could get in. This
                project rebuilt the entrance: agreement, payment, onboarding
                and group access in a single automated journey.
              </p>

              <div className="mlw-actions">
                <a className="closing-booking-link" href="#the-work">
                  See the build <ArrowRight size={14} />
                </a>
                <Link className="closing-booking-link" to="/contact">
                  Talk about your own enrolment <ArrowRight size={14} />
                </Link>
              </div>

              <p className="mlw-note">
                A client engagement, published as a scope and build plan.
                The client is unnamed and the programme is described rather
                than branded. No revenue, retention or measured result is
                claimed — the impact below is what the build is designed to
                remove, not what it has been measured to remove.
              </p>
            </div>

            <div className="mlw-hero-art">
              <CheckoutMock />
            </div>
          </div>

          <div className="mlw-metarow">
            {metaRows.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mlw-band">
        <div className="mlw-wrap">
          {stats.map(([value, label]) => (
            <div key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mlw-section">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">The challenge</span>
            <h2>
              A community that had outgrown its <em>door</em>
            </h2>
            <p className="mlw-intro">
              The community was already working. What was not working was
              everything around it — the enrolment, the payment terms, the
              first day, and every moment at the edge of the programme.
            </p>
          </div>
          <div className="mlw-cards is-four">
            {problems.map((problem) => (
              <div className="mlw-card" key={problem.number}>
                <span className="mlw-num">{problem.number}</span>
                <h3>{problem.title}</h3>
                <p>{problem.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mlw-section is-panel">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">The approach</span>
            <h2>
              Remove the <em>person</em> from the middle
            </h2>
            <p className="mlw-intro">
              Three decisions shaped the build. None of them is about the
              coaching — all of them are about what happens between a client
              deciding to join and their first session.
            </p>
          </div>

          <div className="mlw-steps">
            {approach.map((step) => (
              <div className="mlw-step" key={step.number}>
                <span className="mlw-num">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mlw-flow">
            <span className="mlw-flow-label">
              The path every client takes
            </span>
            <div className="mlw-flow-row">
              {journey.map(([title, body], index) => (
                <div
                  className={`mlw-flow-node${index === 1 ? " is-key" : ""}`}
                  key={title}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <b>{title}</b>
                  <i>{body}</i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mlw-section">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">The build</span>
            <h2>
              Seven parts, one <em>journey</em>
            </h2>
            <p className="mlw-intro">
              Enrolment, payment, onboarding and community management are
              usually treated as separate jobs. Here they are wired into one
              sequence, so nothing depends on someone remembering.
            </p>
          </div>

          <div className="mlw-steps">
            {buildSteps.map((step) => (
              <div className="mlw-step" key={step.number}>
                <span className="mlw-num">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mlw-section is-panel" id="the-work">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">The screens</span>
            <h2>
              What the client <em>sees</em>
            </h2>
            <p className="mlw-intro">
              Diagrams of the four surfaces a client meets — the checkout,
              the first day, a failed payment and the end of the programme.
              Drawn to explain the flow, not copies of a live community.
            </p>
          </div>

          <div className="mlw-shots">
            <figure className="mlw-shot">
              <OnboardingMock />
              <figcaption>
                <b>01</b>
                <span>
                  Start Here. One checklist, one video and a standing
                  orientation, so the first day does not depend on who
                  joins in which week.
                </span>
              </figcaption>
            </figure>

            <figure className="mlw-shot">
              <RecoveryMock />
              <figcaption>
                <b>02</b>
                <span>
                  Recovery. A declined card runs a fixed route — retry,
                  notify, grace, resolve — instead of becoming a manual
                  decision.
                </span>
              </figcaption>
            </figure>

            <figure className="mlw-shot is-wide">
              <LifecycleMock />
              <figcaption>
                <b>03</b>
                <span>
                  Day 91. Completion, renewal, step-down and cancellation
                  are agreed before the programme starts, so finishing does
                  not turn into an open conversation.
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="mlw-section">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">Testing</span>
            <h2>
              Seven scenarios, run with <em>real</em> transactions
            </h2>
            <p className="mlw-intro">
              Before launch the whole chain is tested with controlled
              transactions, not a walkthrough. A scenario that fails does
              not go live.
            </p>
          </div>

          <div className="csm-tests">
            <div className="csm-test is-head">
              <span>Scenario</span>
              <span>Expected result</span>
            </div>
            {testScenarios.map(([scenario, result]) => (
              <div className="csm-test" key={scenario}>
                <span>{scenario}</span>
                <b>{result}</b>
              </div>
            ))}
          </div>

          <p className="mlw-note" style={{ marginTop: 28, marginBottom: 0 }}>
            Testing also covers the welcome email, the onboarding checklist,
            the orientation session and the agreement acceptance — the parts
            a payment test on its own would never reach.
          </p>
        </div>
      </section>

      <section className="mlw-section is-panel">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">Timeline</span>
            <h2>
              Two weeks to build, one week to <em>prove</em> it
            </h2>
          </div>

          <div className="mlw-cards is-four">
            {timeline.map((phase) => (
              <div className="mlw-card" key={phase.number}>
                <span className="mlw-num">{phase.number}</span>
                <h3>{phase.title}</h3>
                <p>{phase.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mlw-section">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">Deliverables</span>
            <h2>
              What is <em>handed over</em>
            </h2>
          </div>

          <div className="csm-deliverables">
            {deliverables.map((item) => (
              <div className="csm-item" key={item}>
                <span className="csm-check">
                  <Check size={11} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mlw-section is-panel">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">The honest part</span>
            <h2>
              What is designed, and what is <em>not</em> measured
            </h2>
            <p className="mlw-intro">
              This page describes a build plan. The difference between what
              a system is meant to remove and what it has been shown to
              remove is the whole point of saying it.
            </p>
          </div>

          <div className="mlw-results">
            {impact.map((block) => (
              <div className="mlw-rblk" key={block.heading}>
                <span className={`mlw-tag ${block.tone}`}>{block.tag}</span>
                <h3>{block.heading}</h3>
                <ul>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mlw-section">
        <div className="mlw-wrap">
          <div className="mlw-section-head">
            <span className="mlw-eb">More work</span>
            <h2>
              Other builds, same <em>approach</em>
            </h2>
          </div>

          <div className="mlw-morework">
            {moreWork.map((item) => (
              <Link
                className="mlw-workcard"
                key={item.slug}
                to={`/work/${item.slug}`}
              >
                <span className="av">{item.av}</span>
                <span className="cat">{item.cat}</span>
                <b>{item.title}</b>
                <p>{item.blurb}</p>
                <span className="go">
                  View case study <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mlw-cta">
        <div className="mlw-wrap">
          <h2>Does your enrolment still need someone to finish it?</h2>
          <p>
            If a client has to wait on an admin step before they can start,
            that is the part worth automating first. Tell me how your
            onboarding runs today.
          </p>
          <div className="mlw-cta-actions">
            <Link className="button" to="/contact">
              Start a conversation <ArrowUpRight size={16} />
            </Link>
            <Link className="closing-booking-link" to="/services">
              See the services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}