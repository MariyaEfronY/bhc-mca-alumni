import { allDepartments, college } from "./college";

export const departments = ["All Departments", ...allDepartments];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#departments", label: "Departments" },
  { href: "#distinguished", label: "Distinguished" },
  { href: "#alumni", label: "Directory" },
  { href: "#companies", label: "Careers" },
  { href: "#contact", label: "Contact" },
];

export const stats = [
  { icon: "🏛️", value: college.established, suffix: "", label: "Established" },
  { icon: "📚", value: 24, suffix: "", label: "Departments" },
  { icon: "🎓", value: 65, suffix: "+", label: "Programmes" },
  { icon: "🤝", value: 49, suffix: "", label: "National & international MoUs" },
  { icon: "🏆", value: 46, suffix: "", label: "NIRF rank" },
];

export const aboutCards = [
  { icon: "🤝", title: "Stay connected", text: "Reconnect with batchmates, teachers and the campus." },
  { icon: "🚀", title: "Grow your career", text: "Find mentors and openings through fellow Heberites." },
  { icon: "🏆", title: "Celebrate achievements", text: "Share the journeys of graduates who make the college proud." },
];
