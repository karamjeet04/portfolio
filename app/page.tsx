"use client";
import Navbar from "./components/Navbar";
import SkillCardSection from "./components/SkillCardSection";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import CreativeWork from "./components/CreativeWork";
import PageLoader from "./animations/PageLoader";
import AuroraBackground from "./animations/AuroraBackground";
import ParticleBackground from "./animations/ParticleBackground";
import CursorGlow from "./animations/CursorGlow";
// import AnimatedHero from "./components/AnimatedHero";
import MarqueeSlider from "./animations/MarqueeSlider";
import TiltCard from "./animations/TiltCard";
import ScrollReveal from "./animations/ScrollReveal";
import AnimatedHero from "./animations/AnimatedHero";
import { Box, Container, Typography, Stack, Chip } from "@mui/material";

export default function Home() {
  return (
    <>
      {/* <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact /> */}
      <>
        {/* 1. Page intro loader — plays once, then unmounts */}
        <PageLoader name="React" duration={2200} />

        {/* 2. Fixed full-screen backgrounds (z-index 0) */}
        <AuroraBackground />
        {/* <ParticleBackground /> */}

        {/* 3. Cursor glow — follows mouse */}
        {/* <CursorGlow /> */}

        {/* 4. All page content sits above backgrounds (z-index 2+) */}
        <Box sx={{ position: "relative", zIndex: 2 }}>
          <Navbar />

          {/* Hero with TypewriterText + ScrollReveal + CountUp */}
          <AnimatedHero />

          {/* Skills section with MarqueeSlider replacing the chip grid */}
          <Box id="skills" sx={{ py: { xs: 6, md: 10 } }}>
            <Container
              style={{
                marginTop: "0px",
                paddingTop: "0px",
              }}
            >
              {/* <ScrollReveal> */}
              <Typography variant="overline" color="primary.main">
                Expertise
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 500,
                  mt: 0.5,
                  mb: 4,
                  fontSize: {
                    xs: "1.8rem",
                    md: "2.2rem",
                  },
                }}
              >
                Skills & technologies
              </Typography>
              {/* </ScrollReveal> */}
              {/* ← Infinite scrolling skill marquee */}
              <MarqueeSlider speed={28} />
              <SkillCardSection />
            </Container>
          </Box>

          {/* Projects with TiltCard */}
          <Box id="projects" sx={{ py: { xs: 6, md: 10 } }}>
            <Container>
              <ScrollReveal>
                <Typography
                  variant="overline"
                  sx={{
                    color: "primary.main",
                    letterSpacing: 3,
                  }}
                >
                  Work
                </Typography>

                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 500,
                    mt: 0.5,
                    mb: "20px",
                    fontSize: {
                      xs: "1.8rem",
                      md: "2.2rem",
                    },
                  }}
                >
                  Featured projects
                </Typography>
              </ScrollReveal>
              <Stack spacing={2}>
                {[
                  {
                    title: "E-Commerce",
                    desc: "Shop, Finance, Pickup or Deliver Your Boat web app with GraphQL & containerised microservices.",
                    stack: ["React.js", "GraphQL", "Docker"],
                    link: "https://boatzon.com/",
                  },
                  {
                    title: "Analytics Dashboard",
                    desc: "Real-time data viz with Highcharts, Redux Toolkit & Core Web Vitals optimization.",
                    stack: ["Next.js", "TypeScript", "Highcharts"],
                    link: "https://diggrowth.com/",
                  },
                ].map((p, i) => (
                  <ScrollReveal key={p.title} delay={i * 100} direction="left">
                    {/* ← TiltCard wraps each project */}
                    <TiltCard>
                      <Box
                        onClick={() => window.open(p.link, "_blank")}
                        sx={{ cursor: "pointer", p: 2.5 }}
                      >
                       <Typography
  sx={{
    fontWeight: 500,
    color: "text.primary",
  }}
>
  {p.title}
</Typography>

<Typography
  variant="body2"
  sx={{
    color: "text.secondary",
    mt: 1,
    fontSize: "0.82rem",
  }}
>
  {p.desc}
</Typography>

<Stack
  direction="row"
  spacing={0.75}
  sx={{
    mt: 1.5,
    cursor: "pointer",
  }}
>
                          {p.stack.map((t) => (
                            <Chip
                              key={t}
                              label={t}
                              size="small"
                              sx={{
                                height: 22,
                                fontSize: "0.68rem",
                                bgcolor: "rgba(124,58,237,0.1)",
                                color: "primary.main",
                                borderRadius: 1,
                              }}
                            />
                          ))}
                        </Stack>
                      </Box>
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </Stack>
            </Container>
          </Box>
          <CreativeWork />
          <ScrollReveal>
            <Experience />
          </ScrollReveal>
          <ScrollReveal>
            <Contact />
          </ScrollReveal>
        </Box>
      </>
    </>
  );
}

// const skills = [
//   {
//     title: "Frontend Development",
//     items: ["React", "Angular", "TypeScript", "JavaScript", "Flutter"],
//     levels: ["Advanced", "Advanced", "Advanced", "Expert", "Proficient"],
//   },
//   {
//     title: "Backend Development",
//     items: ["Node.js", "Next.js", "Python", "NestJS", "Spring Boot"],
//     levels: ["Advanced", "Advanced", "Advanced", "Advanced", "Proficient"],
//   },
//   {
//     title: "Cloud & DevOps",
//     items: ["AWS", "Azure", "Google Cloud", "Docker", "CI/CD"],
//     levels: ["Advanced", "Advanced", "Proficient", "Advanced", "Advanced"],
//   },
//   {
//     title: "Databases",
//     items: ["PostgreSQL", "MongoDB", "MySQL", "OracleDB", "Supabase"],
//     levels: ["Advanced", "Advanced", "Advanced", "Proficient", "Proficient"],
//   },
//   {
//     title: "AI & ML",
//     items: ["LangChain", "OpenAI APIs", "Vector Embeddings", "Python ML"],
//     levels: ["Advanced", "Advanced", "Advanced", "Proficient"],
//   },
//   {
//     title: "Tools & Others",
//     items: ["Git", "Linux", "Vagrant", "Agile/Scrum"],
//     levels: ["Expert", "Expert", "Proficient", "Advanced"],
//   },
// ];

// const achievements = [
//   {
//     icon: "🩷",
//     title: "Azure OpenAI: Generative AI Models",
//     issuer: "Microsoft",
//     date: "Feb 2024",
//     description: "Hands-on certification in deploying and integrating Azure-hosted LLMs.",
//   },
//   {
//     icon: "🐳",
//     title: "Docker Foundations Professional Certificate",
//     issuer: "Docker",
//     date: "Nov 2023",
//     description: "Validated containerization and deployment skills using Docker.",
//   },
//   {
//     icon: "📸",
//     title: "AI/ML Specialization",
//     issuer: "Coursera",
//     date: "Mar 2023",
//     description: "Advanced machine learning and artificial intelligence concepts.",
//   },
//   {
//     icon: "🔗",
//     title: "LangChain Developer Badge",
//     issuer: "LangChain",
//     date: "Jul 2024",
//     description: "Built and deployed GenAI apps using LangChain and vector databases.",
//   },
// ];

// const experience = [
//   {
//     role: "Developer",
//     company: "Thoughtworks",
//     period: "2024 – Present",
//     description:
//       "Working on full-stack development and Generative AI integrations. Building scalable systems and contributing to open-source tooling.",
//   },
//   {
//     role: "Software Engineer",
//     company: "Finista",
//     period: "2021 – 2024",
//     description:
//       "Developed GenAI tools, integrated analytics platforms, resolved memory issues with Vagrant, and launched an evidence collection app.",
//   },
//   {
//     role: "Software Developer Intern",
//     company: "Apivince Inc",
//     period: "2022",
//     description:
//       "Built Django-based candidate verification portal, redesigned UI, and implemented unit testing.",
//   },
//   {
//     role: "Software Developer Intern",
//     company: "Campld Systems Inc",
//     period: "2020",
//     description:
//       "Integrated Zoom SDK into Java/React app, tested deployments on Docker/Cloud, and improved scalability.",
//   },
// ];

// const projects = [
//   {
//     name: "Resume Builder",
//     description:
//       "AI-powered resume builder that generates tailored resumes based on job descriptions.",
//     links: ["GitHub", "Live Demo"],
//   },
//   {
//     name: "AISearch",
//     description:
//       "RAG-based AI search engine using vector embeddings and local/Azure-hosted models.",
//     links: ["GitHub"],
//   },
//   {
//     name: "Snap2Excel",
//     description:
//       "Tool that converts screenshots into Excel sheets and structured SQL queries.",
//     links: ["GitHub"],
//   },
//   {
//     name: "LookingForTeam Discord Bot",
//     description:
//       "Multiplayer matchmaking bot built in TypeScript, serving 4,000+ users.",
//     links: ["GitHub"],
//   },
//   {
//     name: "JavaScript In-Browser Interpreter",
//     description:
//       "Real-time JS interpreter using TypeScript and a lightweight WASM.",
//     links: ["GitHub", "Live Demo"],
//   },
//   {
//     name: "Rider's Club",
//     description:
//       "A Flutter-based riding club management app with event scheduling, member management, and ride tracking.",
//     links: ["GitHub"],
//   },
// ];

// export default function Home() {
//   return (
//     <main className="portfolio">

//       {/* ================= NAVBAR ================= */}
//       <nav className="navbar">
//         <div className="nav-inner">
//           <a href="#home" className="brand">Karamjeet Singh</a>

//           <div className="nav-links">
//             {["Home", "About", "Skills", "Experience", "Projects", "Contact"].map(
//               (item) => (
//                 <a key={item} href={`#${item.toLowerCase()}`}>
//                   {item}
//                 </a>
//               )
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* ================= HERO SECTION ================= */}
//       <section className="hero" id="home">
//         <div className="hero-content">
//           <h1 className="animated-name">Karamjeet Singh</h1>
//           <h3>Developer @ Bajaj Finserv | Full Stack | Generative AI</h3>

