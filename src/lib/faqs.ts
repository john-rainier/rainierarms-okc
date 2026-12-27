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
      "Yes. We are an NFA / suppressor dealer. Our team walks you through current federal paperwork, wait times, and compatible mounts so you leave with a clear plan.",
  },
  {
    question: "Do you handle FFL transfers?",
    answer:
      "Yes. We accept inbound FFL transfers at the OKC showroom. A non-NFA firearm transfer is $35. An NFA / Class 3 transfer for suppressors, SBRs, and similar items is $75. Call ahead with the make, model, and sending dealer so we can confirm requirements before your firearm arrives.",
  },
  {
    question: "How much does an FFL transfer cost at Rainier Arms OKC?",
    answer:
      "Non-NFA firearm transfers are $35. NFA / Class 3 transfers, including suppressors and SBRs, are $75. Call (405) 764-0750 before you ship so we can confirm the firearm and paperwork.",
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
];

export const GUNSMITHING_FAQS: FaqItem[] = [
  {
    question: "What gunsmithing work do you do on site in Oklahoma City?",
    answer:
      "On-site work includes trigger installs, sight installs, optics mounting, and custom AR builds. Bring the firearm to 3208 Cooke Way and the bench team will quote the job before work starts.",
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
      "Those jobs are coordinated off site. Rainier Arms OKC still manages the process from drop-off to pickup so you are not chasing vendors yourself.",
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
    question: "Can I buy a suppressor in Oklahoma City at Rainier Arms?",
    answer:
      "Yes. Rainier Arms OKC is an NFA / suppressor dealer at 3208 Cooke Way. The team walks you through current federal paperwork, realistic timelines, and compatible mounts.",
  },
  {
    question: "What is the NFA process for buying a suppressor?",
    answer:
      "Federal registration and a background check still apply. We explain the current paperwork, what to bring, and what to expect on pickup day so you leave with a clear plan.",
  },
  {
    question: "Can you help match a suppressor to my rifle or pistol?",
    answer:
      "Yes. We help match caliber, host, and mount so the can you buy is the can you will actually run. Mounts, muzzle devices, and pin-and-weld coordination are available through the shop.",
  },
  {
    question: "How much is an NFA transfer if I buy a suppressor elsewhere?",
    answer:
      "An inbound NFA / Class 3 transfer, including suppressors and SBRs, is $75. Call (405) 764-0750 before the item ships so we can confirm we can accept it.",
  },
  {
    question: "Which suppressor brands do you carry?",
    answer:
      "The OKC counter includes SilencerCo and other proven cans such as HUXWRX, Dead Air, SureFire, and Rugged, depending on current inventory. Stop in to compare options in person.",
  },
];

export const SHOWROOM_FAQS: FaqItem[] = [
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
  {
    question: "Where is the showroom and when is it open?",
    answer:
      "Rainier Arms OKC is at 3208 Cooke Way, Oklahoma City, OK 73179, near Will Rogers World Airport. Hours are Monday–Saturday, 10:00 AM–6:00 PM CT. Closed Sunday. Call (405) 764-0750.",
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
