import Hero from "../Components/Hero";
import SkillCard from "../Components/SkillCard";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="skill" className="section">
        <h2>Keahlian saya</h2>

        <div className="grid">
          <SkillCard title="HTML & CSS" desc="Membuat tampilan website modern" />
          <SkillCard title="JavaScript" desc="Logika dan interaksi web" />
          <SkillCard title="React" desc="Single Page Application" />
          <SkillCard title="Laravel" desc="Backend & API" />
        </div>
      </section>
    </>
  );
}