//           <p>
//             Engineering scalable systems with modern frameworks and
//             AI-powered innovation
//           </p>

//           <div className="hero-buttons">
//             <a href="#projects" className="btn primary">
//               View My Projects <span>➜</span>
//             </a>
//             <a href="/resume.pdf" className="btn">
//               View Resume 📄
//             </a>
//             <a href="#contact" className="btn">
//               Read My Blog 🔥
//             </a>
//           </div>

//           <a href="#about" className="scroll-indicator">
//             <span></span>
//           </a>
//         </div>
//       </section>

//       {/* ================= ABOUT SECTION ================= */}
//       <section className="section about-section" id="about">
//         <h2>About Me</h2>
//         <div className="about-card">
//           <p>
//             I build intelligent applications that bridge the gap between
//             complex data and human usability. With a deep interest in
//             modern software development, I enjoy building scalable,
//             maintainable applications using modern technologies.
//             I focus on clean architecture, optimized solutions,
//             and turning ideas into production-ready products.
//           </p>
//         </div>
//       </section>

//       {/* ================= TECHNICAL SKILLS SECTION ================= */}
//       <section className="section" id="skills">
//         <h2>Technical Skills</h2>

//         <div className="skills-grid">
//           {skills.map((group) => (
//             <div className="skill-card" key={group.title}>
//               <h4>{group.title}</h4>

