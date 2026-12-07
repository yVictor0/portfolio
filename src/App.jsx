import BinaryBackground from './components/BinaryBackground/BinaryBackground';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Terminal from './components/Terminal/Terminal';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Featured from './components/Featured/Featured';
import Projects from './components/Projects/Projects';
import GithubLive from './components/GithubLive/GithubLive';
import Career from './components/Career/Career';
import Contact from './components/Contact/Contact';
import WhatsappButton from './components/Whatsapp/WhatsappButton';
import { profile, socials, highlights, skillGroups, projects, filters, career } from './data/portfolio';

export default function App() {
  return (
    <>
      <BinaryBackground />
      <Navbar name={profile.name} />

      <main className="container">
        <Hero profile={profile} socials={socials} />
        <Terminal profile={profile} />
        <About profile={profile} highlights={highlights} />
        <Skills groups={skillGroups} />
        <Featured projects={projects} />
        <Projects projects={projects} filters={filters} />
        <GithubLive user={profile.githubUser} />
        <Career career={career} />
        <Contact profile={profile} socials={socials} />
      </main>

      <WhatsappButton url={socials.find((s) => s.id === 'whatsapp')?.url} />

      <footer className="footer">
        © {new Date().getFullYear()} {profile.name} · feito com React e Vite
      </footer>
    </>
  );
}
