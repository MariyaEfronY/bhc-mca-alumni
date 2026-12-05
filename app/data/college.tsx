// Source: https://www.bhc.edu.in/ (collected Dec 2026). Check the site for updates.
export const college = {
  name: "Bishop Heber College",
  type: "Autonomous",
  city: "Tiruchirappalli, Tamil Nadu",
  established: 1966,
  formerly: "S.P.G. College",
  founder: "Tiruchirappalli–Thanjavur Diocese of the Church of South India",
  university: "Bharathidasan University",
  autonomousSince: "2004–05",
  naac: { grade: "A++", cgpa: "3.69/4" },
  address: "Post Box No. 615, Tiruchirappalli – 620 017, Tamil Nadu, India",
  phone: "0431-2770136",
  phoneHref: "tel:04312770136",
  website: "https://www.bhc.edu.in",
  alumniPortal: "https://alumni.bhc.edu.in",
  admission: "https://admission.bhc.edu.in",
};

export const vision =
  "A Higher Education Institution of Excellence, committed to transforming young learners to be competent and socially conscious through holistic education, ensuring inclusivity and equity, inspired by the love of the Lord Jesus Christ.";

export const mission =
  "To impart Whole Person Education through Academic Excellence, Spiritual, Social and Ecological consciousness, Innovation and Entrepreneurship, Partnership and Networking, thereby contributing to Nation building.";

export const coreValues = [
  {
    name: "Spirituality",
    tagline: "Inspired by the Love of God",
    attributes: ["Compassion", "Mutual Love and Trust", "Stewardship", "Empathy", "Reaching out the unreached", "Counselling the needy", "Selfless Service"],
  },
  { name: "Values", tagline: "", attributes: [] },
  { name: "Whole Person Education", tagline: "", attributes: [] },
  { name: "Eco-consciousness", tagline: "", attributes: [] },
  { name: "Academic Excellence", tagline: "", attributes: [] },
];

export const departmentGroups = [
  { id: "arts", label: "Arts & Humanities", items: ["Commerce", "Economics", "English", "History", "Management Studies", "Social Work", "Tamil"] },
  {
    id: "science",
    label: "Science & Technology",
    items: ["Actuarial Science", "Bioinformatics", "Biotechnology", "Botany", "Chemistry", "Computer Application", "Computer Science", "Data Science", "Environmental Sciences", "Information Technology", "Library & Information Science", "Mathematics", "Nutrition & Dietetics", "Physics", "Visual Communication", "Zoology"],
  },
];

export const allDepartments = departmentGroups.flatMap((g) => g.items).sort();

export const programmes = [
  { value: "30+", label: "UG programmes" },
  { value: "22+", label: "PG programmes" },
  { value: "17", label: "PhD programmes" },
  { value: "23", label: "Diploma / Certificate" },
];

export const recruiters = [
  "TCS", "Cognizant", "Wipro", "HCL Tech", "Deloitte", "Allianz", "Aon", "Kotak", "SBI", "HDFC Life",
  "IDFC First Bank", "Federal Bank", "South Indian Bank", "TMB", "Muthoot Finance", "Shriram", "Bajaj Capital",
  "Reliance", "L&T", "MRF", "TVS Motor", "Toyota", "Maruti Suzuki", "Ramco", "Zifo Technologies", "VDart",
  "Sutherland", "Vi",
];

const img = (f: string) => `https://www.bhc.edu.in/assets/alumni/${encodeURIComponent(f)}`;

export const distinguished = [
  { name: "Karthik Narain", title: "Chief Product and Customer Officer, Google Cloud", image: img("narain.png") },
  { name: "Padma Shri S. Damodaran", title: "Padma Shri awardee", image: img("damo.jpg") },
  { name: "Kirti Chakra N. Parthiban", title: "Kirti Chakra awardee", image: img("50.PNG") },
  { name: "Hon'ble Justice M. Govindaraj", title: "Judge", image: img("Justice Govindaraj.png") },
  { name: "Dr. R. Christodas Gandhi, IAS (Retd.)", title: "Indian Administrative Service (Retd.)", image: img("Christodas Gandhi IAS.jfif") },
  { name: "A.R. Murugadoss", title: "Distinguished Alumnus", image: img("murugadoss.jpg") },
  { name: "Thiru. Anbil Mahesh Poyyamozhi", title: "Distinguished Alumnus", image: img("anbil mahesh.png") },
  { name: "Namakkal Kavignar V. Ramalingam Pillai", title: "Distinguished Alumnus", image: img("Ramalingam pillai.jpeg") },
  { name: "Dr. V. Rajesh Kannan", title: "Distinguished Alumnus", image: img("rajesh.jpg") },
  { name: "Dr. R. Sakthi Krishnan", title: "Distinguished Alumnus", image: img("sakthi.jpeg") },
  { name: "Dr. Calduwel Newton", title: "Distinguished Alumnus", image: img("calduwel.jpeg") },
  { name: "James Vasanthan", title: "Distinguished Alumnus", image: img("james.jpeg") },
];