//               {group.items.map((skill, index) => (
//                 <div className="skill-item" key={skill}>
//                   <div className="skill-info">
//                     <span>{skill}</span>
//                     <span className={`level ${group.levels[index].toLowerCase()}`}>
//                       {group.levels[index]}
//                     </span>
//                   </div>
//                   <div className="skill-bar">
//                     <span
//                       style={{
//                         width:
//                           group.levels[index] === "Expert"
//                             ? "95%"
//                             : group.levels[index] === "Advanced"
//                             ? "85%"
//                             : "65%",
//                       }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ================= ACHIEVEMENTS SECTION ================= */}
//       <section className="section" id="achievements">
//         <h2>Achievements & Certifications</h2>

//         <div className="achievement-grid">
//           {achievements.map((item) => (
//             <div className="achievement-card" key={item.title}>
//               <div className="achievement-heading">
//                 <span className="achievement-icon">{item.icon}</span>
//                 <div>
//                   <h4>{item.title}</h4>
//                   <small>{item.issuer} · {item.date}</small>
//                 </div>
//               </div>
//               <p>{item.description}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ================= PROFESSIONAL EXPERIENCE SECTION ================= */}
//       <section className="section" id="experience">
//         <h2>Professional Experience</h2>

//         <div className="timeline">
//           {experience.map((item) => (
//             <div className="timeline-item" key={item.company}>
//               <div className="timeline-dot"></div>

