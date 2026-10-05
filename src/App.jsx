import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiArrowUpRight,
  FiAward,
  FiBriefcase,
  FiClock,
  FiFolder,
  FiGithub,
  FiMail,
  FiMenu,
  FiMapPin,
  FiPhone,
  FiX,
  FiZap,
} from 'react-icons/fi';
import Cursor from './components/Cursor';
import MagneticButton from './components/MagneticButton';
import SectionHeading from './components/SectionHeading';
import SectionBackground from './components/SectionBackground';
import { certifications, education, experience, profile, projects, skills, stats } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Scene = lazy(() => import('./components/Scene'));

const fadeUp = {
  hidden: { opacity: 0, y: 44 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  }),
};

function SplitTitle({ text }) {
  return (
    <h1 className="hero-title" aria-label={text}>
      {text.split(' ').map((word, index) => (
        <span className="word-mask" key={word + index}>
          <motion.span
            initial={{ y: '112%', rotateX: -78, opacity: 0 }}
            animate={{ y: 0, rotateX: 0, opacity: 1 }}
            transition={{ delay: 0.42 + index * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4 md:px-8">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between rounded-full border border-line bg-ink/45 px-4 py-3 text-sm text-pearl/80 shadow-card backdrop-blur-xl">
        <a href="#top" className="font-display font-semibold text-pearl">
          AJ
        </a>
        <div className="hidden items-center gap-5 md:flex">
          {navigation.map((item) => (
            <a className="nav-link" href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </div>
        <a href={profile.resume} download className="hidden rounded-full border border-line px-4 py-2 text-pearl transition hover:border-mint/60 hover:text-mint sm:inline-flex">
          Resume
        </a>
        <button
          type="button"
          className="mobile-menu-button md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <div id="mobile-navigation" className={`mobile-navigation md:hidden${menuOpen ? ' is-open' : ''}`}>
          {navigation.map((item) => (
            <a className="nav-link" href={`#${item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <a href={profile.resume} download onClick={() => setMenuOpen(false)}>Resume</a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.26], [0, -160]);
  const opacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.1]);

  return (
    <section id="top" className="hero-section">
      <SectionBackground variant="hero" />
      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-20 pt-32 md:grid-cols-[1.05fr_.95fr] md:px-8">
        <div>
          <motion.div className="hero-pill" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <FiZap /> {profile.role}
          </motion.div>
          <SplitTitle text={profile.name} />
          <motion.p className="mt-7 max-w-2xl text-lg leading-8 text-pearl/68 md:text-xl" variants={fadeUp} initial="hidden" animate="visible" custom={5}>
            {profile.objective}
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap gap-4" variants={fadeUp} initial="hidden" animate="visible" custom={6}>
            <MagneticButton href="#projects">View projects</MagneticButton>
            <MagneticButton href={profile.resume} download variant="secondary">
              Download resume
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          className="portrait-wrap"
          initial={{ opacity: 0, scale: 0.92, clipPath: 'inset(18% 18% 18% 18% round 28px)' }}
          animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
          transition={{ delay: 0.85, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-card">
            <Suspense fallback={<div className="workspace-fallback" aria-hidden="true"><span>&lt;/&gt;</span></div>}>
              <Scene />
            </Suspense>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function About() {
  const statIcons = [FiClock, FiBriefcase, FiFolder, FiAward];

  return (
    <section id="about" className="section about-section">
      <SectionBackground variant="about" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[.8fr_1.2fr] md:px-8">
        <SectionHeading kicker="About" title="Web developer focused on responsive, scalable applications.">
          {profile.objective}
        </SectionHeading>
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {stats.map((stat, index) => {
            const Icon = statIcons[index];
            return (
              <motion.div className="stat-card reveal-card" key={stat.label} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index}>
                <div className="stat-card__top">
                  <Icon className="stat-card__icon" aria-hidden="true" />
                  <i className="stat-card__signal" aria-hidden="true" />
                </div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                <i className="stat-card__bar" aria-hidden="true" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <SectionBackground variant="skills" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading kicker="Skills" title="Technologies and professional strengths." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skills.map((group, index) => (
            <motion.div className="glass-panel reveal-card" key={group.group} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index}>
              <h3>{group.group}</h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <SectionBackground variant="experience" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading kicker="Experience" title="Enterprise SAP, web, and mobile development experience." />
        <div className="timeline mt-14">
          {experience.map((item, index) => (
            <motion.article className="timeline-card reveal-card" key={item.company} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index}>
              <div>
                <span className={`timeline-dot ${item.accent}`} />
                <p className="text-sm uppercase tracking-[0.24em] text-pearl/42">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="text-mint/85">{item.company}</p>
              </div>
              {item.projects ? (
                <div className="space-y-7">
                  {item.projects.map((project) => (
                    <div key={project.title}>
                      <h4 className="text-lg font-semibold text-pearl">{project.title}</h4>
                      {project.status && <p className="mt-1 text-sm text-mint">{project.status}</p>}
                      <p className="mt-2 text-sm text-pearl/60">{project.stack}</p>
                      <ul className="mt-3">
                        {project.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsHeading() {
  const words = ['Projects', 'in', 'web,', 'AI,', 'and', 'full-stack', 'development.'];

  return (
    <motion.div
      className="section-heading projects-heading"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="mb-4 inline-flex items-center gap-3"
        initial={{ opacity: 0, x: -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="kicker !mb-0">Projects</span>
        <motion.span
          className="projects-label-accent"
          aria-hidden="true"
          animate={{ opacity: [0.45, 1, 0.45], scaleX: [0.72, 1, 0.72] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.h2
        className="projects-title"
        aria-label="Projects in web, AI, and full-stack development."
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-90px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.075, delayChildren: 0.12 } },
        }}
      >
        {words.map((word) => {
          const highlighted = word === 'full-stack' || word === 'development.';

          return (
            <motion.span
              className={`project-title-word${highlighted ? ' project-title-word--highlight' : ''}`}
              key={word}
              variants={{
                hidden: { opacity: 0, y: 36, filter: 'blur(8px)' },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
            </motion.span>
          );
        })}
      </motion.h2>
    </motion.div>
  );
}

function Projects() {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const media = gsap.matchMedia();
    // The pinned layout needs enough vertical room for the heading and a full
    // card. Short laptop and tablet viewports use the normal document flow.
    media.add('(min-width: 1025px) and (min-height: 1050px)', () => {
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 40),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${track.scrollWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => tween.kill();
    });

    return () => media.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="project-section projects-section">
      <SectionBackground variant="projects" />
      <div className="px-5 pt-24 md:px-8">
        <ProjectsHeading />
      </div>
      <div ref={trackRef} className="project-track">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card${project.featured ? ` project-card--${project.featured}` : ''}`}
            key={project.title}
            initial={{ opacity: 0, y: 60, rotateY: -8 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.8 }}
            whileHover={{ y: -14, rotateX: 2, rotateY: -3 }}
          >
            {project.image ? (
              <div className="project-image-wrap">
                <img className="project-image" src={project.image} alt={`${project.title} project preview`} />
              </div>
            ) : (
              <div className="project-visual">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
            )}
            {project.featured === 'resumecopilot' ? (
              <div className="project-card__meta">
                <span className="project-card__number">01</span>
                <p>{project.type}</p>
              </div>
            ) : <p className="project-type">{project.type}</p>}
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span className="tech-badge" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="section credentials-section">
      <SectionBackground variant="credentials" />
      <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 md:px-8">
        <div id="certifications">
          <SectionHeading kicker="Certifications" title="Proof points beyond projects." />
          <div className="mt-10 space-y-4">
            {certifications.map((item, index) => (
              <motion.div className="credential-row reveal-card" key={item} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index}>
                <span>0{index + 1}</span>
                <strong>{item}</strong>
              </motion.div>
            ))}
          </div>
        </div>
        <div id="education">
          <SectionHeading kicker="Education" title="Strong academic foundation." />
          <div className="mt-10 space-y-4">
            {education.map((item, index) => (
              <motion.div className="education-card reveal-card" key={item.degree} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={index}>
                <span>{item.detail}</span>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section pb-12">
      <SectionBackground variant="contact" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="contact-panel">
          <SectionHeading kicker="Contact" title="Let’s build something useful and ready to ship." />
          <div className="contact-grid">
            <a href={`mailto:${profile.email}`}>
              <FiMail /> {profile.email}
            </a>
            <a href={`tel:${profile.phone}`}>
              <FiPhone /> {profile.phone}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <FiGithub /> {profile.github.replace(/^https?:\/\//, '')}
            </a>
            <span>
              <FiMapPin /> {profile.location}
            </span>
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            <MagneticButton href={`mailto:${profile.email}`}>Start a conversation</MagneticButton>
            <MagneticButton href={profile.resume} download variant="secondary">
              Resume download
            </MagneticButton>
          </div>
        </div>
      </div>
      <footer className="mx-auto mt-10 flex max-w-7xl items-center justify-between px-5 text-sm text-pearl/38 md:px-8">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a className="inline-flex items-center gap-2 hover:text-mint" href="#top">
          Back to top <FiArrowUpRight />
        </a>
      </footer>
    </section>
  );
}

export default function App() {
  const progressRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.85, smoothWheel: true });
    let active = true;
    let rafId;
    const raf = (time) => {
      if (!active) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });

    gsap.utils.toArray('.reveal-card').forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 42, filter: 'blur(10px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 82%' },
        },
      );
    });

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-ink text-pearl">
      <div ref={progressRef} className="scroll-progress" />
      <Cursor />
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Credentials />
      <Contact />
    </main>
  );
}
