// Insights content.
// Article copy lives here, separate from the page components, so it can be
// updated or extended without touching layout code.
//
// Images: each article carries a `cover` ({ src, alt, caption, width,
// height }). Covers are bright editorial SVG illustrations designed for
// this blog, in src/assets/insights/, imported below so they ship with
// the code. No statement overlay: the cover is clean artwork and the
// article title sits beside or below it, like a normal blog.

import coverWhatHappensAfterANurseryEnquiry from "./assets/insights/what-happens-after-a-nursery-enquiry.svg";
import coverChoosingACrmForASmallBusiness from "./assets/insights/choosing-a-crm-for-a-small-business.svg";
import coverWhyServiceBusinessesLoseLeads from "./assets/insights/why-service-businesses-lose-leads.svg";
import coverWhatHappensAfterAWebsiteEnquiry from "./assets/insights/what-happens-after-a-website-enquiry.svg";
import coverCrmAutomationForCleaningCompanies from "./assets/insights/crm-automation-for-cleaning-companies.svg";
import coverManagingRealEstateEnquiries from "./assets/insights/managing-real-estate-enquiries.svg";
import coverAutomatingGymTrialBookings from "./assets/insights/automating-gym-trial-bookings.svg";
import coverWhyBusinessesNeedAFollowUpSystem from "./assets/insights/why-businesses-need-a-follow-up-system.svg";
import coverWebsiteRedesignMistakes from "./assets/insights/website-redesign-mistakes.svg";
import coverHowToConnectAWebsiteToACrm from "./assets/insights/how-to-connect-a-website-to-a-crm.svg";
import coverWhyCoachingMembershipsNeedASystem from "./assets/insights/why-coaching-memberships-need-a-system.svg";

export const insightCategories = [
  {
    slug: "industry-insights",
    name: "Industry Insights",
    blurb: "Challenges and opportunities in specific industries.",
  },
  {
    slug: "crm-automation",
    name: "CRM & Automation",
    blurb: "Lead management, workflows, follow-ups and business processes.",
  },
  {
    slug: "website-experience",
    name: "Website & Digital Experience",
    blurb: "Website design, redesign, customer journeys and enquiry experiences.",
  },
  {
    slug: "growth-systems",
    name: "Business Growth Systems",
    blurb: "Practical ways to improve how your business operates digitally.",
  },
];

export function getCategory(slug) {
  return insightCategories.find((category) => category.slug === slug) || null;
}

