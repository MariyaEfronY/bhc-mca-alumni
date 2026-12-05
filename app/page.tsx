"use client";

import { useCallback, useState } from "react";
import type { Alumni, RegistrationValues } from "./types/alumni";
import { initialAlumni } from "./data/alumni";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Statistics from "./components/Statistics";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import CoreValues from "./components/CoreValues";
import DepartmentsExplorer from "./components/DepartmentsExplorer";
import DistinguishedAlumni from "./components/DistinguishedAlumni";
import AlumniDirectory from "./components/AlumniDirectory";
import RecruiterMarquee from "./components/RecruiterMarquee";
import CompanySection from "./components/CompanySection";
import RegisterBanner from "./components/RegisterBanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProfileModal from "./components/ProfileModal";
import RegistrationModal from "./components/RegistrationModal";
import Toast from "./components/Toast";
import ScrollUI from "./components/ScrollUI";
import Preloader from "./components/Preloader";
import CursorEffect from "./components/CursorEffect";
import InfoWidget from "./components/InfoWidget";

export default function Home() {
  const [alumni, setAlumni] = useState<Alumni[]>(initialAlumni);
  const [selected, setSelected] = useState<Alumni | null>(null);
  const [showRegister, setShowRegister] = useState(false);
  const [emails, setEmails] = useState<string[]>([]);
  const [toast, setToast] = useState("");

  const closeRegister = useCallback(() => setShowRegister(false), []);
  const closeProfile = useCallback(() => setSelected(null), []);
  const clearToast = useCallback(() => setToast(""), []);
  const openRegister = () => setShowRegister(true);

  function handleRegister(v: RegistrationValues) {
    const email = v.email.trim().toLowerCase();
    const person: Alumni = {
      id: Date.now(),
      name: v.name.trim(),
      department: v.department,
      year: Number(v.year),
      company: v.company.trim(),
      role: v.role.trim(),
      location: "",
      image: `https://i.pravatar.cc/300?u=${encodeURIComponent(email)}`,
    };
    setAlumni((prev) => [person, ...prev]);
    setEmails((prev) => [...prev, email]);
    setShowRegister(false);
    setToast(`Welcome, ${person.name.split(" ")[0]}! You're now listed in the alumni directory.`);
  }

  return (
    <main id="main">
      <Preloader />
      <a className="skip" href="#about">Skip to content</a>
      <CursorEffect />
      <ScrollUI />
      <InfoWidget />
      <Navbar onJoin={openRegister} />
      <Hero onRegister={openRegister} />
      <Statistics />
      <About />
      <VisionMission />
      <CoreValues />
      <DepartmentsExplorer />
      <DistinguishedAlumni />
      <AlumniDirectory alumni={alumni} onView={setSelected} />
      <RecruiterMarquee />
      <CompanySection alumni={alumni} />
      <RegisterBanner onRegister={openRegister} />
      <Contact />
      <Footer />

      {selected && <ProfileModal person={selected} onClose={closeProfile} />}
      {showRegister && <RegistrationModal existingEmails={emails} onClose={closeRegister} onSubmit={handleRegister} />}
      {toast && <Toast message={toast} onDone={clearToast} />}
    </main>
  );
}