//               <article className="experience-card">
//                 <div className="experience-heading">
//                   <h4>{item.role}</h4>
//                   <span>{item.period}</span>
//                 </div>
//                 <small>{item.company}</small>
//                 <p>{item.description}</p>
//               </article>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ================= FEATURED PROJECTS SECTION ================= */}
//       <section className="section" id="projects">
//         <h2>Featured Projects</h2>

//         <div className="projects-grid">
//           {projects.map((project) => (
//             <article className="project-card" key={project.name}>
//               <h4>{project.name}</h4>
//               <p>{project.description}</p>

//               <div className="project-links">
//                 {project.links.map((link) => (
//                   <a
//                     href="#contact"
//                     key={link}
//                     className={link === "Live Demo" ? "live-link" : ""}
//                   >
//                     {link === "GitHub" ? "◉ " : "↗ "}
//                     {link}
//                   </a>
//                 ))}
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

//       {/* ================= CONTACT SECTION ================= */}
//       <section className="section contact-section" id="contact">
//         <h2>Let's Connect</h2>

//         <div className="contact-grid">
//           <form className="contact-form">
//             <h3>Send Me a Message</h3>

//             <label htmlFor="name">Name</label>
//             <input id="name" type="text" placeholder="Your Name" />

//             <label htmlFor="email">Email</label>
//             <input id="email" type="email" placeholder="your.email@example.com" />

//             <label htmlFor="message">Message</label>
//             <textarea id="message" placeholder="Your message..."  />

//             <button type="button" className="btn primary">
//               Send Message
//             </button>
//           </form>

//           <div className="contact-info">
//             <p>
//               Interested in collaborating or discussing innovative tech
//               solutions? I'd love to hear from you!
//             </p>

//             <a href="https://github.com/">◉ &nbsp; GitHub</a>
//             <a href="https://linkedin.com/">▣ &nbsp; LinkedIn</a>
//             <a href="#projects">▣ &nbsp; Blog</a>
//             <a href="/resume.pdf">▯ &nbsp; Resume</a>
//           </div>
//         </div>
//       </section>

//       {/* ================= FOOTER ================= */}
//       <footer className="footer">
//         <p>© 2026 Karam. Built with Next.js & Tailwind CSS.</p>
//       </footer>

//       <a href="#home" className="back-to-top">↑</a>

//       {/* ================= GLOBAL STYLES ================= */}
//       <style jsx global>{`
//         * {
//           box-sizing: border-box;
//           margin: 0;
//           padding: 0;
//         }

//         html {
//           scroll-behavior: smooth;
//           scroll-padding-top: 65px;
//         }

//         body {
//           background: #1e293b;
//           color: #e2e8f0;
//           font-family: Inter, Arial, Helvetica, sans-serif;
//           font-size: 14px;
//         }

//         .portfolio {
//           min-height: 100vh;
//           background: linear-gradient(
//             115deg,
//             #1e293b 0%,
//             #1b2638 50%,
//             #172033 100%
//           );
//           overflow: hidden;
//         }

//         /* NAVBAR */
//         .navbar {
//           position: sticky;
//           top: 0;
//           z-index: 100;
//           height: 58px;
//           background: rgba(15, 23, 42, 0.94);
//           border-bottom: 1px solid rgba(148, 163, 184, 0.1);
//           backdrop-filter: blur(12px);
//         }

