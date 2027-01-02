export type FaqItem = {
  question: string;
  answer: string;
};

export const TRAINING_FAQ: FaqItem = {
  question: "Do you offer firearms training in Oklahoma City?",
  answer:
    "Rainier Arms OKC is a retail showroom and gunsmithing shop (no on-site shooting range). We plan to bring instructors down from our Wichita Firearms Academy for select classroom and outdoor training events—ask in store for upcoming dates.",
};

export const METRO_FAQ: FaqItem = {
  question: "Do you serve Edmond, Norman, Moore, and other OKC suburbs?",
  answer:
    "Yes. Rainier Arms OKC at 3208 Cooke Way serves Oklahoma City and nearby metro communities including Edmond, Norman, Moore, Yukon, Mustang, Midwest City, Del City, and Bethany. Visit Monday–Saturday, 10:00 AM–6:00 PM CT, or call (405) 764-0750.",
};

export const STORE_FAQS: FaqItem[] = [
  {
    question: "Where is Rainier Arms Oklahoma City located?",
    answer:
      "Rainier Arms OKC is at 3208 Cooke Way, Oklahoma City, OK 73179, in southwest Oklahoma City near Will Rogers World Airport. Call (405) 764-0750 for directions or visit Monday–Saturday, 10:00 AM–6:00 PM CT. We are closed Sunday.",
  },
  METRO_FAQ,
  {
    question: "Do you have a gunsmith on site?",
    answer:
      "Yes. We provide popular gunsmithing services on site, including trigger installs, sight installs, optics mounting, and AR building services. Cerakote, pin-and-weld, and slide milling are coordinated off site, and our team can manage the entire process for you.",
  },
  {
    question: "Is Rainier Arms OKC a retail showroom?",
    answer:
      "Yes. Rainier Arms OKC is a flagship retail showroom with on-site gunsmithing. There is no on-site shooting range at the Oklahoma City store.",
  },
  TRAINING_FAQ,
  {
    question: "Do you sell Staccato 2011 pistols?",
    answer:
      "Yes. Rainier Arms OKC is a Staccato dealer with optic-ready 2011 pistols on the floor, plus other high-end platforms such as Nighthawk. Stop in to handle current models and talk through fit, optics, and setup.",
  },
  {
    question: "Can I buy a suppressor in Oklahoma City at Rainier Arms?",
    answer:
      "Yes. Rainier Arms OKC is an authorized dealer for SilencerCo, HUXWRX, Dead Air, and SureFire at 3208 Cooke Way. Eligible buyers complete Form 4473 and a NICS background check, then take an in-stock suppressor home the same day. This is shop process, not legal advice.",
  },
  {
    question: "Do you handle FFL transfers?",
    answer:
      "Yes. We accept inbound FFL transfers at the OKC showroom. A non-NFA firearm transfer is $35. An NFA / Class 3 transfer for suppressors, SBRs, and similar items is $75. Call (405) 764-0750 ahead with the make, model, and sending dealer so we can confirm requirements before your firearm arrives.",
  },
  {
    question: "What are your store hours?",
    answer:
      "Monday through Saturday, 10:00 AM to 6:00 PM Central Time. Closed Sunday.",
  },
  {
    question: "Do you host Cars & Calibers or industry demo days?",
    answer:
      "Yes. Cars & Calibers is our Oklahoma City car meet outside the showroom, often paired with manufacturer demo days from partners such as Staccato, SilencerCo, Trijicon, Noveske, and HUXWRX. Watch the blog and Instagram for the next date.",
  },
  {
    question: "What can I see on the Rainier Arms OKC showroom floor?",
    answer:
      "The two-story flagship floor carries handguns, rifles, tactical firearms, custom AR builds, optics, suppressors, and ammunition. Staff will walk you through fit, setup, and the next upgrade.",
  },
  {
    question: "Do you sell custom AR builds in the showroom?",
    answer:
      "Yes. Custom AR builds are on the OKC floor and at the gunsmith bench. Compare furniture, triggers, optics, and lights in person before you buy or start a build.",
  },
  {
    question: "Can you mount optics while I shop?",
    answer:
      "Yes. On-site gunsmithing includes optics mounting and sight installs. Ask the floor team about current turnaround for your pistol or rifle.",
  },
  {
    question: "Do you sell ammunition at the Oklahoma City store?",
    answer:
      "Yes. Ammunition is part of the retail showroom offering along with firearms, optics, and accessories. Ask in store for current calibers and availability.",
  },
];

export const GUNSMITHING_FAQS: FaqItem[] = [
  {
    question: "What gunsmithing work do you do on site in Oklahoma City?",
    answer:
      "On-site work includes trigger installs, sight installs, optics mounting, and custom AR builds.",
  },
  {
    question: "Can you mount optics on pistols and rifles?",
    answer:
      "Yes. We mount red dots and other optics on pistols and rifles, including optic-ready Staccato and 2011 slides. If a slide needs milling first, we coordinate that off-site work and keep you updated.",
  },
  {
    question: "Do you build custom AR rifles?",
    answer:
      "Yes. Custom AR builds are a core OKC service. You can compare furniture, triggers, optics, and lights on the showroom floor, then have the gunsmith finish the setup.",
  },
  {
    question: "Do you offer Cerakote, pin-and-weld, or slide milling?",
    answer:
      "Those jobs are coordinated off site.",
  },
  {
    question: "How long does gunsmithing take?",
    answer:
      "Turnaround depends on the job and parts. We quote timing in store before work starts. Call (405) 764-0750 or visit Monday–Saturday, 10:00 AM–6:00 PM CT.",
  },
];

