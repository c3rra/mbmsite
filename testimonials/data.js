/*
 * THE testimonial list for Mad Banana Media.
 *
 * Every testimonial on madbananamedia.com is drawn from this one file, so a
 * quote is edited here once and changes everywhere it appears. Pages never
 * hard-code a quote; they ask for one by id or by tag (see testimonials.js).
 *
 * THIS FILE IS PUBLIC. The repo is public and the file is served to every
 * visitor. Never put an email address, a private note or anything a client
 * has not approved for publication in it.
 *
 * Fields
 *   id       short, lowercase, unique. Pages refer to a quote by this.
 *   name     as it should appear in the byline.
 *   role     optional. Shown after the name.
 *   quote    the approved wording. Wrap a phrase in **double stars** to bold it.
 *   photo    optional. Path to a square photo in /images.
 *   tags     where it may be used:
 *              wall      the homepage wall (replaces testimonial.to)
 *              nmp       Newsletter Mastery Program pages
 *              strategy  1-2-1 strategy, audits and advisory
 *              b2b       business-to-business buyers
 *              creator   creators and athletes
 *   status   "live" shows it. "draft" keeps it in the list but hidden, for
 *            quotes waiting on wording or the client's OK.
 *   source   where the wording came from, so it can be checked later.
 *
 * Order matters: within a tag, quotes show in the order they appear here.
 */
