/**
 * All page copy lives here so it is easy to edit.
 * Items marked SAMPLE are placeholders: replace them with real content.
 */

export const MOTTO = "Development is our voice";

export const focusAreas = [
  { n: "01", title: "Education & learning", text: "School fees, books, uniforms and mentors so girls and boys can stay in class and finish school." },
  { n: "02", title: "Health & wellbeing", text: "Mobile clinics, vaccination drives and nutrition support that reach villages far from a hospital." },
  { n: "03", title: "Women's economic empowerment", text: "Skills training, savings groups and small grants that help women start and grow businesses." },
  { n: "04", title: "Youth skills & leadership", text: "Digital skills, mentorship and peer-educator clubs that prepare young people to lead change." },
  { n: "05", title: "Child protection & rights", text: "Safe spaces, awareness and referral support that keep children safe, heard and protected." },
  { n: "06", title: "Advocacy & community voice", text: "Bringing community needs to local leaders, so development is shaped by the people it serves." },
];

export const howWeWork = [
  { title: "Listen", text: "We start with the community, not with assumptions." },
  { title: "Co-design", text: "Programs are shaped with women, youth and families." },
  { title: "Deliver", text: "Local teams and volunteers carry the work on the ground." },
  { title: "Learn", text: "We measure, report openly and improve every season." },
];

export type Program = {
  badge: "Now open" | "Coming soon";
  title: string;
  text: string;
  image?: string;
  href: string;
};

// SAMPLE programs: rename to your real programs.
export const programs: Program[] = [
  { badge: "Now open", title: "Girls' Education Support", text: "From school fees to mentors, a pathway that keeps girls learning from primary school to graduation.", image: "/images/namfua/girls-education.jpg", href: "#join" },
  { badge: "Now open", title: "Community Health Outreach", text: "Mobile clinics, health talks and nutrition support bringing care closer to families.", image: "/images/namfua/community-health.jpg", href: "#join" },
  { badge: "Coming soon", title: "Women Skills & Savings Circles", text: "Practical training, savings groups and micro-grants that help women build ventures that last.", image: "/images/namfua/women-skills.jpg", href: "#join" },
];

// SAMPLE testimonials: replace with real quotes (and photos) with permission.
export const testimonials = [
  { quote: "My daughter now goes to school every day with books and a uniform. For the first time we see her future clearly.", who: "Parent", where: "Mwanza", image: "/images/pic1.jpg" },
  { quote: "The savings circle gave me the confidence and the capital to open my tailoring shop. Today I employ two other women.", who: "Women's group member", where: "Arusha", image: "/images/pic3.jpg" },
  { quote: "Our mentor taught us digital skills and how to speak up. I now lead the peer club in my community.", who: "Youth participant", where: "Dar es Salaam", image: "/images/pic4.jpg" },
];

// Partner logos: add more entries here (put files in /public/images). Currently the two logos are repeated.
export const partners = [
  { name: "Partner", logo: "/images/Capture.PNG" },
  { name: "Partner", logo: "/images/pic5.png" },
  { name: "Partner", logo: "/images/Capture.PNG" },
  { name: "Partner", logo: "/images/pic5.png" },
  { name: "Partner", logo: "/images/Capture.PNG" },
  { name: "Partner", logo: "/images/pic5.png" },
];

// SAMPLE news items: replace with real stories.
export const news: { slug?: string; tag: string; date: string; title: string; text: string; image?: string }[] = [
  { slug: "namfua-officially-registered-as-an-ngo", tag: "Announcement", date: "2026", title: "Namfua is officially registered as an NGO", text: "After years of community work since 2020, we have reached a milestone that lets us serve more families.", image: "/images/pic2.jpg" },
  { slug: "community-health-day-reaches-hundreds-of-families", tag: "Event", date: "2026", title: "Community health day reaches hundreds of families", text: "Screenings, health talks and nutrition guidance brought to villages that rarely see a clinic.", image: "/images/pic4.jpg" },
  { slug: "from-savings-circle-to-small-business", tag: "Story", date: "2026", title: "From savings circle to small business", text: "How a group of women turned small weekly savings into thriving businesses.", image: "/images/pic3.jpg" },
];

