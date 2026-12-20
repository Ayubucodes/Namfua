export type CardIcon = "book" | "heart" | "chat" | "users";

export type NotificationCard = {
  icon: CardIcon;
  color: string;
  title: string;
  subtitle: string;
  time: string;
};

export type Slide = {
  id: string;
  /** Put the photo in /public/images and reference it here. */
  image: string;
  /** Shown until you add the real photo. */
  fallback: string;
  /** Big headline: line 1 (white) and line 2 (gold). */
  line1: string;
  line2: string;
  /** Small text under the headline. */
  text: string;
  cards: NotificationCard[];
};

export const slides: Slide[] = [
  {
    id: "education",
    image: "/images/namfua/group-1.jpg",
    fallback:
      "radial-gradient(circle at 70% 30%, #228b22 0%, transparent 55%), linear-gradient(135deg, #228b22, #228b22 60%, #228b22)",
    line1: "Every girl in school.",
    line2: "Every dream in reach.",
    text: "Namfua funds school fees, books and mentors for girls and boys, so no child's future is decided by where they were born.",
    cards: [
      { icon: "book", color: "#6366f1", title: "Scholarship awarded", subtitle: "Education · Form One, Mwanza", time: "now" },
      { icon: "users", color: "#ef5b5b", title: "40 school kits delivered", subtitle: "Classroom Project · Dodoma", time: "3m" },
      { icon: "chat", color: "#228b22", title: "Mentor session booked", subtitle: "Girls Club · Weekly circle", time: "6m" },
    ],
  },
  {
    id: "health",
    image: "/images/namfua/supplies.jpg",
    fallback:
      "radial-gradient(circle at 25% 35%, #b8573a 0%, transparent 50%), linear-gradient(135deg, #2a1410, #5a2a1c 60%, #1a0d0a)",
    line1: "Healthy children.",
    line2: "Stronger communities.",
    text: "Mobile clinics, vaccinations and nutrition support reach families in villages where the nearest hospital is hours away.",
    cards: [
      { icon: "heart", color: "#ef5b5b", title: "126 children vaccinated", subtitle: "Mobile Clinic · Kigoma", time: "now" },
      { icon: "users", color: "#6366f1", title: "Health talk completed", subtitle: "Mothers Group · 58 attended", time: "4m" },
      { icon: "chat", color: "#228b22", title: "Clinic reminder sent", subtitle: "SMS · Follow-up visit", time: "9m" },
    ],
  },
  {
    id: "women",
    image: "/images/namfua/group-4.jpg",
    fallback:
      "radial-gradient(circle at 75% 60%, #c9972f 0%, transparent 50%), linear-gradient(135deg, #2b1f0a, #5b4413 60%, #1c1406)",
    line1: "Empowered women.",
    line2: "Thriving families.",
    text: "Skills training, small grants and savings groups help women build businesses and lead their communities.",
    cards: [
      { icon: "users", color: "#228b22", title: "New savings group formed", subtitle: "Women Circle · 24 members", time: "now" },
      { icon: "book", color: "#6366f1", title: "Tailoring course complete", subtitle: "Skills · 18 graduates", time: "5m" },
      { icon: "heart", color: "#ef5b5b", title: "Micro-grant approved", subtitle: "TSh 500,000 · Arusha", time: "8m" },
    ],
  },
  {
    id: "youth",
    image: "/images/namfua/group-2.jpg",
    fallback:
      "radial-gradient(circle at 30% 70%, #3b6fb6 0%, transparent 50%), linear-gradient(135deg, #0b1a30, #1b3a66 60%, #07111f)",
    line1: "Bold young leaders.",
    line2: "Brighter tomorrows.",
    text: "Mentorship, digital skills and health education give young people the tools to lead change in their own communities.",
    cards: [
      { icon: "users", color: "#6366f1", title: "32 youth enrolled", subtitle: "Digital Skills · Dar es Salaam", time: "now" },
      { icon: "heart", color: "#ef5b5b", title: "Health club launched", subtitle: "Peer Educators · Mbeya", time: "2m" },
      { icon: "chat", color: "#228b22", title: "Mentor matched", subtitle: "Youth Lead · Career track", time: "7m" },
    ],
  },
];
