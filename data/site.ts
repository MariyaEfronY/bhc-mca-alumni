// ALL site content lives here. Edit this file only; components just render it.
// Source: bhc.edu.in (college name, logo, alumni roll, recruiters, contact, core values).
// Department-specific items marked TODO could not be read from the department page (it is a JS app) – please verify.

export const college = {
  name: "Bishop Heber College",
  tag: "Autonomous · Tiruchirappalli",
  logo: "https://bhc.edu.in/bhc-logo.png",
  site: "https://bhc.edu.in",
  est: 1966,
  address: "Post Box No. 615, Tiruchirappalli – 620 017, Tamil Nadu, India",
  phone: "0431-2770136",
  affiliation: "Affiliated with Bharathidasan University · Approved by UGC & AICTE",
  alumniPortal: "https://alumni.bhc.edu.in",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/bishophebercollegetrichy" },
    { label: "LinkedIn", href: "https://www.linkedin.com/school/bishop-heber-college/" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCLdStGHBVRnwMXSXW21-BSQ" },
    { label: "Facebook", href: "https://www.facebook.com/share/1DKHMNw5SR/" },
    { label: "X", href: "https://x.com/bishop_heber" },
  ],
};

export const dept = {
  name: "Department of Computer Application",
  short: "MCA",
  page: "https://bhc.edu.in/academics/departments/Computer%20Application",
  headline: "Graduates who build, lead and give back",
  sub: "Meet the people who began their journey in our classrooms and now shape technology, public life and the arts across the world.",
  about: [
    "The Department of Computer Application sits in the Science stream of Bishop Heber College, a NAAC A++ accredited autonomous college in Tiruchirappalli.", // TODO verify
    "Our MCA programme combines strong programming foundations with projects, internships and the values the college is known for: whole person education and service.", // TODO verify
  ],
  vision: "To transform young learners to be competent and socially conscious through holistic education, ensuring inclusivity and equity.",
  mission: "Whole Person Education through academic excellence, spiritual, social and ecological consciousness, innovation and entrepreneurship, and partnership and networking.",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Alumni", href: "#alumni" },
  { label: "Journey", href: "#journey" },
  { label: "Recruiters", href: "#recruiters" },
  { label: "Connect", href: "#connect" },
];

export const stats = [
  { value: 1966, label: "Founded", suffix: "" },
  { value: 2004, label: "Autonomous since", suffix: "" },
  { value: 65, label: "Programmes", suffix: "+" },
  { value: 24, label: "Departments", suffix: "" },
];

export const badges = ["NAAC A++", "NIRF ranked", "AICTE approved", "UGC recognised"];

export const values = [
  { title: "Spirituality", text: "Inspired by the love of God: compassion, stewardship and selfless service." },
  { title: "Whole Person Education", text: "Growth of mind, character and community, not marks alone." },
  { title: "Eco-consciousness", text: "A green campus and a habit of caring for the world around us." },
  { title: "Academic Excellence", text: "Rigorous teaching, research and a culture of curiosity." },
];

export const timeline = [
  { year: "1966", title: "A college is born", text: "Founded as S.P.G. College by the Tiruchirappalli–Thanjavur Diocese of the Church of South India." },
  { year: "2004", title: "Autonomous status", text: "Conferred autonomy in 2004–05, with the freedom to design its own curriculum." },
  { year: "Today", title: "NAAC A++ grade", text: "Over 65 UG, PG and PhD programmes across 24 departments, with a CGPA of 3.69 / 4." },
];

const base = "https://bhc.edu.in/assets/alumni/";
const D = "Distinguished Alumnus";
export const alumni = [
  { name: "Karthik Narain", role: "Chief Product and Customer Officer, Google Cloud", img: "narain.png" },
  { name: "Dr. V. Rajesh Kannan", role: D, img: "rajesh.jpg" },
  { name: "Dr. R. Sakthi Krishnan", role: D, img: "sakthi.jpeg" },
  { name: "Namakkal Kavignar V. Ramalingam Pillai", role: D, img: "Ramalingam pillai.jpeg" },
  { name: "Padma Shri S. Damodaran", role: D, img: "damo.jpg" },
  { name: "Thiru. Anbil Mahesh Poyyamozhi", role: D, img: "anbil mahesh.png" },
  { name: "A.R. Murugadoss", role: D, img: "murugadoss.jpg" },
  { name: "James Vasanthan", role: D, img: "james.jpeg" },
  { name: "Kirti Chakra N. Parthiban", role: D, img: "50.PNG" },
  { name: "Dr. Selvakumar", role: D, img: "selvakumar.jpeg" },
  { name: "Karunanidhi Muthuswamy", role: D, img: "Karunanidhi-Muthuswamy.png" },
  { name: "Nicholas Francis", role: D, img: "nicolus.jpeg" },
  { name: "Dr. Calduwel Newton", role: D, img: "calduwel.jpeg" },
  { name: "A. Sirajudeen", role: D, img: "s200_abdul_azees.sirajudeen.jpg" },
  { name: "Dr. Sudhagar Pitchaimuthu", role: D, img: "Sudhagar_Pitchaimuthu.png" },
  { name: "Dr. C. Prasanna Ranjith", role: D, img: "prasanna-christodoss1.jpg" },
  { name: "Dr. Ernest Samuel Ratnakumar", role: D, img: "Samuel-Photo-1.jpg" },
  { name: "Vimala Anishetty", role: D, img: "vanishetty.jpg" },
  { name: "Maheswaran", role: D, img: "Maheswaran.jfif" },
  { name: "Raju", role: D, img: "raju.jpg" },
  { name: "Hon'ble Justice M. Govindaraj", role: D, img: "Justice Govindaraj.png" },
  { name: "Arul Daniel", role: D, img: "Arul daniel usa.jfif" },
  { name: "Paul Dhayabaran", role: D, img: "paul.jpeg" },
  { name: "Dr. R. Christodas Gandhi, IAS (Retd.)", role: D, img: "Christodas Gandhi IAS.jfif" },
  { name: "Dr. R. Vijay Solomon", role: D, img: "Vijay solomon madras christian college.jpg" },
  { name: "Poongulali", role: D, img: "poongulali.png" },
  { name: "Erode Mahesh", role: D, img: "mahesh.jpeg" },
  { name: "Dr. Sethu", role: D, img: "sethu.jpeg" },
  { name: "Rohini Keasavan", role: D, img: "rohi.png" },
  { name: "Balamukundan Asirvatham", role: D, img: "bala.jpg" },
  { name: "Dr. Shanthi Chitra", role: D, img: "shanthi.jpeg" },
  { name: "Dr. S. Karthik", role: D, img: "karthik.jpeg" },
].map((a) => ({ ...a, img: base + encodeURIComponent(a.img).replace(/%2F/g, "/") }));

export const recruiters = ["TCS", "Cognizant", "Wipro", "HCL Tech", "Deloitte", "Allianz", "Aon", "Kotak", "HDFC Life", "L&T", "Reliance", "SBI", "Ramco", "Zifo", "VDart", "Muthoot Finance", "TVS Motor", "MRF", "Maruti Suzuki", "Toyota", "Sutherland", "Federal Bank", "IDFC First Bank", "Shriram"];