export const footerColumns = [
  { title: "Our work", links: [["Education", "/programs"], ["Health", "/#focus"], ["Women's empowerment", "/#focus"], ["Youth & children", "/#focus"]] },
  { title: "Organisation", links: [["About Namfua", "/about"], ["How we work", "/#focus"], ["Partners", "/#partners"], ["Stories", "/stories"], ["News", "/news"], ["Gallery", "/gallery"]] },
  { title: "Get involved", links: [["Donate", "#donate"], ["Volunteer", "/contact?topic=volunteer"], ["Partner with us", "/contact?topic=partner"], ["Subscribe", "/#join"]] },
];

/**
 * Donation details. Replace the placeholder values below with the real ones.
 * Lipa poster: overwrite /public/images/lipa-poster.jpg to change it.
 */
export const donation = {
  lipaNumber: "434692265",
  lipaName: "NAMFUA ORGANIZATION TANZANIA", // as registered with Mixx by Yas
  bankName: "Bank name",
  accountName: "Namfua Organisation Tanzania",
  accountNumber: "0000000000",
  posterImage: "/images/lipa-poster.jpg",
};

export type StoryCategory = "Education" | "Health" | "Women's empowerment" | "Youth";

export type StoryItem = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  place: string;
  date: string;
  readTime: string;
  /** Paragraphs shown on the story page. The first entry starting with "> " is rendered as a pull-quote. */
  body: string[];
};

// SAMPLE stories: replace with real stories (and photos) with the permission of the people featured.
export const stories: StoryItem[] = [
  {
    slug: "a-uniform-a-book-a-future",
    category: "Education",
    title: "A uniform, a book and a future: Neema goes back to class",
    excerpt: "When school fees became impossible, one mother thought her daughter's education was over. Then a mentor knocked on the door.",
    image: "/images/namfua/group-1.jpg",
    place: "Mwanza",
    date: "March 2026",
    readTime: "4 min read",
    body: [
      "Neema was eleven when she stopped going to school. Her mother, a small-scale farmer, had spent the last of the harvest money on medicine, and there was nothing left for fees, books or a uniform.",
      "A Namfua volunteer heard about Neema's situation from a neighbour. Within a week, a mentor had visited the family, listened to their worries and enrolled Neema in the Girls' Education Support program.",
      "> My daughter now goes to school every day with books and a uniform. For the first time we see her future clearly.",
      "Today Neema is back in class, ranks among the top of her year in mathematics, and meets her mentor every month to talk about school, health and her dreams.",
      "Her story is not unusual. Across the communities we serve, small amounts of support at the right moment keep girls learning, and that changes the course of an entire family.",
    ],
  },
  {
    slug: "from-savings-circle-to-small-business",
    category: "Women's empowerment",
    title: "From a weekly savings circle to a tailoring shop",
    excerpt: "A group of women started saving a few thousand shillings each week. Two years later, they run businesses that employ others.",
    image: "/images/namfua/women-skills.jpg",
    place: "Arusha",
    date: "February 2026",
    readTime: "5 min read",
    body: [
      "The circle began with twelve women, one notebook and a locked tin box. Each week every member contributed what she could, and each month one member received a small loan to invest.",
      "Namfua trained the group in record keeping, pricing and customer care, then added a micro-grant for members with a clear business plan.",
      "> The savings circle gave me the confidence and the capital to open my tailoring shop. Today I employ two other women.",
      "The group has since repaid every loan on time. Members now pay school fees from their own income, and several have started training other women in nearby villages.",
    ],
  },
  {
    slug: "health-day-reaches-hundreds",
    category: "Health",
    title: "A community health day reaches hundreds of families",
    excerpt: "Screenings, health talks and nutrition guidance came to villages that rarely see a clinic.",
    image: "/images/namfua/community-health.jpg",
    place: "Dodoma region",
    date: "January 2026",
    readTime: "3 min read",
    body: [
      "For many families in these villages, the nearest clinic is half a day away on foot. So Namfua brought the clinic to them.",
      "Volunteer nurses offered blood pressure checks, child growth monitoring and vaccination referrals, while community health workers ran talks on nutrition, hygiene and safe motherhood.",
      "Hundreds of people attended across two days. Dozens of children were referred for follow-up care, and several families received nutrition support for the first time.",
      "The health day is now planned as a regular outreach, with local leaders helping to choose the villages that need it most.",
    ],
  },
  {
    slug: "the-peer-club-leader",
    category: "Youth",
    title: "The peer club leader: how digital skills built a voice",
    excerpt: "A shy student became the leader of her community's youth club after learning to use computers and speak up.",
    image: "/images/pic1.jpg",
    place: "Dar es Salaam",
    date: "December 2025",
    readTime: "4 min read",
    body: [
      "Amina joined the youth skills program because she wanted to learn how to type. She stayed because she discovered she had something to say.",
      "Over six months, she learned basic computer skills, how to prepare a presentation and how to lead a discussion. Her mentor encouraged her to start a peer-educator club at her school.",
      "> Our mentor taught us digital skills and how to speak up. I now lead the peer club in my community.",
      "The club now meets every week with more than thirty members, discussing school, health and the choices young people face. Amina plans to study education at university.",
    ],
  },
  {
    slug: "namfua-becomes-a-registered-ngo",
    category: "Women's empowerment",
    title: "Namfua becomes a registered NGO: what it means for families",
    excerpt: "After years of community work since 2020, registration lets us partner openly, report transparently and serve more people.",
    image: "/images/namfua/banner-team.jpg",
    place: "Tanzania",
    date: "November 2025",
    readTime: "3 min read",
    body: [
      "Namfua started in 2020 as a small group of neighbours who wanted to help women, youth and children left out of development.",
      "In 2026 we became a registered NGO in Tanzania. For the families we serve, nothing changes about how we show up. What changes is how far we can reach.",
      "Registration lets us receive grants, partner with schools and health facilities, and publish open reports about what we do with every contribution.",
      "Thank you to every volunteer, donor and community leader who walked this road with us.",
    ],
  },
  {
    slug: "keeping-girls-in-school",
    category: "Education",
    title: "Keeping girls in school: lessons from our first mentors",
    excerpt: "What our first group of mentors learned about why girls drop out, and what keeps them learning.",
    image: "/images/namfua/girls-education.jpg",
    place: "Mwanza",
    date: "October 2025",
    readTime: "6 min read",
    body: [
      "When we started the mentorship program, we assumed fees were the biggest barrier. They matter, but our mentors quickly learned that the picture is wider.",
      "Long walks to school, a lack of sanitary products, household duties and early marriage all push girls out of class, often quietly and gradually.",
      "Mentors now check in with each girl and her family, connect them with health and protection support, and speak with teachers and local leaders about practical solutions.",
      "The results are encouraging: attendance is up, and more girls are completing the school year. We will keep learning, and we will keep sharing what we find.",
    ],
  },
];