//         .nav-inner {
//           max-width: 1100px;
//           height: 100%;
//           margin: auto;
//           padding: 0 24px;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .brand {
//           color: #60a5fa;
//           font-weight: 700;
//           text-decoration: none;
//         }
// .animated-name {
//   display: inline-block;
//   position: relative;
//   width: 0;
//   overflow: hidden;
//   white-space: nowrap;
//   animation: typing 3s steps(15, end) infinite;
// }

// .animated-name::after {
//   content: "_";
//   position: absolute;
//   right: 0;
//   bottom: 0;
//   animation: blink 0.7s step-end infinite;
// }

// @keyframes typing {
//   0% {
//     width: 0;
//   }
//   80%, 100% {
//     width: 15ch;
//   }
// }

// @keyframes blink {
//   50% {
//     opacity: 0;
//   }
// }

//         .nav-links {
//           display: flex;
//           gap: 28px;
//         }

//         .nav-links a {
//           color: #cbd5e1;
//           font-size: 16px;
//           text-decoration: none;
//           transition: color 0.2s;
//         }

//         .nav-links a:hover,
//         .nav-links a:first-child {
//           color: #60a5fa;
//         }

//         /* HERO */
//         .hero {
//           min-height: 470px;
//           height: 100vh;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           text-align: center;
//           background: linear-gradient(
//             110deg,
//             #172746 0%,
//             #163b48 55%,
//             #174d40 100%
//           );
//           padding: 75px 20px 30px;
//         }

//         .hero-content {
//           max-width: 750px;
//           width: 100%;
//         }

//         .hero h1 {
//           font-size: clamp(38px, 5vw, 54px);
//           font-weight: 800;
//           margin-bottom: 16px;
//           background: linear-gradient(90deg, #60a5fa, #34d399);
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//         }

//         .hero h3 {
//           font-size: 17px;
//           font-weight: 400;
//           margin-bottom: 12px;
//           color: #e2e8f0;
//         }

//         .hero p {
//           color: #94a3b8;
//           line-height: 1.7;
//           margin: auto;
//           max-width: 550px;
//         }

//         .hero-buttons {
//           display: flex;
//           justify-content: center;
//           flex-wrap: wrap;
//           gap: 14px;
//           margin-top: 30px;
//         }

//         .btn {
//           display: inline-flex;
//           justify-content: center;
//           align-items: center;
//           gap: 9px;
//           padding: 12px 22px;
//           border-radius: 30px;
//           background: #172033;
//           border: 1px solid rgba(148, 163, 184, 0.12);
//           color: #f8fafc;
//           text-decoration: none;
//           font-size: 16px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: transform 0.2s, opacity 0.2s;
//         }

//         .btn:hover {
//           transform: translateY(-3px);
//           opacity: 0.9;
//         }

//         .btn.primary {
//           background: linear-gradient(100deg, #2563eb, #059669);
//           border: none;
//         }

//         .scroll-indicator {
//           display: flex;
//           justify-content: center;
//           margin-top: 60px;
//         }

//         .scroll-indicator span {
//           width: 17px;
//           height: 32px;
//           border: 1px solid #94a3b8;
//           border-radius: 12px;
//           position: relative;
//         }

//         .scroll-indicator span::after {
//           content: "";
//           position: absolute;
//           width: 3px;
//           height: 7px;
//           background: #94a3b8;
//           left: 6px;
//           top: 6px;
//           border-radius: 5px;
//         }

//         /* COMMON SECTION */
//         .section {
//           max-width: 1100px;
//           margin: auto;
//           padding: 85px 24px;
//         }

//         .section h2 {
//           text-align: center;
//           font-size: clamp(25px, 3vw, 34px);
//           font-weight: 750;
//           margin-bottom: 42px;
//           background: linear-gradient(90deg, #60a5fa, #34d399);
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//         }

//         /* ABOUT */
//         .about-card {
//           max-width: 780px;
//           margin: auto;
//           padding: 32px 38px;
//           background: rgba(15, 23, 42, 0.48);
//           border: 1px solid rgba(148, 163, 184, 0.07);
//           border-radius: 14px;
//           box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
//           text-align: center;
//         }

//         .about-card p {
//           color: #cbd5e1;
//           line-height: 1.85;
//           font-size: 14px;
//         }

//         /* TECHNICAL SKILLS */
//         .skills-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 22px;
//         }

