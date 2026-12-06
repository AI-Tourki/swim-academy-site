import type { SeasonItem } from "@/types/season";

// English copy. Prices, dates, groups and policies are placeholders: confirm before launch.
// Typed separately so a season id must be one of the three tiles we can draw.
const seasonItems: SeasonItem[] = [
  {
    id: "winter",
    name: "Winter 2027",
    months: "January – March",
    lessons: "12 weekly lessons",
    price: 60,
    open: true,
    status: "Booking open",
    action: "Book Winter",
  },
  {
    id: "spring",
    name: "Spring 2027",
    months: "April – June",
    lessons: "12 weekly lessons",
    price: 60,
    open: false,
    status: "Opens in March",
    action: "Opens in March",
  },
  {
    id: "summer",
    name: "Summer 2027",
    months: "July – August",
    lessons: "16 lessons · twice a week",
    price: 75,
    open: false,
    status: "Opens in May",
    action: "Opens in May",
  },
];

export const en = {
  meta: {
    title: "Swim Academy · Swim classes for children in Kuwait",
    description:
      "Book a season of swim classes for your children in under a minute. Log in with WhatsApp, add your children and pick a group.",
  },
  nav: {
    label: "Main",
    footerLabel: "Footer",
    skip: "Skip to content",
    steps: "How it works",
    groups: "Groups",
    seasons: "Seasons",
    faq: "Questions",
    book: "Book a season",
  },
  language: {
    label: "العربية",
    switchTo: "Read this page in Arabic",
  },
  hero: {
    eyebrow: "Swim classes for children in Kuwait",
    title: "Swimming starts here",
    body: "Small groups, patient coaches and a booking app that takes under a minute. Log in with your WhatsApp number, add your children and pick a season.",
    primary: "Book a season",
    secondary: "See seasons",
    facts: ["Ages 4 to 12", "Grouped by school grade", "Booked on your phone"],
    illustrationAlt: "A child in a yellow swim cap waving from the pool",
  },
  steps: {
    title: "Booked in under a minute",
    body: "Everything happens on your phone. No forms to print, no queue at the front desk.",
    stepLabel: "Step",
    items: [
      {
        title: "Log in with WhatsApp",
        body: "Enter your WhatsApp number and the code we send. No password to remember.",
      },
      {
        title: "Add your children",
        body: "A name and school grade for each child. We suggest the group that fits.",
      },
      {
        title: "Pick a season",
        body: "Choose the day and time that suit your family. You see the first lesson date straight away.",
      },
    ],
  },
  groups: {
    title: "A group for every swimmer",
    body: "Children swim with others their age and level, so nobody waits on the side.",
    levelLabel: "Level {level} of 3",
    items: [
      {
        id: "seahorses",
        name: "Seahorses",
        grades: "KG1 – KG2",
        ages: "Ages 4–5",
        level: 1,
        body: "Getting comfortable in the water: floating, kicking and blowing bubbles.",
      },
      {
        id: "dolphins",
        name: "Dolphins",
        grades: "Grades 1–3",
        ages: "Ages 6–8",
        level: 2,
        body: "First strokes: front crawl and backstroke from one side of the pool to the other.",
      },
      {
        id: "sharks",
        name: "Sharks",
        grades: "Grades 4–6",
        ages: "Ages 9–12",
        level: 3,
        body: "Stronger strokes, steady breathing and diving in from the edge.",
      },
    ],
    finder: {
      title: "Which group fits?",
      question: "What grade is your child in?",
      prompt: "Pick a grade to see the usual group.",
      result: "{group} usually fits. The coach checks in the first lesson.",
      fits: "Usually fits",
    },
  },
  seasons: {
    title: "Three seasons a year",
    body: "Each season is a block of weekly lessons. Book one at a time, or keep the same slot all year.",
    from: "From",
    currency: "KWD",
    perChild: "per child",
    note: "Lessons are 45 minutes. Prices are per child, before the family discount.",
    items: seasonItems,
  },
  family: {
    title: "Made for families",
    body: "Add every child once. Book them together and see every lesson in one place.",
    features: [
      "Each child's next lesson on one screen",
      "The family discount applies by itself",
      "Your family and bookings stay saved",
    ],
    discount: {
      title: "Brothers and sisters save",
      two: "2 children: 10% off",
      three: "3 or more: 15% off",
    },
    preview: {
      label: "A preview of the Swim Academy app's home screen",
      app: "Swim Academy",
      greeting: "Hi, Noura",
      nextLesson: "Next lesson",
      date: "Sunday 10 Jan",
      time: "4:00 PM · Winter 2027",
      familyTitle: "Your family",
      children: [
        { name: "Sara", detail: "Grade 3", group: "Dolphins", slot: "Sun 4:00 PM" },
        { name: "Omar", detail: "KG2", group: "Seahorses", slot: "Sun 4:00 PM" },
      ],
    },
  },
  faq: {
    title: "Questions parents ask",
    body: "Something else on your mind? Message us on WhatsApp.",
    items: [
      {
        q: "What age can my child start?",
        a: "From age 4 (KG1). Groups run up to Grade 6.",
      },
      {
        q: "My child can't swim at all. Is that OK?",
        a: "Yes. Most children start in Seahorses or Dolphins with no swimming at all.",
      },
      {
        q: "Why do I log in with WhatsApp?",
        a: "It is the number you already use. We send a code, you type it in, and you are in. No password to forget.",
      },
      {
        q: "What if we miss a lesson?",
        a: "Tell us in the app before the lesson. We offer a make-up slot in the same season when there is space.",
      },
      {
        q: "How does the family discount work?",
        a: "It applies by itself when you book two or more children in the same season: 10% off for two, 15% off for three or more.",
      },
    ],
  },
  cta: {
    title: "Ready for the pool?",
    body: "Book a season in under a minute. Your family and bookings stay saved, so next season is even quicker.",
    primary: "Book a season",
    whatsapp: "Message us on WhatsApp",
  },
  booking: {
    metaTitle: "Book a season · Swim Academy",
    title: "Book a season",
    intro: "Four quick steps. This is a preview: nothing is saved and no payment is taken.",
    stepsLabel: "Booking steps",
    steps: ["Children", "Season", "Day & time", "Review"],
    stepOf: "Step {current} of {total}",
    back: "Back",
    next: "Continue",
    children: {
      title: "Who is swimming?",
      body: "Add each child with their school grade. We place them in the group that fits.",
      nameLabel: "Child's name",
      namePlaceholder: "e.g. Sara",
      nameError: "Enter your child's name.",
      gradeLabel: "School grade",
      gradeError: "Pick a grade.",
      add: "Add child",
      remove: "Remove {name}",
      empty: "Add at least one child to continue.",
      siblingHint: "Booking brothers and sisters together? The family discount applies by itself.",
    },
    season: {
      title: "Pick a season",
      body: "Seasons that are not open yet show when booking starts.",
    },
    schedule: {
      title: "Pick a day and time",
      body: "Your children swim together, every week at the same time.",
      dayLabel: "Day",
      timeLabel: "Time",
      firstLesson: "First lesson: {date}",
      days: [
        { id: "sun", label: "Sunday", firstLesson: "Sunday 10 Jan" },
        { id: "tue", label: "Tuesday", firstLesson: "Tuesday 12 Jan" },
        { id: "thu", label: "Thursday", firstLesson: "Thursday 14 Jan" },
      ],
      times: ["4:00 PM", "5:00 PM", "6:00 PM"],
    },
    review: {
      title: "Check and confirm",
      body: "Everything look right? You can go back and change any step.",
      children: "Children",
      season: "Season",
      slot: "Every week",
      firstLesson: "First lesson",
      lineItem: "{count} × {price} {currency}",
      discount: "Family discount ({percent}%)",
      total: "Total",
      confirm: "Confirm booking",
    },
    dialog: {
      title: "Confirm this booking?",
      body: "This is a preview: no payment is taken and nothing is saved.",
      cancel: "Not yet",
      confirm: "Yes, book it",
    },
    done: {
      title: "You're booked",
      body: "See you at the pool. Bring a towel, goggles and a swim cap.",
      eyebrow: "First lesson",
      home: "Back to home",
      again: "Book another season",
    },
  },
  footer: {
    tagline: "Swim classes for children in Kuwait.",
    rights: "© 2026 Swim Academy",
  },
};

export type Dictionary = typeof en;