export type NewsPost = Omit<StoryItem, "category"> & { category: "Announcement" | "Event" | "Update" | "Story" };

// SAMPLE news posts: replace with real announcements.
export const newsPosts: NewsPost[] = [
  {
    slug: "namfua-officially-registered-as-an-ngo",
    category: "Announcement",
    title: "Namfua is officially registered as an NGO",
    excerpt: "After years of community work since 2020, we have reached a milestone that lets us serve more families.",
    image: "/images/namfua/news-main.jpg", place: "Tanzania", date: "2026", readTime: "3 min read",
    body: [
      "Namfua Organisation Tanzania is now a registered non-governmental organisation. The milestone comes after years of community work that began in 2020.",
      "Registration lets us partner openly with schools, health facilities and local government, receive grants and publish transparent reports on how every contribution is used.",
      "> Development is our voice. Registration makes that voice louder, and more accountable.",
      "We thank every volunteer, donor and community leader who has walked this road with us. The work continues, with more reach and more responsibility.",
    ],
  },
  {
    slug: "community-health-day-reaches-hundreds-of-families",
    category: "Event",
    title: "Community health day reaches hundreds of families",
    excerpt: "Screenings, health talks and nutrition guidance brought to villages that rarely see a clinic.",
    image: "/images/pic4.jpg", place: "Dodoma region", date: "2026", readTime: "3 min read",
    body: [
      "Our latest health day brought nurses, community health workers and volunteers to villages far from the nearest clinic.",
      "Families received blood pressure checks, child growth monitoring, nutrition guidance and referrals for follow-up care.",
      "> For many families, this was the first time a health worker had come to their door.",
      "Local leaders have asked us to return, and we are planning the next outreach with their help.",
    ],
  },
  {
    slug: "from-savings-circle-to-small-business",
    category: "Story",
    title: "From savings circle to small business",
    excerpt: "How a group of women turned small weekly savings into thriving businesses.",
    image: "/images/pic3.jpg", place: "Arusha", date: "2026", readTime: "5 min read",
    body: [
      "A dozen women, one notebook and a locked tin box: that is how this savings circle began.",
      "With training in record keeping and pricing, and a small micro-grant for the strongest plans, members opened shops, started farming ventures and began hiring other women.",
      "> The group has repaid every loan on time, and members now pay school fees from their own income.",
      "We are now supporting the group to train women in nearby villages.",
    ],
  },
  {
    slug: "mentor-training-for-girls-education",
    category: "Update",
    title: "New mentors trained for the Girls' Education Support program",
    excerpt: "A fresh group of volunteer mentors completes training and starts visiting families this term.",
    image: "/images/namfua/mentor-training.jpg", place: "Mwanza", date: "2026", readTime: "2 min read",
    body: [
      "Twenty new volunteer mentors have completed a week of training in listening, child protection and practical support for girls at risk of dropping out.",
      "Each mentor will be paired with a small group of girls and will visit their families every month.",
      "> A mentor is often the first adult who asks a girl what she wants to become.",
      "Applications for the next mentor intake will open soon. Follow our updates to be the first to hear.",
    ],
  },
];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export type ProgramDetail = {
  overview: string[];
  highlights: { title: string; text: string }[];
  steps: string[];
  who: string;
  where: string;
};