const articles = [
  {
    slug: "what-happens-after-a-nursery-enquiry",
    title: "What should happen after a parent asks about a nursery place",
    category: "industry-insights",
    excerpt:
      "A parent comparing nurseries is not waiting for a brochure. They are waiting to hear from someone. The settings that fill their rooms answer in the first hour, offer a real visit time, and follow up once with a clear question.",
    published: "2026-12-01",
    cover: {
      src: coverWhatHappensAfterANurseryEnquiry,
      alt: "Bright editorial illustration of a gold sun over nursery building blocks on a cream background.",
      caption:
        "A parent decides more in the first hour than in the first visit.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "A parent looking for a nursery place does not browse the way someone shops for shoes. They enquire from a phone, in a gap between meetings or while a baby sleeps on them. They have two or three other settings open in other tabs.",
      },
      {
        type: "p",
        text: "By the time they send the form, they are already deciding. What they are deciding on is not the garden or the sensory room they have not seen yet. It is whether this place feels like it noticed them.",
      },
      { type: "h2", text: "The enquiry is the decision, not the paperwork" },
      {
        type: "p",
        text: "Most settings treat the enquiry form as an admin record. Name, date of birth, requested start date. It goes into an inbox and gets answered when someone has a quiet hour. The parent meanwhile hears from the setting down the road.",
      },
      {
        type: "p",
        text: "None of that is about the quality of care. It is about the route between the form and the person who answers it. That route is either designed or accidental, and most of the time it is accidental.",
      },
      { type: "h2", text: "What the first reply has to contain" },
      {
        type: "p",
        text: "Three things. Everything else can wait until the visit.",
      },
      {
        type: "ul",
        items: [
          "A named person, and the fact that they have read what the parent actually wrote",
          "A real time for a visit, with slots to choose from, not we will be in touch",
          "A plain sentence on what happens next: a visit, a meeting, an offer, or a waiting list",
        ],
      },
      {
        type: "p",
        text: "That last one matters more than setting owners expect. A parent who is told honestly that there is no place until September, and offered a visit anyway, stays in contact. A parent who is told nothing goes quiet, and does not come back.",
      },
      { type: "h2", text: "When there is no place, say so quickly" },
      {
        type: "p",
        text: "A waiting list is a queue of families who trusted you with a date. It only works if it is dated and reviewed. Every entry should carry the date it was added, the start date the family wanted, and the last time anyone spoke to them.",
      },
      {
        type: "p",
        text: "A monthly pass over that list is enough. Some families will have found somewhere else and will tell you, which is useful. Some will still be waiting and will be relieved to hear from you at all.",
      },
      { type: "h2", text: "The visit decides it" },
      {
        type: "p",
        text: "Most parents make the decision during the visit, or in the car on the way home. The visit is not a tour of the building. It is the only hour in which a family gets to test whether their child would be all right here.",
      },
      {
        type: "ul",
        items: [
          "Show the room the child would actually be in, at the time of day they would be in it",
          "Name the key person, and let that person speak for their own room",
          "Answer the unglamorous questions directly: food, naps, illness, nappies, pick-up, and who covers when a staff member is away",
          "End with a specific next step that has a date attached to it",
        ],
      },
      {
        type: "p",
        text: "The last point is the one most visits miss. A warm goodbye with no date leaves the parent to chase you, and most will not. Saying we can hold a place until Friday turns a good feeling into something a family can act on.",
      },
      { type: "h2", text: "One follow-up, then a light touch" },
      {
        type: "p",
        text: "If the parent leaves without deciding, one message two days later is enough, and it should ask a question rather than chase. Are you still considering us for January is a question. Just checking in is noise.",
      },
      {
        type: "p",
        text: "After that, one short message a fortnight while they decide, and stop the moment they ask you to. Families are managing work, sleep and a move all at once. Being chased is a reason to choose somewhere else, not a reason to say yes.",
      },
      { type: "h2", text: "The paperwork should not be the second obstacle" },
      {
        type: "p",
        text: "The hardest part of the journey is often after the yes. A family decides, then waits three days for a registration pack, then rings twice to ask what to bring. Enthusiasm has a short life.",
      },
      {
        type: "p",
        text: "Send the pack in the same thread as the offer, with the deadline written into it and one named person to send it back to. The child's first day should be the next thing the family thinks about, not the forms.",
      },
      { type: "h2", text: "What to count each month" },
      {
        type: "p",
        text: "Six numbers, taken from the same place every month, will tell you more than any review of your website copy.",
      },
      {
        type: "ul",
        items: [
          "Enquiries, and how many were answered the same working day",
          "Visits booked, and visits that actually happened",
          "Places offered, and places taken",
          "The reason each family gave for going elsewhere, written in their own words",
        ],
      },
      {
        type: "p",
        text: "That last line is the most useful. Read the reasons together once a month. They will point at the speed of the reply, the honesty about availability, or something a staff member said on the visit. Almost never at the fee.",
      },
      {
        type: "callout",
        title: "The reply is the first visit",
        text: "Before a parent has met anyone, the speed and tone of your first reply is their only evidence of how the setting treats people. It deserves as much attention as the room itself.",
      },
      {
        type: "p",
        text: "None of this needs a bigger team. It needs one decision about who answers, one template for the first reply, and one follow-up that runs whether or not anyone remembered to send it.",
      },
      {
        type: "p",
        text: "You already know how to look after children. This is only about making sure a family can see that before they walk through the door.",
      },
    ],
    related: [
      "why-service-businesses-lose-leads",
      "how-to-connect-a-website-to-a-crm",
    ],
    cta: {
      text: "If enquiries and visits are handled by whoever is free, the route is accidental. Fixing that is a short piece of work, and probably the cheapest thing you will do this year.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/industries/early-education",
      industryLabel: "See the early education page",
    },
  },
  {
    slug: "choosing-a-crm-for-a-small-business",
    title: "How to choose a CRM when the business is small",
    category: "crm-automation",
    excerpt:
      "Most small businesses buy more CRM than they will ever use, then quietly stop using it. The right system is the smallest one that keeps every enquiry owned and followed up.",
    published: "2026-11-30",
    cover: {
      src: coverChoosingACrmForASmallBusiness,
      alt: "Bright editorial illustration of connected CRM nodes on a pale blue background.",
      caption:
        "A CRM does not decide anything. It keeps the record of what you decided.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "At some point every small service business has the same thought: the enquiries are slipping, so we need a CRM. It is the right instinct attached to the wrong assumption.",
      },
      {
        type: "p",
        text: "Software does not follow up. It does not decide what happens to a quote on day three, or notice that an enquiry has been sitting untouched since Friday. It holds the record of those decisions. Someone still has to make them, once, and then let the system carry them out.",
      },
      {
        type: "p",
        text: "That is why so many small businesses buy a capable system and abandon it within two months. The tool was fine. The decisions were never made, so the tool had nothing to do.",
      },
      { type: "h2", text: "What a CRM has to do before anything else" },
      {
        type: "p",
        text: "Ignore the feature list for a moment. Whatever you choose has to do five things, or the rest does not matter.",
      },
      {
        type: "ul",
        items: [
          "Hold one record per enquiry, not one email thread per enquiry",
          "Give each record an owner, a named person, not a shared inbox",
          "Hold a next action with a date, so nothing depends on someone remembering",
          "Record where the enquiry came from, so you can tell what is working",
          "Show every open enquiry in one view that works on a phone",
        ],
      },
      {
        type: "p",
        text: "If a system cannot do those five things simply, it is the wrong system, however impressive the rest of it looks.",
      },
      { type: "h2", text: "The features that sell software and do not help you" },
      {
        type: "p",
        text: "Most CRMs are built for sales teams of thirty people with a manager watching a dashboard. A service business of three people does not need that, and will not maintain it.",
      },
      {
        type: "ul",
        items: [
          "Eight-stage pipelines copied from a software sales team, when your business has four real stages",
          "Dashboards nobody opens after the first week",
          "Scoring and lead grades that only make sense with hundreds of enquiries a month",
          "Forty integrations, of which you will use one",
          "Custom fields added in the first month that nobody fills in by the third",
        ],
      },
      {
        type: "p",
        text: "Every feature is something a person has to keep alive. Small teams do not lose to missing features. They lose to maintenance they did not budget attention for.",
      },
      { type: "h2", text: "Buy for the person who will actually use it" },
      {
        type: "p",
        text: "In most small businesses that is one or two people, usually the same people who are on site, on the phone and doing the quotes. The system has to fit into the gaps between those things.",
      },
      {
        type: "p",
        text: "That means it has to open fast on a phone, show a list of open enquiries, and let someone log a call in a few seconds. If using it feels like paperwork, it will be skipped on the busy days, and the busy days are exactly when it matters.",
      },
      { type: "h3", text: "The thirty-second test" },
      {
        type: "p",
        text: "Before you pay for anything, put your last twenty enquiries into the free trial. Then pick one at random and ask three questions: where does this stand, who owns it, and what happens next?",
      },
      {
        type: "p",
        text: "If you cannot answer all three in under thirty seconds, on a phone, the tool is too complicated for the way you work. Try the next one. This test will save you more money than any comparison article.",
      },
      { type: "h2", text: "Start with new enquiries, not old ones" },
      {
        type: "p",
        text: "Migration is where most CRM projects die. Someone decides to move three years of history before switching the system on, the project takes months, and the business keeps running on the old inbox in the meantime.",
      },
      {
        type: "p",
        text: "Do the opposite. Switch on for enquiries that arrive from today. Then bring across only what is still live: open quotes, unanswered enquiries, anything with money attached. The rest is history. It belongs in an archive, not in the system you use every day.",
      },
      {
        type: "callout",
        title: "The first month matters more than the setup",
        text: "A perfect setup nobody uses is worse than a rough setup with a weekly habit. Put ten minutes in the calendar every Monday to look at every open enquiry. That habit is what keeps the system honest.",
      },
      { type: "h2", text: "The failure that looks like a bad tool" },
      {
        type: "p",
        text: "Six weeks in, nobody opens it. It is tempting to blame the software and start shopping again. Almost always the cause is simpler: no one owned it, and no one decided what should happen to an enquiry that goes quiet.",
      },
      {
        type: "p",
        text: "Three decisions prevent that. Name one person who owns the system, even if everyone uses it. Set a rule for how long an enquiry can sit without a next action. And review the open list once a week, out loud, together.",
      },
      { type: "h2", text: "What a small business actually needs" },
      {
        type: "p",
        text: "A short list of stages. One owner per enquiry. One screen that shows what is open. An automatic first reply so nobody waits. A reminder that arrives whether or not anyone remembered to set it.",
      },
      {
        type: "p",
        text: "That is a small system. It will feel almost too simple next to the demos. Good. The businesses that keep their system running are not the ones with the most features. They are the ones where the system asks almost nothing of the people using it.",
      },
      {
        type: "p",
        text: "So the question is not which CRM is best. It is which decisions you are willing to make once, so the system can carry them out every day after that. Choose the smallest tool that makes those decisions, and everyone will use it.",
      },
    ],
    related: [
      "why-businesses-need-a-follow-up-system",
      "how-to-connect-a-website-to-a-crm",
    ],
    cta: {
      text: "The software is the smallest part of this. If you want the decisions and the setup sorted before you buy anything, that is the work worth doing first.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/work",
      industryLabel: "Look at the work",
    },
  },
  {
    slug: "why-service-businesses-lose-leads",
    title: "Why service businesses lose leads before they ever speak to anyone",
    category: "growth-systems",
    excerpt:
      "Most lost leads do not go to a competitor because of price. They go because nobody replied, or because the reply arrived after the decision was already made.",
    published: "2026-11-27",
    cover: {
      src: coverWhyServiceBusinessesLoseLeads,
      alt: "Bright editorial illustration of a funnel catching enquiry dots on a cream background.",
      caption:
        "The enquiries were never the problem. The route between the form and the person who answers it is.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "When a business says it needs more leads, the problem is usually not leads. It is what happens to the ones that already arrived.",
      },
      {
        type: "p",
        text: "A person fills in your form on a Tuesday evening. They are interested enough to type their name, their number and a sentence about what they need. That is not a small thing. It is the moment they chose you over the four other tabs they had open.",
      },
      {
        type: "p",
        text: "Then nothing happens for two days. By the time someone replies, they have spoken to somebody else. Nobody lied to them. Nobody was rude. The lead simply fell into the gap between the website and the person who was supposed to act on it.",
      },
      { type: "h2", text: "The lead did not disappear. It was never picked up." },
      {
        type: "p",
        text: "Most enquiries do not get lost because a business does not care. They get lost because the route from enquiry to reply has a weak point, and nobody owns that weak point.",
      },
      {
        type: "ul",
        items: [
          "The form sends an email to an inbox that three people share, and each assumes somebody else has it.",
          "The enquiry lands in a folder nobody opens on a phone, and most enquiries arrive outside working hours.",
          "It arrives while everyone is on site or with a customer, which is exactly when enquiries tend to arrive.",
          "Someone replies, the person does not answer, and the follow-up that was meant to happen on Thursday never does.",
        ],
      },
      {
        type: "p",
        text: "Each of these is small. Together they mean a real proportion of the people who chose you never hear back properly, and the money you spent getting them there buys nothing.",
      },
      { type: "h2", text: "Speed is not the whole story, but it is the first half" },
      {
        type: "p",
        text: "People enquiring about a service are usually enquiring with more than one provider. Their decision is being formed in the hours after they send that form, whether or not you are in the room.",
      },
      {
        type: "p",
        text: "A reply in ten minutes does something a reply in two days cannot. It catches the person while they still remember why they were interested. It answers the question they were actually asking. It makes the next step easy rather than a chore.",
      },
      {
        type: "p",
        text: "This does not mean you have to be available at all hours. It means the first response should not depend on a human being free at the right moment.",
      },
      { type: "h2", text: "Run this test on your own business" },
      {
        type: "p",
        text: "Send an enquiry through your own website, using a personal email address and a phone you can check. Do it at eight in the evening, the way a real customer would.",
      },
      {
        type: "ol",
        items: [
          "Note the time you sent it.",
          "Note when the first reply arrives, and which channel it arrives on.",
          "Read the reply. Does it answer what you asked, or does it only acknowledge that you exist?",
          "Note whether anyone follows up if you do not respond.",
          "Repeat next week with a different question and see whether the experience is the same.",
        ],
      },
      {
        type: "p",
        text: "Most owners who run this test find one of three things: the reply never came, the reply came from a person who did not know what to do with it, or the reply came but nothing followed. All three are fixable, and none of them require new staff.",
      },
      { type: "h2", text: "Four fixes that do not need a big budget" },
      {
        type: "h3",
        text: "1. Give every enquiry one home",
      },
      {
        type: "p",
        text: "Not an inbox. A list. Every enquiry should exist as a record with a status, an owner and a next action. If two people can look at the same enquiry and give different answers about where it stands, you do not have a system yet.",
      },
      {
        type: "h3",
        text: "2. Send the first reply automatically",
      },
      {
        type: "p",
        text: "The first message should go out within a minute, every time, including at night and at weekends. It should tell the person what happens next, how long it takes, and what you need from them. A good automatic reply is not a robot pretending to be a person. It is a clear receipt that says: we have this, here is the next step.",
      },
      {
        type: "h3",
        text: "3. Make the second contact a rule, not a hope",
      },
      {
        type: "p",
        text: "Most enquiries that go quiet are not rejections. They are people who got busy. A follow-up two days later and again after a week recovers a share of them, but only if it is scheduled rather than remembered. The reminder should live in the system, not in someone's head.",
      },
      {
        type: "h3",
        text: "4. Decide what happens when nobody answers",
      },
      {
        type: "p",
        text: "Every process has a failure mode. Write yours down. If the enquiry is not touched within a working day, who gets told? An unowned enquiry is the same as no enquiry at all.",
      },
      { type: "h2", text: "What this looks like when it works" },
      {
        type: "p",
        text: "The goal is not automation for its own sake. It is that a person can enquire at any hour, get a useful reply quickly, and be moved towards a real conversation without anyone having to remember to do it.",
      },
      {
        type: "p",
        text: "That usually means four things connected together: your website form, one place where enquiries live, automatic messages that fire on a schedule, and a short list of tasks that tell a human exactly what to do next. That is a follow-up system, and most service businesses can have one without changing the software they already pay for.",
      },
      {
        type: "callout",
        title: "Start with the gap, not the tool",
        text: "Before choosing software, write down what happens to an enquiry hour by hour from the moment it is sent. The place where that description gets vague is the place to fix first.",
      },
    ],
    related: ["what-happens-after-a-website-enquiry"],
    cta: {
      text: "If enquiries are arriving but the follow-up depends on someone remembering, that is a system problem. It can be mapped in a week and fixed without replacing what you already use.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/industries",
      industryLabel: "Find your industry",
    },
  },
  {
    slug: "what-happens-after-a-website-enquiry",
    title: "What happens after someone sends an enquiry through your website?",
    category: "website-experience",
    excerpt:
      "A website has two halves. The first half is what visitors see. The second half is what happens to their details once they press send. Most businesses only design the first half.",
    published: "2026-11-27",
    cover: {
      src: coverWhatHappensAfterAWebsiteEnquiry,
      alt: "Bright editorial illustration of an enquiry envelope with a gold tick on a pale blue background.",
      caption:
        "Visitors see a form. Behind it sits a sequence of handoffs, and any one of them can stall.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "Ask a business owner what their website is for and they will usually say something about credibility, or looking professional, or being found on Google. All true. But a website that generates enquiries and then mishandles them is an expensive way to disappoint people.",
      },
      {
        type: "p",
        text: "The enquiry form is the point where a visitor stops browsing and asks for something. It is the most valuable moment on the site, and it is the one most often left to chance.",
      },
      { type: "h2", text: "The invisible half of a website" },
      {
        type: "p",
        text: "Most of the work that determines whether a website earns money happens after the visitor has left it. It happens in inboxes, in phone notifications, in spreadsheets, and in the memory of whoever happens to be free.",
      },
      {
        type: "p",
        text: "When that half is not designed, a predictable set of things goes wrong:",
      },
      {
        type: "ul",
        items: [
          "The confirmation says 'we will be in touch' and gives no idea when, so the person has nothing to hold on to.",
          "The enquiry goes to a shared inbox with no owner, so it is read by several people and answered by none.",
          "Nobody can tell, at a glance, which enquiries from last month are still open.",
          "The same person enquires twice and gets two different answers from two different people.",
        ],
      },
      {
        type: "p",
        text: "None of these are design problems in the visual sense. They are process problems that a website sits on top of.",
      },
      { type: "h2", text: "Design the handoff, not just the form" },
      {
        type: "p",
        text: "The form itself deserves care, but the handoff matters more. A good handoff answers five questions in the visitor's mind without them having to ask:",
      },
      {
        type: "ol",
        items: [
          "Did this actually reach a person?",
          "What happens next?",
          "How long will it take?",
          "What do I need to have ready?",
          "What if I need to reach someone sooner?",
        ],
      },
      {
        type: "p",
        text: "A confirmation screen and a short email can answer all five. It takes an afternoon to write properly, and it removes most of the anxiety that makes people go quiet.",
      },
      { type: "h2", text: "Keep the promise in the confirmation" },
      {
        type: "p",
        text: "If your confirmation says someone will reply within one working day, the system should make that true even when nobody is at a desk. That is not a website feature. It is a rule that runs in the background: the enquiry lands, a record is created, a first reply goes out, and a task appears for a human with a deadline attached.",
      },
      {
        type: "p",
        text: "When the promise and the process disagree, the website is lying on your behalf. Visitors do not distinguish between the two. They only know they were told one thing and experienced another.",
      },
      { type: "h2", text: "Make enquiries findable later" },
      {
        type: "p",
        text: "A website can produce a steady stream of enquiries and still leave you unable to answer simple questions: how many came in last month, how many were quoted, how many went quiet, which page they came from.",
      },
      {
        type: "p",
        text: "You do not need a complicated dashboard to answer those. You need every enquiry to be a record rather than an email, with a source, a status and a date. Once that is true, the questions answer themselves.",
      },
      {
        type: "callout",
        title: "A useful rule",
        text: "If you cannot open one screen and see every open enquiry from the last sixty days, along with what happens next for each, the website is not yet doing its job.",
      },
      { type: "h2", text: "Where the pieces connect" },
      {
        type: "p",
        text: "A website and a customer system are not two projects. They are two halves of the same path. The website's job is to make enquiring easy and to promise something specific. The system's job is to make that promise true and to keep the conversation moving until a person decides.",
      },
      {
        type: "p",
        text: "Businesses often buy these separately, from different people, at different times, and then wonder why the join between them leaks. The join is the part worth designing first.",
      },
      {
        type: "p",
        text: "If your website already brings enquiries in and the problem is what happens next, the fix is usually smaller than a rebuild. It sits behind the form, in the first hour after someone presses send.",
      },
    ],
    related: ["why-service-businesses-lose-leads"],
    cta: {
      text: "If your site brings in enquiries but you are not sure what happens to them next, start with the gap between the form and the reply.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/work",
      industryLabel: "Look at the work",
    },
  },
  {
    slug: "crm-automation-for-cleaning-companies",
    title: "CRM automation for cleaning companies: where to start",
    category: "crm-automation",
    excerpt:
      "Cleaning businesses run on repeat work and last-minute changes. That makes the admin around the job simpler to automate than almost any other service business, if you pick the right first task.",
    published: "2026-11-27",
    cover: {
      src: coverCrmAutomationForCleaningCompanies,
      alt: "Bright editorial illustration of a ticked checklist with a sparkle on a pale green background.",
      caption:
        "A cleaning business is a loop, not a one-off sale. The loop is where the admin piles up.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "The cleaning itself is rarely the reason a client leaves. More often it is the thing that happened after the clean: the quote nobody sent, the change nobody confirmed, the invoice that went out late, the regular slot that got double-booked.",
      },
      {
        type: "p",
        text: "That is admin, and admin is where a cleaning business loses its week. Two or three people can spend most of a working day moving information between a phone, an inbox, a message thread and a spreadsheet, and none of that movement makes the service any better.",
      },
      { type: "h2", text: "What is actually repetitive" },
      {
        type: "p",
        text: "Before buying anything, list the jobs that happen every week in the same order with the same information. For most cleaning businesses the list looks like this:",
      },
      {
        type: "ul",
        items: [
          "A new enquiry arrives and someone has to reply, ask the same qualifying questions and work out a price",
          "A quote goes out and needs chasing if it is not accepted within a few days",
          "A recurring client needs the same slot confirmed, reminded and invoiced every cycle",
          "A one-off deep clean needs a different set of questions and a different price",
          "A cancellation or a change has to reach whoever is actually cleaning",
        ],
      },
      {
        type: "p",
        text: "None of that requires judgement. It requires remembering, and remembering does not scale past a certain volume of work.",
      },
      { type: "h2", text: "Where to start" },
      { type: "h3", text: "1. The reply to a new enquiry" },
      {
        type: "p",
        text: "This is the highest-value place to start because it is the moment the client is deciding. A reply that arrives within a minute, answers the obvious questions and asks for the three details you actually need — property size, frequency, postcode — does two things at once. It makes you look organised and it saves a phone call.",
      },
      { type: "h3", text: "2. The quote follow-up" },
      {
        type: "p",
        text: "A quote that has not been accepted is not a no. It is an open decision. Two scheduled follow-ups, one after a couple of days and one after a week, will bring back a share of quotes that would otherwise sit unanswered until someone thinks about it. The important word is scheduled: if the follow-up depends on a busy person noticing, it will not happen in a busy week.",
      },
      { type: "h3", text: "3. The recurring reminder" },
      {
        type: "p",
        text: "Regular clients forget which day the cleaner is coming, and then they are surprised at the door. A reminder the day before, carrying the time and the name of the person coming, removes a whole category of inbound calls.",
      },
      { type: "h3", text: "4. The one that gets missed: the change" },
      {
        type: "p",
        text: "Changes are the most expensive admin in cleaning, because a change that does not reach the cleaner becomes a complaint. Whatever you set up should have one place where a change is recorded and one automatic message that goes to the person doing the job.",
      },
      { type: "h2", text: "What not to automate" },
      {
        type: "p",
        text: "Two things should stay with a person. The first is the pricing conversation for anything unusual — a large property, difficult access, a specialist job. The second is a complaint. Automation is for repetition, and neither of those is repetitive.",
      },
      {
        type: "callout",
        title: "Automate the sequence, not the conversation",
        text: "An automatic message should confirm, remind or request. The moment a message has to respond to something a person actually said, a person should be sending it.",
      },
      { type: "h2", text: "The order that works" },
      {
        type: "p",
        text: "Pick one loop, close it completely, then move to the next. A cleaning business with a fast reply and a reliable quote follow-up is already ahead of most of its local competition. Reminders and change notifications can come after, once the first two run without anyone thinking about them.",
      },
      {
        type: "p",
        text: "None of this requires replacing the software you already use. Most of it sits in the gap between your website form, your inbox and whatever you keep client details in — and that gap is usually the only part that is genuinely broken.",
      },
    ],
    related: [
      "why-businesses-need-a-follow-up-system",
      "what-happens-after-a-website-enquiry",
    ],
    cta: {
      text: "If enquiries and quotes are handled across a phone, an inbox and a spreadsheet, the fix is smaller than it looks. Map the loop first, then automate one step of it.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/industries",
      industryLabel: "Find your industry",
    },
  },
  {
    slug: "managing-real-estate-enquiries",
    title: "Managing property enquiries when every buyer expects an instant answer",
    category: "industry-insights",
    excerpt:
      "Property enquiries arrive in bursts, often at night, often through portals that send the same lead to several agents at once. The agent who replies first with something specific usually gets the viewing.",
    published: "2026-11-27",
    cover: {
      src: coverManagingRealEstateEnquiries,
      alt: "Bright editorial illustration of a house with a gold door on a cream background.",
      caption:
        "One enquiry, several agents. Speed decides who gets the viewing. Specificity decides who gets the second one.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "A property enquiry is not a browsing decision. Someone has seen a listing, formed an intention and typed their details. That intention has a short life. If the first reply is a generic brochure and the second is a specific answer to the actual question, the second one wins even if it arrives later.",
      },
      { type: "h2", text: "Three things decide the outcome" },
      { type: "h3", text: "Speed" },
      {
        type: "p",
        text: "Enquiries do not arrive during office hours. They arrive in the evening, on Sundays, and in the ten minutes after a listing goes live. An automatic acknowledgement within a minute keeps you in the conversation. A reply the next morning usually does not.",
      },
      { type: "h3", text: "Specificity" },
      {
        type: "p",
        text: "The reply should name the property, state its status and offer the next available viewing slots. It should answer the question behind the enquiry — is it still available, is the price firm, how soon can I see it — rather than describe the agency.",
      },
      { type: "h3", text: "A route to a viewing" },
      {
        type: "p",
        text: "The point of the first reply is not to sell the property. It is to get a viewing into a diary. Anything that adds a step between the reply and the calendar costs bookings.",
      },
      {
        type: "callout",
        title: "A fast reply with the wrong detail is worse than a slower reply with the right one",
        text: "Speed only helps if what you send is accurate. The listing status has to be right at the moment the message goes out, which means the status has to live in one place.",
      },
      { type: "h2", text: "The part most agencies get wrong: status" },
      {
        type: "p",
        text: "The most common failure in property enquiry handling is not slow replies. It is sending people to properties that are under offer or already gone. That happens when the same property carries a different status in three places: the portal, the agency website and somebody's notes.",
      },
      {
        type: "p",
        text: "One record with one status fixes it. Available, under offer, sold. When the record changes, every reply sent afterwards is correct without anyone checking.",
      },
      { type: "h2", text: "What a working setup looks like" },
      {
        type: "ul",
        items: [
          "Every enquiry from every source lands in one place, with the property and the source attached",
          "An automatic reply goes out within a minute, naming the property and the next viewing slots",
          "A viewing can be booked without a phone call",
          "Status lives on one record and drives every message that mentions the property",
          "If nobody has responded within a working hour, someone is told",
          "After a viewing, a scheduled follow-up asks the only question that matters: what did you think?",
        ],
      },
      {
        type: "p",
        text: "None of that needs a new portal contract or a bigger team. It needs the enquiry to be a record rather than an email, and one person to own what happens when it arrives.",
      },
      { type: "h2", text: "Where the agency website fits" },
      {
        type: "p",
        text: "The agency website is usually the slowest path in the chain, because portal enquiries get a notification and website enquiries get an inbox nobody watches. That is the cheapest hole to close, and it is the one where you control the whole experience: the form, the confirmation and the follow-up.",
      },
      {
        type: "p",
        text: "If the website and the property records talk to each other, the enquiry arrives with the listing already attached. If they do not, someone retypes it, and retyping is where the delay starts.",
      },
    ],
    related: [
      "what-happens-after-a-website-enquiry",
      "how-to-connect-a-website-to-a-crm",
    ],
    cta: {
      text: "If property enquiries sit in an inbox until someone has a spare minute, the gap between the form and the first reply is worth closing first.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/industries",
      industryLabel: "Find your industry",
    },
  },
  {
    slug: "automating-gym-trial-bookings",
    title: "Automating gym trial bookings without losing the personal touch",
    category: "industry-insights",
    excerpt:
      "A trial booking is a low-commitment yes. Treating it like a sale is the fastest way to lose it, but so is leaving the whole thing to memory.",
    published: "2026-11-27",
    cover: {
      src: coverAutomatingGymTrialBookings,
      alt: "Bright editorial illustration of a booking calendar on a pale lilac background.",
      caption:
        "The distance between booking a trial and turning up is where most gym enquiries quietly disappear.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "Somebody books a trial. That is the easiest yes a gym will ever get. Then a week passes, they do not turn up, and by the time anyone calls they have joined somewhere else or lost the intention completely.",
      },
      {
        type: "p",
        text: "The booking was never the problem. The gap between the booking and the visit is the problem, and it is almost entirely logistics.",
      },
      { type: "h2", text: "What people need between booking and arriving" },
      {
        type: "p",
        text: "Someone who has booked a trial is carrying four unanswered questions, and none of them are about your equipment.",
      },
      {
        type: "ul",
        items: [
          "What do I bring and what do I wear?",
          "Where do I go when I arrive, and who do I ask for?",
          "How long will it take?",
          "What happens afterwards — is somebody going to try to sell me something?",
        ],
      },
      {
        type: "p",
        text: "Answering those four questions removes most of the reasons people talk themselves out of turning up. They are not marketing questions. They are the same questions a hotel answers before you check in.",
      },
      { type: "h2", text: "The sequence that works" },
      { type: "h3", text: "Instant confirmation" },
      {
        type: "p",
        text: "The moment the booking is made, send one message that answers all four questions. Not a brochure. One short message with the practical detail and a named person.",
      },
      { type: "h3", text: "Two reminders, not five" },
      {
        type: "p",
        text: "One the day before, one a couple of hours before. Each should carry something useful: the time, the address, what to bring, who to ask for. A reminder that only says remember your appointment trains people to ignore you.",
      },
      { type: "h3", text: "A plan for the no-show" },
      {
        type: "p",
        text: "Some people will not turn up. The question is what happens next. A message the same day offering two alternative times costs nothing and recovers a share of them. Doing nothing recovers none.",
      },
      { type: "h3", text: "A handover to a person" },
      {
        type: "p",
        text: "The trial itself should be handled by a human being who knows the person's name and why they came. Automation gets them to the door and should stop there.",
      },
      { type: "h3", text: "One clear next step" },
      {
        type: "p",
        text: "After the trial there should be exactly one obvious next step with a date attached. Join now, book a second session, or come back on Thursday. Ambiguity at that moment is what turns a good trial into a decision that never gets made.",
      },
      {
        type: "callout",
        title: "Automate the logistics, not the welcome",
        text: "The confirmation, the reminder and the follow-up are logistics. The greeting, the tour and the conversation about goals are the product. Keep the second list entirely human.",
      },
      { type: "h2", text: "Why the first hour matters most" },
      {
        type: "p",
        text: "A trial enquiry answered within minutes is far more likely to become a visit than one answered the next day, and the reason has nothing to do with fitness. It is the same principle as every other enquiry: the intention is fresh for a short window, and whoever answers inside that window gets the visit.",
      },
      {
        type: "p",
        text: "The fix is not a bigger marketing budget. It is a form that captures the booking, a message that goes out automatically, and a diary that reflects it — connected, so nobody has to copy anything from one place to another.",
      },
    ],
    related: [
      "why-service-businesses-lose-leads",
      "why-businesses-need-a-follow-up-system",
    ],
    cta: {
      text: "If trial bookings depend on the front desk remembering to call people back, the sequence between booking and arrival is the thing to fix.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/industries",
      industryLabel: "Find your industry",
    },
  },
  {
    slug: "why-businesses-need-a-follow-up-system",
    title: "Why a follow-up system beats remembering to follow up",
    category: "growth-systems",
    excerpt:
      "Every business has a follow-up system. In most of them the system is one person's memory, which means a single point of failure and no way to tell when it breaks.",
    published: "2026-11-27",
    cover: {
      src: coverWhyBusinessesNeedAFollowUpSystem,
      alt: "Bright editorial illustration of two follow-up arrows forming a loop on a pale blue background.",
      caption:
        "Follow-up is not a personality trait. It is a schedule with an owner.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "Ask a small business owner what happens to a quote that is not accepted. The honest answer is usually some version of: I chase it when I remember.",
      },
      {
        type: "p",
        text: "That is not a criticism. It is what happens when a business grows past the point where one person can hold every open conversation in their head. The problem is that nobody notices when it stops working, because the failure looks like nothing. No complaint, no error, no alert. Just a quiet enquiry that never went anywhere.",
      },
      { type: "h2", text: "What a follow-up system actually is" },
      {
        type: "p",
        text: "The phrase sounds like software, but the software is the smallest part. A follow-up system is four things:",
      },
      {
        type: "ul",
        items: [
          "A record: every enquiry exists as an entry, not as an email in a folder",
          "A rule: what happens next, and after how long, without anyone deciding in the moment",
          "An owner: a named person who is responsible when the rule is not followed",
          "A view: one screen where you can see every open enquiry and where each one stands",
        ],
      },
      {
        type: "p",
        text: "Take any one of those away and the system collapses back into memory.",
      },
      { type: "h2", text: "Why memory fails quietly" },
      {
        type: "p",
        text: "Memory is good at urgency and bad at importance. The enquiry that arrives while you are on a job gets handled because it is loud. The quote you sent nine days ago is quiet, so it waits, and waiting is invisible until the client has already chosen someone else.",
      },
      {
        type: "p",
        text: "The second failure is worse than the lost lead. You cannot tell the difference between not enough enquiries and not enough follow-up. Both look like an empty month. One is a marketing problem and the other is a process problem, and they have completely different fixes.",
      },
      { type: "h2", text: "What changes when the system exists" },
      {
        type: "p",
        text: "Three things, and none of them are dramatic.",
      },
      {
        type: "p",
        text: "You can answer simple questions. How many enquiries came in last month, how many were quoted, how many went quiet, which page they came from. Those questions are unanswerable from an inbox and trivial from a record.",
      },
      {
        type: "p",
        text: "The work becomes predictable. A new enquiry triggers a known sequence instead of a decision. That is less interesting and considerably more reliable.",
      },
      {
        type: "p",
        text: "The business stops depending on one person. If the person who remembers everything is off sick, on holiday or leaves, the follow-up still happens. That is the difference between a business and a job with staff.",
      },
      {
        type: "callout",
        title: "If the follow-up lives in someone's head, it leaves when they do",
        text: "Write down what happens to an enquiry hour by hour from the moment it is sent. The point where the description gets vague is the point where the system is missing.",
      },
      { type: "h2", text: "Where to start" },
      {
        type: "p",
        text: "Do not start by choosing software. Start by writing the sequence for one type of enquiry on a single page: what arrives, what is sent back, what happens after two days, what happens after a week, and who is told if nothing happens at all.",
      },
      {
        type: "p",
        text: "Once that page exists, the software choice gets much easier, because you are no longer buying a product. You are buying the shortest route to something you have already described.",
      },
      {
        type: "p",
        text: "Most service businesses can build this on top of tools they already pay for. The missing piece is rarely a platform. It is the gap between the website that collects the enquiry and the place where somebody is supposed to act on it.",
      },
    ],
    related: [
      "what-happens-after-a-website-enquiry",
      "why-service-businesses-lose-leads",
    ],
    cta: {
      text: "If follow-up depends on memory, the sequence can be written on one page in an afternoon and moved into a system in a week.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/industries",
      industryLabel: "Find your industry",
    },
  },
  {
    slug: "website-redesign-mistakes",
    title: "Website redesign mistakes that quietly cost you enquiries",
    category: "website-experience",
    excerpt:
      "Most redesigns are judged on how the new site looks. The mistakes that cost money are in what the redesign changes about how people enquire.",
    published: "2026-11-27",
    cover: {
      src: coverWebsiteRedesignMistakes,
      alt: "Bright editorial illustration of a website browser window on a pale peach background.",
      caption:
        "A redesign moves everything at once, and some of what it moves was working.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "A redesign is usually triggered by a feeling: the site looks dated, a competitor's looks better, the owner is tired of it. None of those are bad reasons, but none of them are the reason a website exists.",
      },
      {
        type: "p",
        text: "A website exists to turn a stranger into an enquiry. Everything else sits on top of that. So the useful question before a redesign is not what the new site should look like. It is what the current site is failing to do, and whether this change fixes it.",
      },
      { type: "h2", text: "1. Redesigning before measuring" },
      {
        type: "p",
        text: "You cannot improve what you have not counted. Before anything changes, know three numbers: how many enquiries the site produces in a month, which pages they come from, and how many are followed up. Without those there is no way to tell whether the new site is better or just newer.",
      },
      { type: "h2", text: "2. Burying the next step" },
      {
        type: "p",
        text: "Redesigns have a habit of pushing the enquiry route further away. A form that used to sit in the header becomes a button in a footer menu. A phone number that was visible becomes an icon. Every extra tap between intention and action loses people, and the loss is invisible because they simply leave.",
      },
      { type: "h2", text: "3. Writing about yourself" },
      {
        type: "p",
        text: "The most common rewrite produces a site that says more about the business and less about the visitor's problem. We are passionate about quality is a sentence the visitor cannot use. We reply within one working hour, and here is what happens next is one they can.",
      },
      { type: "h2", text: "4. Replacing something that worked" },
      {
        type: "p",
        text: "The old form was ugly and it produced enquiries. The new form is elegant and asks seven questions, three of which people abandon at. A redesign should not change a working enquiry route without a reason and a test.",
      },
      { type: "h2", text: "5. No plan for after the click" },
      {
        type: "p",
        text: "This is the mistake that costs the most and gets discussed the least. A redesign improves the front of the funnel and leaves the back exactly as it was: enquiries land in an inbox and somebody answers them when they get a chance. The site takes the credit for the improvement and the blame for the losses.",
      },
      { type: "h2", text: "6. Treating mobile as a smaller desktop" },
      {
        type: "p",
        text: "Most first visits happen on a phone, often on a slow connection, often with one thumb. If the form needs pinching, the phone number does not dial, or the page takes six seconds to show anything, none of the desktop design matters.",
      },
      {
        type: "callout",
        title: "A redesign is a hypothesis. Give it a number to beat",
        text: "Decide before launch what improvement would justify the work — more enquiries, a higher proportion followed up, fewer abandoned forms — then look at that number a month later.",
      },
      { type: "h2", text: "The version worth doing" },
      {
        type: "p",
        text: "The redesigns that pay for themselves tend to be narrower than expected. They keep what works, remove steps from the enquiry route, replace self-description with specifics, and connect the form to somewhere a person will actually act on it.",
      },
      {
        type: "p",
        text: "That last part is usually where the real gain sits. A site that brings enquiries in and then hands them to an inbox is doing half its job, and no amount of visual improvement fixes the other half.",
      },
    ],
    related: [
      "how-to-connect-a-website-to-a-crm",
      "why-service-businesses-lose-leads",
    ],
    cta: {
      text: "If a redesign is coming, measure the current enquiry route before it changes. It is the only way to know whether the new one is better.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/work",
      industryLabel: "Look at the work",
    },
  },
  {
    slug: "how-to-connect-a-website-to-a-crm",
    title: "How to connect your website to a CRM, and what to check first",
    category: "website-experience",
    excerpt:
      "The connection is not the difficult part. Deciding what should happen at the moment of connection is, and most of that is a decision rather than a technical one.",
    published: "2026-11-27",
    cover: {
      src: coverHowToConnectAWebsiteToACrm,
      alt: "Bright editorial illustration of a website block connecting to a CRM circle on a pale blue background.",
      caption:
        "A form and a customer system are two halves of one path. The join is the part worth designing.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "Almost every customer system can receive a website form, and almost every website builder can send one. The connection itself takes an afternoon. The reason it often does not help is that nobody decided what the connection should do beyond moving text from one place to another.",
      },
      { type: "h2", text: "Decide these six things first" },
      { type: "h3", text: "1. Where the record lands" },
      {
        type: "p",
        text: "One destination, not two. If enquiries go into a customer system, an inbox and a spreadsheet, you have three sources of truth and none of them are reliable. Pick the system as the record and treat the inbox as a notification.",
      },
      { type: "h3", text: "2. Which fields, and how few" },
      {
        type: "p",
        text: "Every extra field is a small tax on the enquiry. Ask for what you need to reply and what you need to quote: a name, a way to reply, and the two or three details that determine price. Everything else can be asked in the conversation.",
      },
      { type: "h3", text: "3. What goes back to the person" },
      {
        type: "p",
        text: "The moment of submission is the most attentive the visitor will ever be. An instant reply that confirms receipt, says what happens next and gives a time frame turns a form submission into a conversation. Leaving them on a generic thank-you page wastes that moment.",
      },
      { type: "h3", text: "4. Who owns it, and what happens if nobody does" },
      {
        type: "p",
        text: "A record with no owner is the same as no record. Decide who is responsible, and decide what happens when an enquiry has not been touched within a working day. Automated escalation is the difference between a notification and a system.",
      },
      { type: "h3", text: "5. What the record needs to be useful later" },
      {
        type: "p",
        text: "A source, a status and a date. Which page the enquiry came from, where it stands now, when it arrived. Those three fields turn a pile of enquiries into something you can report on a month later.",
      },
      { type: "h3", text: "6. What happens when the connection breaks" },
      {
        type: "p",
        text: "Connections fail quietly. A plugin updates, a field name changes, a form keeps submitting and the system stops receiving. Someone has to notice. Send a test enquiry once a month and check that it arrived, because nobody else will tell you.",
      },
      {
        type: "callout",
        title: "Send a test enquiry from a phone, on mobile data, then go and find it",
        text: "Not the preview inside your form builder. A real submission from a real device, checked in the place where you expect to see it. That single test catches most connection failures.",
      },
      { type: "h2", text: "What this looks like when it is right" },
      {
        type: "p",
        text: "A person fills in a short form. Within a minute they get a useful reply. The enquiry appears in the system with a source and an owner. If nobody acts on it, someone is told. Two days later a follow-up goes out. A month later you can count how many came in and how many were followed up.",
      },
      {
        type: "p",
        text: "That is not a complicated system. It is four decisions and a connection, and most of the work is in the decisions. The technical part is the easy half, which is why it is worth spending the time on the other one.",
      },
    ],
    related: [
      "website-redesign-mistakes",
      "what-happens-after-a-website-enquiry",
    ],
    cta: {
      text: "If the form and the customer system are connected but nothing changes afterwards, the missing piece is usually the decisions, not the integration.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/work",
      industryLabel: "Look at the work",
    },
  },
  {
    slug: "why-coaching-memberships-need-a-system",
    title: "Why a coaching membership needs a system, not a spreadsheet",
    category: "growth-systems",
    excerpt:
      "A coaching programme runs on agreements, payments, access and follow-through. When those live in separate tools and someone's memory, every intake week becomes admin and every failed payment becomes a chase.",
    published: "2026-12-08",
    cover: {
      src: coverWhyCoachingMembershipsNeedASystem,
      alt: "Bright editorial illustration of overlapping membership circles on a cream background.",
      caption:
        "Enrolment is where a coaching business either looks run or looks improvised.",
      width: 1200,
      height: 800,
    },
    body: [
      {
        type: "p",
        text: "Coaching programmes sell transformation. What they deliver, month after month, is an operational machine: people sign agreements, pay on schedule, get onboarded, show up to sessions, and sometimes their card fails. None of that is glamorous. All of it decides whether the programme feels premium or improvised.",
      },
      {
        type: "p",
        text: "Most coaches start with a spreadsheet, a payment link and a group chat. It works for five clients. The point it breaks is not the coaching — it is the week between deciding to grow and having somewhere for the growth to land.",
      },
      { type: "h2", text: "The four jobs a membership system does" },
      {
        type: "ul",
        items: [
          "Take payment cleanly: one checkout, two options if you offer instalments, receipts without chasing",
          "Get the agreement signed before access, not after, so nobody enrols into a dispute",
          "Onboard automatically: what to read, where to introduce themselves, when orientation happens",
          "Recover failed payments without drama: retry, notify, grace period, then a decision",
        ],
      },
      {
        type: "p",
        text: "Every one of those is a moment where a client forms an opinion of your business. A checkout that takes three tries says more than any testimonial page.",
      },
      { type: "h2", text: "Why spreadsheets fail at exactly the wrong time" },
      {
        type: "p",
        text: "A spreadsheet tracks who paid. It does not know that Maria's card declined on the 3rd, that James has not opened the welcome email, or that the cohort starting next Monday still has two people who have never been assigned to a group. Those facts live in the gaps between your tools.",
      },
      {
        type: "p",
        text: "The cost shows up as admin weeks. You spend the first fortnight of every intake reconciling payments, forwarding links and reminding people to join. That is coach time spent being an administrator.",
      },
      { type: "h2", text: "What good looks like" },
      {
        type: "p",
        text: "One journey, from landing page to first session. The prospect reads about the programme, accepts the agreement, pays, lands in an onboarding space that tells them exactly what to do this week, and gets added to their cohort group automatically. Nobody touches anything except the welcome message you wrote once.",
      },
      {
        type: "p",
        text: "Failed payments get their own path: an automatic retry, a plain notification to the client, a short grace window, and a clear end state. Not a silent row in a sheet that someone checks eventually.",
      },
      {
        type: "callout",
        title: "Enrolment is the first coaching experience",
        text: "Before a client attends their first session, they have already judged how your business runs — by how easy it was to join and how quickly they were told what happens next.",
      },
      { type: "h2", text: "The part most programmes forget: the end" },
      {
        type: "p",
        text: "Ninety-day programmes need a day ninety-one. Completion, renewal, step-down to alumni, or a referral ask — each should be a defined route, not something decided per client. Renewals that depend on memory churn quietly.",
      },
      {
        type: "p",
        text: "You do not need enterprise software. You need the sequence written down once, mapped onto tools you already use, and connected so the handoffs happen without a human noticing. That is the whole system.",
      },
    ],
    related: [
      "why-businesses-need-a-follow-up-system",
      "choosing-a-crm-for-a-small-business",
    ],
    cta: {
      text: "If intake weeks are admin weeks, the entrance is the thing to fix. One automated journey replaces the spreadsheet, the reminder messages and the payment chasing.",
      serviceHref: "/services",
      serviceLabel: "See how the systems work",
      industryHref: "/work/coaching-membership-system",
      industryLabel: "Read the case study",
    },
  },
];

export const insights = articles;

export function getArticle(slug) {
  return articles.find((article) => article.slug === slug) || null;
}

export function getRelatedArticles(article) {
  if (!article) return [];
  return article.related
    .map((slug) => getArticle(slug))
    .filter(Boolean);
}

export function articlesByCategory(categorySlug) {
  if (!categorySlug || categorySlug === "all") return articles;
  return articles.filter((article) => article.category === categorySlug);
}

export function countWord(body) {
  return body.reduce((total, block) => {
    if (block.text) return total + block.text.split(/\s+/).filter(Boolean).length;
    if (block.items) {
      return (
        total +
        block.items.reduce(
          (sum, item) => sum + item.split(/\s+/).filter(Boolean).length,
          0,
        )
      );
    }
    return total;
  }, 0);
}

export function readingTime(body) {
  // 200 words per minute, rounded up, minimum one minute.
  return Math.max(1, Math.ceil(countWord(body) / 200));
}

export function formatDate(iso) {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