export const FFL_TRANSFER_FAQS: FaqItem[] = [
  {
    question: "How much does an FFL transfer cost at Rainier Arms OKC?",
    answer:
      "A non-NFA firearm transfer is $35. An NFA / Class 3 transfer for suppressors, SBRs, and similar items is $75. Call (405) 764-0750 before you ship so we can confirm which fee applies.",
  },
  {
    question: "How do I ship a firearm to Rainier Arms OKC?",
    answer:
      "Call first so we can confirm the transfer. Then have the seller ship to Rainier Arms OKC, 3208 Cooke Way, Oklahoma City, OK 73179. Include the make, model, and sending dealer when you call.",
  },
  {
    question: "What should I bring when I pick up a transfer?",
    answer:
      "Bring a government-issued photo ID and complete the required federal and Oklahoma paperwork in store. We will contact you when the firearm is ready for pickup during posted hours.",
  },
  {
    question: "Do you transfer suppressors and other NFA items?",
    answer:
      "Yes. NFA / Class 3 transfers, including suppressors and SBRs, are $75. Call ahead with the item details so we can confirm we can accept it and explain the pickup process.",
  },
  {
    question: "What are your transfer pickup hours?",
    answer:
      "Monday through Saturday, 10:00 AM to 6:00 PM Central Time. Closed Sunday. The showroom is at 3208 Cooke Way, Oklahoma City, OK 73179.",
  },
];

export const SUPPRESSOR_FAQS: FaqItem[] = [
  {
    question: "Where can I buy a suppressor in Oklahoma City?",
    answer:
      "Rainier Arms OKC sells suppressors at 3208 Cooke Way, Oklahoma City, OK 73179. Eligible buyers complete ATF Form 4473 and a NICS background check. Call (405) 764-0750 to confirm current in-stock inventory.",
  },
  {
    question: "Can I buy a suppressor in Oklahoma City and take it home the same day?",
    answer:
      "Yes. For eligible buyers, an in-stock suppressor transfers on ATF Form 4473 and a NICS background check, the same counter process used for a handgun or rifle. After NICS approval, you can take the suppressor home the same day during posted store hours. This is shop process, not legal advice.",
  },
  {
    question: "What do I need to bring to buy a suppressor?",
    answer:
      "Bring a valid government photo ID and complete Form 4473 at the counter. The buyer must meet standard federal and Oklahoma firearm eligibility rules and pass the NICS background check.",
  },
  {
    question: "Can I still file an optional Form 4 for a suppressor?",
    answer:
      "Yes. A same-day Form 4473 sale does not require Form 4. If you still want federal NFA paperwork on file, ask the OKC counter about a voluntary Form 4. That optional filing is a separate path and still waits on ATF approval before pickup. The NFA transfer fee for an optional Form 4 is $75.",
  },
  {
    question: "How much is a non-NFA transfer, and how much is an NFA transfer?",
    answer:
      "A non-NFA firearm transfer is $35. A suppressor transfer on Form 4473, including one shipped in, is $75. An NFA transfer for SBRs, SBSs, and optional Form 4 filings is $75. Call (405) 764-0750 before an item ships so we can confirm we can accept it.",
  },
  {
    question: "Which suppressor brands do you carry?",
    answer:
      "Rainier Arms OKC is an authorized dealer for SilencerCo, HUXWRX, Dead Air, and SureFire. Stop in to compare current inventory in person.",
  },
];

export const STACCATO_FAQS: FaqItem[] = [
  {
    question: "Is Rainier Arms OKC a Staccato dealer?",
    answer:
      "Yes. Rainier Arms OKC is a Staccato dealer with optic-ready 2011 pistols on the floor. Stop in to handle current models and talk through fit, optics, and setup.",
  },
  {
    question: "Can I handle Staccato pistols in the Oklahoma City showroom?",
    answer:
      "Yes. The OKC pistol counter is built for comparison. Handle optic-ready Staccato models, then talk through lights, optics, and holster-ready setup with the floor team.",
  },
  {
    question: "Can you mount an optic on a Staccato?",
    answer:
      "Yes. On-site gunsmiths mount optics and install sights. If a slide needs milling, we coordinate that off-site work and keep you updated.",
  },
  {
    question: "Do you sell other high-end pistols besides Staccato?",
    answer:
      "Yes. Nighthawk Custom, Wilson Combat, and other high-end pistols sit with the Staccato selection. Visit 3208 Cooke Way Monday–Saturday, 10:00 AM–6:00 PM CT.",
  },
  {
    question: "How do I find out what a Staccato costs in Oklahoma City?",
    answer:
      "Call (405) 764-0750 for today's price on the model and configuration you want.",
  },
  {
    question: "What are the transfer fees at Rainier Arms OKC?",
    answer: "A standard FFL transfer is $35. An NFA transfer is $75.",
  },
  {
    question: "Will my older Staccato 2011 magazines fit a Staccato HD?",
    answer: "No. The two series use different magazines; see Staccato HD vs. Staccato 2011 above.",
  },
];

export const EVENTS_FAQS: FaqItem[] = [
  {
    question: "Do you host Cars & Calibers or industry demo days?",
    answer:
      "Yes. Cars & Calibers is our Oklahoma City car meet outside the showroom, often paired with manufacturer demo days from partners such as Staccato, SilencerCo, Trijicon, Noveske, and HUXWRX. Watch the blog and Instagram for the next date.",
  },
  TRAINING_FAQ,
  {
    question: "Where do OKC events take place?",
    answer:
      "Events are hosted at and around the Rainier Arms OKC showroom at 3208 Cooke Way, Oklahoma City, OK 73179. Follow the blog and Instagram for dates.",
  },
  {
    question: "What are your store hours?",
    answer:
      "Monday through Saturday, 10:00 AM to 6:00 PM Central Time. Closed Sunday.",
  },
];