//         .skill-card {
//           background: rgba(15, 23, 42, 0.56);
//           border: 1px solid rgba(148, 163, 184, 0.07);
//           padding: 24px;
//           border-radius: 12px;
//           box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
//         }

//         .skill-card h4 {
//           color: #60a5fa;
//           font-size: 15px;
//           margin-bottom: 22px;
//         }

//         .skill-item {
//           margin-bottom: 17px;
//         }

//         .skill-info {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           gap: 8px;
//           font-size: 12px;
//           color: #e2e8f0;
//           margin-bottom: 7px;
//         }

//         .level {
//           padding: 3px 9px;
//           border-radius: 12px;
//           font-size: 10px;
//           font-weight: 700;
//           color: white;
//           background: #2563eb;
//         }

//         .level.expert {
//           background: #059669;
//         }

//         .level.proficient {
//           background: #9333ea;
//         }

//         .skill-bar {
//           height: 4px;
//           background: #334155;
//           border-radius: 5px;
//           overflow: hidden;
//         }

//         .skill-bar span {
//           display: block;
//           height: 100%;
//           background: linear-gradient(90deg, #2563eb, #60a5fa);
//           border-radius: 5px;
//         }

//         /* ACHIEVEMENTS */
//         .achievement-grid {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 20px;
//         }

//         .achievement-card {
//           background: rgba(15, 23, 42, 0.55);
//           padding: 25px;
//           border: 1px solid rgba(148, 163, 184, 0.07);
//           border-radius: 12px;
//           transition: transform 0.2s;
//         }

//         .achievement-card:hover,
//         .project-card:hover {
//           transform: translateY(-4px);
//         }

//         .achievement-heading {
//           display: flex;
//           gap: 14px;
//           align-items: flex-start;
//         }

//         .achievement-icon {
//           font-size: 23px;
//         }

//         .achievement-card h4 {
//           font-size: 14px;
//           color: #f1f5f9;
//           margin-bottom: 8px;
//         }

//         .achievement-card small {
//           color: #60a5fa;
//           font-size: 11px;
//         }

//         .achievement-card p {
//           color: #94a3b8;
//           font-size: 12px;
//           line-height: 1.7;
//           margin-top: 16px;
//         }

//         /* PROFESSIONAL EXPERIENCE */
//         .timeline {
//           max-width: 780px;
//           margin: auto;
//           border-left: 1px solid #334155;
//           padding-left: 30px;
//         }

//         .timeline-item {
//           position: relative;
//           margin-bottom: 28px;
//         }

//         .timeline-dot {
//           position: absolute;
//           width: 12px;
//           height: 12px;
//           border: 2px solid #3b82f6;
//           background: #1e293b;
//           border-radius: 50%;
//           left: -37px;
//           top: 18px;
//         }

//         .experience-card {
//           background: rgba(15, 23, 42, 0.56);
//           padding: 22px;
//           border-radius: 12px;
//           border: 1px solid rgba(148, 163, 184, 0.07);
//         }

//         .experience-heading {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           gap: 12px;
//           margin-bottom: 8px;
//         }

//         .experience-heading h4 {
//           font-size: 15px;
//           color: #f8fafc;
//         }

//         .experience-heading span {
//           font-size: 11px;
//           color: #94a3b8;
//           white-space: nowrap;
//         }

//         .experience-card small {
//           color: #60a5fa;
//         }

//         .experience-card p {
//           color: #cbd5e1;
//           font-size: 12px;
//           line-height: 1.8;
//           margin-top: 16px;
//         }

//         /* FEATURED PROJECTS */
//         .projects-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 20px;
//         }

//         .project-card {
//           background: rgba(15, 23, 42, 0.58);
//           padding: 24px;
//           border-radius: 12px;
//           border: 1px solid rgba(148, 163, 184, 0.07);
//           transition: transform 0.2s;
//         }

//         .project-card h4 {
//           color: #f1f5f9;
//           font-size: 15px;
//           margin-bottom: 12px;
//         }

//         .project-card p {
//           color: #94a3b8;
//           font-size: 12px;
//           line-height: 1.8;
//           min-height: 65px;
//         }