window.MBM_TESTIMONIALS = [

  // ---- Strategy clients --------------------------------------------------

  {
    id: 'michelle',
    name: 'Michelle Coulson',
    role: 'Founder | 100k following',
    quote: 'He is so thorough in his work and truly **goes above and beyond** what you think email involves.',
    photo: 'images/michelle-coulson.jpg',
    tags: ['wall', 'strategy', 'creator'],
    status: 'live',
    source: 'services.html case study, approved'
  },
  {
    id: 'daisy',
    name: 'Daisy Dyke',
    role: 'Travel Creator | 250k IG followers',
    quote: 'Working with Chris made me realise **how important newsletters are for the business** when you do them right.',
    photo: 'images/daisy-dyke.jpg',
    tags: ['wall', 'strategy', 'creator'],
    status: 'live',
    source: 'services.html case study, approved paraphrase'
  },
  {
    id: 'toti',
    name: 'Toti Maisto',
    role: 'Audience & Sponsorships Manager',
    quote: "After 8 years in the field, it's the first time **we really know our audience.**",
    photo: 'images/toti-maisto.jpg',
    tags: ['wall', 'strategy'],
    status: 'live',
    source: 'services.html case study, approved'
  },
  {
    id: 'paul',
    name: 'Paul McDougal',
    role: 'Global Endurance Athlete',
    quote: '**I massively recommend** chatting to Chris at Mad Banana.',
    photo: 'images/paul-mcdougal.jpg',
    tags: ['wall', 'strategy', 'creator'],
    status: 'live',
    source: 'services.html case study, approved'
  },
  {
    id: 'robin',
    name: 'Robin Steyvers',
    role: 'Audience Manager',
    quote: "This is the most value I've gotten from any email session. I've followed courses and webinars from the 'gurus' before, but this is the only time I've spoken to someone and **come away with something actionable.**",
    photo: 'images/robin-steyvers.jpg',
    tags: ['wall', 'strategy'],
    status: 'live',
    source: 'mbm-landers case-studies.md, reworded with Robin\'s permission (Aug 2026)'
  },
  {
    id: 'steve',
    name: 'Steve',
    quote: "I found my strategy call with Chris genuinely helpful. It was **packed with practical insights I can start applying straight away.**",
    tags: ['wall', 'strategy'],
    status: 'live',
    source: 'testimonial.to wall'
  },
  {
    id: 'gina',
    name: 'Gina Sapién',
    quote: 'After working with Chris **my subscribers grew in their hundreds**, my click rate & open rate also dramatically increased.',
    tags: ['wall', 'strategy', 'creator'],
    status: 'live',
    source: 'testimonial.to wall'
  },
  {
    id: 'gabby',
    name: 'Gabby',
    quote: "He's someone who listens before he speaks, and every recommendation he gave was **100% tailored to my business.**",
    photo: 'images/gabby.jpg',
    tags: ['wall', 'strategy'],
    status: 'live',
    source: 'testimonial.to wall'
  },
  {
    id: 'kieren',
    name: 'Kieren',
    quote: 'He did a thorough teardown of our welcome sequence and provided actionable tips that **helped improve our click-through rate.**',
    photo: 'images/kieren.jpg',
    tags: ['wall', 'strategy'],
    status: 'live',
    source: 'testimonial.to wall'
  },
  {
    id: 'gemma',
    name: 'Gemma Coles',
    role: 'Commercial Director, Behind Login',
    photo: 'images/gemma-coles.jpg',
    quote: 'Chris has a real depth of knowledge about newsletters, the platforms behind them and the impact they can deliver. He took the time to understand where we were as a business, then gave us clear, actionable ideas for making our regular comms more useful – not just improving engagement, but **building relationships with the people we want to work with.** We covered all the practical and tactical aspects of a successful platform migration, and got a clear strategy on where we can take our newsletter.',
    tags: ['wall', 'b2b'],
    status: 'live',
    source: 'her email, 19 Nov 2026; edit approved by Gemma (Nov 2026)'
  },
  {
    id: 'christian',
    name: 'Christian',
    role: 'Podcaster, Creator, Entrepreneur',
    quote: 'Chris really goes above and beyond. He thinks one step further. **He sends another resource unasked. He gives input unasked.**',
    tags: ['strategy', 'creator'],
    status: 'live',
    source: 'team.html'
  },

  // ---- Newsletter Mastery Program alumni ---------------------------------

  {
    id: 'ryan',
    name: 'Ryan',
    role: 'Travel Creator',
    quote: "Within just the first week, you'll realise the amount of value you're going to get from NMP. It's going to **unlock ideas you didn't even know existed.**",
    tags: ['nmp'],
    status: 'live',
    source: 'newslettermasteryprogram.html'
  },
  {
    id: 'josefine',
    name: 'Josefine',
    role: 'Blogger',
    quote: 'During NMP, **I landed a paid sponsorship.**',
    tags: ['nmp'],
    status: 'live',
    source: 'newslettermasteryprogram.html'
  },
  {
    id: 'sara',
    name: 'Sara',
    role: 'Travel Creator',
    quote: "We'd learned about email on some other courses, but **NMP showed us why a lot of what we'd been doing wasn't actually working**. It's a completely different approach, and **we're leaving with zero questions** for the first time.",
    tags: ['nmp'],
    status: 'live',
    source: 'newslettermasteryprogram.html'
  },
  {
    id: 'dan',
    name: 'Dan',
    role: 'Blogger',
    quote: "It isn't just the newsletter learnings, the **discussions and networking are just as valuable.**",
    tags: ['nmp'],
    status: 'live',
    source: 'newslettermasteryprogram.html'
  },
  {
    id: 'caroline',
    name: 'Caroline',
    role: 'Professional Writer & Content Creator',
    quote: "I went in without a monetised newsletter and came out without significant revenue either, **and I still think it was more than worth it. I'm a lot more prepared to monetise now, and I'm putting together a much better product than I was before.**",
    tags: ['nmp'],
    status: 'live',
    source: 'newslettermasteryprogram.html'
  },

  // ---- Christian Fleck (NMP client) ----------------------------------------

  {
    id: 'christian-fleck',
    name: 'Christian',
    role: 'Podcaster, Creator, Entrepreneur',
    quote: "I was sceptical at first. I was thinking of creating an AI, training it and telling it to show me what to do. **But it doesn't have taste. If you want to stand out, you have to have taste.** We started to create a newsletter value proposition from scratch, implemented it, and **immediately drove signups.**",
    photo: 'images/christian-fleck.jpg',
    tags: ['wall', 'nmp', 'creator'],
    status: 'live',
    source: 'Christian Fleck, approved 9 Oct 2026; "very" removed by Chris 10 Dec 2026'
  },
  // ---- Waiting on the client's OK (hidden until status is "live") -------

  {
    id: 'ned',
    name: 'Ned Phillips',
    role: 'Founder, The Sales Movement',
    quote: "Working with Chris is like going behind the magician's curtain. **This is really what I needed.**",
    photo: 'images/ned-phillips.jpg',
    tags: ['wall', 'b2b'],
    status: 'draft',
    source: 'his email and call, Nov 2026; wording approved by Chris 10 Dec 2026. Hidden until Ned agrees.'
  }

];
