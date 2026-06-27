import { motion } from "framer-motion";
import profilePhoto from "@assets/WhatsApp_Image_2026-06-26_at_11.21.13_PM_1782496284397.jpeg";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useTyping } from "@/hooks/use-typing";
import { 
  Download, ArrowRight, Mail, ExternalLink, 
  MapPin, Calendar, Award, Code2, Terminal, Database, Brain
} from "lucide-react";
import { 
  SiGithub, SiPython, SiHtml5, SiCss,
  SiJavascript, SiMysql, SiReact, SiNodedotjs, SiTensorflow
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const TITLES = [
  "Full Stack Developer",
  "AI Engineer",
  "Python Programmer",
  "Problem Solver",
  "DSA Solver"
];

function HeroSection() {
  const typedText = useTyping(TITLES, 100, 2000);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      
      <div className="container mx-auto px-4 z-10 relative">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <h2 className="text-xl md:text-2xl font-medium text-primary mb-4 tracking-wide">
              Hello, I'm
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-tighter">
              Reddanna Gari <br className="hidden lg:block"/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Yaswanth Kumar Reddy
              </span>
            </h1>
            
            <div className="h-12 mb-6">
              <p className="text-xl md:text-3xl font-mono text-muted-foreground">
                <span className="mr-2">&gt;</span>
                {typedText}
                <span className="animate-pulse text-primary">|</span>
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              B.Tech CSE student passionate about building AI-powered real-world solutions. 
              I combine full-stack development, machine learning, and a problem-solving mindset 
              to create impactful applications.
            </p>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/20 group">
                <a href="/resume.pdf" download>
                  Download Resume
                  <Download className="ml-2 h-4 w-4 group-hover:-translate-y-1 transition-transform" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full group">
                <a href="#projects">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg" className="rounded-full hover:bg-primary/10 hover:text-primary">
                <a href="mailto:ryaswanthkumar06@gmail.com">
                  Contact Me
                  <Mail className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-primary/30 p-2 shadow-2xl shadow-primary/20 backdrop-blur-sm bg-background/50 flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent group-hover:rotate-180 transition-transform duration-1000"></div>
              <img
                src={profilePhoto}
                alt="Yaswanth Kumar Reddy"
                className="w-full h-full rounded-full object-cover"
                style={{ objectPosition: "center 20%", filter: "brightness(1.08) contrast(1.05) saturate(1.02)" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Me</h2>
            <div className="h-px bg-border flex-1 max-w-xs"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am a fourth-year Computer Science student at <strong className="text-foreground">Kalasalingam Academy of Research and Education</strong>. 
              </p>
              <p>
                My career goal is to build intelligent, scalable applications that solve real problems — bridging the gap between AI research and production-ready software.
              </p>
              <p>
                I am eager to contribute to real-world projects and grow as a full-stack AI engineer. I enjoy tackling complex algorithms and have solved over <strong className="text-primary font-bold">100+ DSA problems on LeetCode</strong>.
              </p>
            </div>
            
            <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold mb-6 text-foreground flex items-center">
                <Terminal className="mr-2 h-5 w-5 text-primary" /> Quick Facts
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">Available for relocation / Remote</span>
                </li>
                <li className="flex items-start">
                  <Mail className="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0" />
                  <a href="mailto:ryaswanthkumar06@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">ryaswanthkumar06@gmail.com</a>
                </li>

                <li className="flex items-start">
                  <Award className="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">100+ LeetCode Solved</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const skills = [
    { name: "Python", icon: SiPython, color: "text-blue-500" },
    { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
    { name: "CSS3", icon: SiCss, color: "text-blue-400" },
    { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
    { name: "MySQL", icon: SiMysql, color: "text-cyan-600" },
    { name: "React", icon: SiReact, color: "text-cyan-400" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
    { name: "TensorFlow", icon: SiTensorflow, color: "text-orange-400" },
  ];

  const tools = ["Git", "GitHub", "VS Code", "Vercel", "Render"];

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Technical Skills</h2>
            <div className="h-px bg-border flex-1 max-w-xs"></div>
          </div>

          <p className="text-lg text-muted-foreground mb-12 text-center md:text-left max-w-2xl">
            Ready to build real-world projects — especially AI-powered and full-stack applications.
          </p>

          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-semibold mb-6 flex items-center">
                <Code2 className="mr-2 h-5 w-5 text-primary" /> Languages & Frameworks
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {skills.map((skill, index) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex flex-col items-center justify-center p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-md transition-all group"
                  >
                    <skill.icon className={`h-10 w-10 mb-4 ${skill.color} group-hover:scale-110 transition-transform`} />
                    <span className="font-medium text-foreground">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6 flex items-center">
                <Terminal className="mr-2 h-5 w-5 text-primary" /> Tools & Platforms
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <motion.span 
                    key={tool}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-medium border border-border"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const projects = [
    {
      title: "Leukemia Detection using Transfer Learning",
      description: "Deep learning model to detect leukemia from blood cell microscopy images using transfer learning (VGG16/ResNet). Achieved high classification accuracy for early-stage cancer detection.",
      tech: ["Python", "TensorFlow", "Keras", "Transfer Learning", "OpenCV"],
      github: "https://github.com/ryaswanthkumar06/LeukemiaDetection",
      live: null
    },
    {
      title: "Career Compass — AI Mentor for Future Skills",
      description: "An AI-powered platform that guides students toward future-relevant career paths by analyzing skill gaps and recommending personalized learning paths.",
      tech: ["Python", "AI/ML", "React", "Node.js"],
      github: "https://github.com/ryaswanthkumar06/CareerCompass",
      live: "https://learning-path-for-students.onrender.com/login"
    },
    {
      title: "Mini CRM",
      description: "A lightweight Customer Relationship Management system for managing contacts, interactions, and sales pipelines efficiently.",
      tech: ["HTML", "CSS", "JavaScript", "MySQL"],
      github: "https://github.com/ryaswanthkumar06/FUTURE_FS_02",
      live: null
    }
  ];

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Projects</h2>
            <div className="h-px bg-border flex-1 max-w-xs"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all group"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(t => (
                      <span key={t} className="px-2.5 py-1 text-xs font-mono text-primary bg-primary/10 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <SiGithub className="mr-2 h-4 w-4" /> Code
                      </a>
                    </Button>
                    {project.live && (
                      <Button asChild size="sm" className="flex-1">
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceEducationSection() {
  const experiences = [
    { company: "Future Intern", role: "Full Stack Web Developer Intern" },
    { company: "Novitech", role: "Data Analytics Intern" },
    { company: "Cognifyz Technologies", role: "Data Analysis Intern" },
  ];

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-bold text-foreground">Experience</h2>
              <div className="h-px bg-border flex-1"></div>
            </div>

            <div className="relative border-l border-primary/30 ml-3 space-y-8">
              {experiences.map((exp, i) => (
                <div key={i} className="relative pl-8">
                  <div className="absolute w-4 h-4 bg-background border-2 border-primary rounded-full -left-[9px] top-1"></div>
                  <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                  <p className="text-muted-foreground">{exp.company}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            id="education"
          >
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-bold text-foreground">Education</h2>
              <div className="h-px bg-border flex-1"></div>
            </div>

            <div className="relative border-l border-primary/30 ml-3 space-y-8">
              <div className="relative pl-8">
                <div className="absolute w-4 h-4 bg-background border-2 border-primary rounded-full -left-[9px] top-1"></div>
                <h3 className="text-xl font-bold text-foreground">B.Tech Computer Science Engineering</h3>
                <p className="text-primary font-medium mt-1">Kalasalingam Academy of Research and Education</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" /> 2023 – 2027</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function CertificatesSection() {
  const certs = [
    { title: "Python Programming", icon: SiPython },
    { title: "SQL & Database", icon: Database },
    { title: "Data Analytics", icon: Award },
    { title: "Machine Learning", icon: Brain },
  ];

  return (
    <section id="certificates" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Certifications & Achievements</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {certs.map((cert, i) => (
              <motion.div 
                key={cert.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-colors"
              >
                <cert.icon className="h-8 w-8 text-primary" />
                <h3 className="font-semibold text-foreground">{cert.title}</h3>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors"></div>
              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-foreground">100+ DSA Problems Solved</h3>
                  <p className="text-muted-foreground mt-1">Actively practicing problem solving on LeetCode</p>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Let's Connect</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Open to internships, collaborations, and exciting full-stack/AI projects. 
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <Button asChild size="lg" className="rounded-full px-8 py-6 text-lg mb-12 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
            <a href="mailto:ryaswanthkumar06@gmail.com">
              Say Hello <Mail className="ml-2 h-5 w-5" />
            </a>
          </Button>

          <div className="flex items-center justify-center gap-6">
            <a href="mailto:ryaswanthkumar06@gmail.com" className="p-3 bg-muted rounded-full text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
              <Mail className="h-6 w-6" />
            </a>
            <a href="https://github.com/ryaswanthkumar06" target="_blank" rel="noopener noreferrer" className="p-3 bg-muted rounded-full text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
              <SiGithub className="h-6 w-6" />
            </a>
            <a href="https://www.linkedin.com/in/reddanna-gari-yaswanth-kumar-reddy-896419385" target="_blank" rel="noopener noreferrer" className="p-3 bg-muted rounded-full text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
              <FaLinkedin className="h-6 w-6" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 border-t border-border bg-muted/30 text-center">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Reddanna Gari Yaswanth Kumar Reddy. Designed & Built with intent.
      </p>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceEducationSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
