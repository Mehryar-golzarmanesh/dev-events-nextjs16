export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events = [
  {
    image: "/images/event1.png",
    title: "Next.js Conf 2025",
    slug: "nextjs-conf-2025",
    location: "San Francisco, CA, USA",
    date: "2025-11-15",
    time: "09:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "Europe Dev Hackathon",
    slug: "europe-dev-hackathon",
    location: "Berlin, Germany",
    date: "2025-12-02",
    time: "10:00 AM",
  },
  {
    image: "/images/event3.png",
    title: "JS World Conference",
    slug: "js-world-conference",
    location: "Amsterdam, Netherlands",
    date: "2026-01-20",
    time: "08:30 AM",
  },
  {
    image: "/images/event4.png",
    title: "AI Global Summit",
    slug: "ai-global-summit",
    location: "London, UK",
    date: "2025-12-10",
    time: "09:30 AM",
  },
  {
    image: "/images/event5.png",
    title: "DevFest 2025",
    slug: "devfest-2025",
    location: "Remote",
    date: "2025-11-28",
    time: "All Day",
  },
];