// SAMPLE program details keyed by slugify(program title). Programs added from the admin portal fall back to a generic page.
export const programDetails: Record<string, ProgramDetail> = {
  "girls-education-support": {
    overview: [
      "Too many girls leave school because of fees, long distances or household duties. The Girls' Education Support program removes those barriers one family at a time.",
      "Each girl is paired with a mentor who visits her family, follows her progress and connects her with health and protection support when needed.",
    ],
    highlights: [
      { title: "School essentials", text: "Fees, books, uniforms and sanitary products." },
      { title: "Personal mentor", text: "Monthly check-ins with the girl, her family and her teachers." },
      { title: "Safe & supported", text: "Referral to child protection and health services." },
    ],
    steps: ["Families and teachers identify girls at risk of dropping out", "A mentor visits and agrees a support plan", "Namfua covers school essentials each term", "Progress is reviewed and shared with the family"],
    who: "Girls in primary and secondary school", where: "Mwanza and surrounding districts",
  },
  "community-health-outreach": {
    overview: [
      "Many villages are half a day from the nearest clinic. Community Health Outreach brings care to them with mobile clinics, health talks and nutrition support.",
      "Local health workers and volunteers lead the sessions, so knowledge stays in the community long after we leave.",
    ],
    highlights: [
      { title: "Mobile clinics", text: "Screenings, growth monitoring and referrals." },
      { title: "Health talks", text: "Hygiene, nutrition and safe motherhood." },
      { title: "Nutrition support", text: "Guidance and support for the youngest children." },
    ],
    steps: ["Village leaders help choose where we go", "Volunteers and nurses set up a health day", "Families are screened and advised", "Referrals are followed up after the visit"],
    who: "Families, mothers and young children", where: "Rural villages in Dodoma region",
  },
  "women-skills-and-savings-circles": {
    overview: [
      "Women who control their own income lift whole families. This program combines practical skills training with savings groups and micro-grants.",
      "Groups save together every week, lend to each other and graduate to small businesses that last.",
    ],
    highlights: [
      { title: "Skills training", text: "Tailoring, farming, record keeping and pricing." },
      { title: "Savings circles", text: "Weekly savings and fair, group-managed loans." },
      { title: "Micro-grants", text: "Seed funding for the strongest business plans." },
    ],
    steps: ["Women form a savings group", "The group completes skills and money training", "Members borrow from the circle to start ventures", "Strong plans receive a micro-grant"],
    who: "Women and women's groups", where: "Arusha and nearby communities",
  },
};