//         .project-links {
//           display: flex;
//           gap: 10px;
//           flex-wrap: wrap;
//           margin-top: 20px;
//         }

//         .project-links a {
//           text-decoration: none;
//           color: #60a5fa;
//           font-size: 11px;
//           padding: 6px 11px;
//           border: 1px solid #334155;
//           border-radius: 20px;
//         }

//         .project-links .live-link {
//           color: #34d399;
//         }

//         /* CONTACT */
//         .contact-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 60px;
//           align-items: center;
//         }

//         .contact-form {
//           padding: 28px;
//           border-radius: 12px;
//           background: rgba(15, 23, 42, 0.58);
//           border: 1px solid rgba(148, 163, 184, 0.07);
//         }

//         .contact-form h3 {
//           color: #f8fafc;
//           font-size: 18px;
//           margin-bottom: 20px;
//         }

//         .contact-form label {
//           display: block;
//           color: #cbd5e1;
//           font-size: 12px;
//           margin: 14px 0 7px;
//         }

//         .contact-form input,
//         .contact-form textarea {
//           width: 100%;
//           background: #1e293b;
//           border: 1px solid #334155;
//           border-radius: 7px;
//           padding: 12px;
//           color: white;
//           font: inherit;
//           font-size: 12px;
//           outline: none;
//         }

//         .contact-form input:focus,
//         .contact-form textarea:focus {
//           border-color: #3b82f6;
//         }

//         .contact-form textarea {
//           resize: vertical;
//         }

//         .contact-form button {
//           width: 100%;
//           margin-top: 18px;
//         }

//         .contact-info p {
//           color: #94a3b8;
//           line-height: 1.9;
//           margin-bottom: 25px;
//         }

//         .contact-info a {
//           display: block;
//           padding: 14px 8px;
//           border-bottom: 1px solid #334155;
//           color: #cbd5e1;
//           text-decoration: none;
//           font-size: 16px;
//           transition: color 0.2s;
//         }

//         .contact-info a:hover {
//           color: #60a5fa;
//         }

//         /* FOOTER */
//         .footer {
//           text-align: center;
//           padding: 30px 20px;
//           color: #64748b;
//           font-size: 11px;
//           border-top: 1px solid rgba(148, 163, 184, 0.07);
//         }

//         .back-to-top {
//           position: fixed;
//           right: 22px;
//           bottom: 22px;
//           width: 40px;
//           height: 40px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: linear-gradient(135deg, #2563eb, #059669);
//           color: white;
//           text-decoration: none;
//           border-radius: 50%;
//           font-size: 20px;
//           z-index: 50;
//         }

//         /* RESPONSIVE DESIGN */
//         @media (max-width: 768px) {
//           .nav-inner {
//             padding: 0 16px;
//           }

//           .nav-links {
//             gap: 12px;
//           }

//           .nav-links a {
//             font-size: 11px;
//           }

//           .skills-grid,
//           .projects-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .contact-grid {
//             gap: 30px;
//           }
//         }

//         @media (max-width: 520px) {
//           .navbar {
//             height: auto;
//             min-height: 58px;
//           }

//           .nav-inner {
//             flex-direction: column;
//             gap: 12px;
//             padding: 12px;
//           }

//           .nav-links {
//             width: 100%;
//             justify-content: center;
//             flex-wrap: wrap;
//             gap: 14px;
//           }

//           .hero {
//             min-height: 430px;
//           }

//           .hero h3 {
//             font-size: 14px;
//           }

//           .hero-buttons {
//             gap: 9px;
//           }

//           .btn {
//             padding: 11px 15px;
//             font-size: 11px;
//           }

//           .section {
//             padding: 60px 18px;
//           }

//           .skills-grid,
//           .projects-grid,
//           .achievement-grid,
//           .contact-grid {
//             grid-template-columns: 1fr;
//           }

//           .about-card {
//             padding: 24px 18px;
//           }

//           .experience-heading {
//             align-items: flex-start;
//             flex-direction: column;
//           }

//           .contact-grid {
//             gap: 35px;
//           }
//         }
//       `}</style>
//     </main>
//   );
// }
