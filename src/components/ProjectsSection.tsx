import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Twitter,
  Linkedin,
  Facebook,
} from "lucide-react";
import { LiveProjectButton } from "./";

const projects = [
  {
    num: "01",
    name: "Nextlevel Studio",
    cat: "Client",
    client: "Nextlevel Studio",
    duration: "6 weeks",
    technologies: ["React", "Three.js", "WebGL", "GSAP"],
    description:
      "A comprehensive 3D web experience tailored for Nextlevel Studio. The project involved creating immersive 3D environments that guide the user through the studio's portfolio, highlighting their commitment to cutting-edge interactive design and top-tier web performance.",
    testimonial:
      "Working with Emon was a game-changer. The 3D environments completely revitalized our studio portfolio, resulting in a 40% increase in client engagement.",
    liveUrl: "https://example.com/nextlevel",
    images: {
      left1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      left2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      right:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    },
  },
  {
    num: "02",
    name: "Aura Brand Identity",
    cat: "Personal",
    client: "Internal / Personal",
    duration: "3 weeks",
    technologies: ["Figma", "Cinema 4D", "Octane Render"],
    description:
      "Aura Brand Identity is a personal exploration into modern aesthetics. Blending minimalist typography with bold 3D abstract shapes, this project serves as a foundation for a sophisticated design system that can adapt to various digital landscapes.",
    testimonial:
      "Emon's vision for the Aura brand was spectacular! It laid the precise groundwork necessary for a sleek and modern digital design system.",
    liveUrl: "https://example.com/aura",
    images: {
      left1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      left2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      right:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    },
  },
  {
    num: "03",
    name: "Solaris Digital",
    cat: "Client",
    client: "Solaris Digital",
    duration: "8 weeks",
    technologies: ["Blender", "Unreal Engine", "React", "Framer Motion"],
    description:
      "For Solaris Digital, we developed a striking visual concept that heavily relies on lighting and realistic textures. The resulting 3D assets are utilized across their landing pages to establish a memorable brand presence and drive user conversion.",
    testimonial:
      "The lighting and textures delivered completely transformed our landing pages. We've seen an immediate uptick in our conversion rates thanks to these striking 3D assets.",
    liveUrl: "https://example.com/solaris",
    images: {
      left1:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      left2:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      right:
        "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    },
  },
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      setCurrentImageIndex(0);
      setDirection(0);
    } else {
      document.body.style.overflow = "auto"; // allow scrolling again
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedProject]);

  const images = selectedProject
    ? [
        selectedProject.images.right,
        selectedProject.images.left1,
        selectedProject.images.left2,
      ]
    : [];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 800 : -800,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 800 : -800,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentImageIndex((prev) => {
      let nextIndex = prev + newDirection;
      if (nextIndex < 0) return images.length - 1;
      if (nextIndex >= images.length) return 0;
      return nextIndex;
    });
  };

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!selectedProject || isHovered) return;
    const interval = setInterval(() => {
      paginate(1);
    }, 4000);
    return () => clearInterval(interval);
  }, [selectedProject, currentImageIndex, isHovered]);

  const handlePrevProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(
      (p) => p.num === selectedProject.num,
    );
    const prevIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    setSelectedProject(projects[prevIndex]);
    setCurrentImageIndex(0);
    setIsDetailsExpanded(false);
  };

  const handleNextProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(
      (p) => p.num === selectedProject.num,
    );
    const nextIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    setSelectedProject(projects[nextIndex]);
    setCurrentImageIndex(0);
    setIsDetailsExpanded(false);
  };

  return (
    <>
      <section
        id="projects"
        className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full pb-40 lg:pb-[30vh]"
      >
        <h2 className="hero-heading font-black uppercase text-[clamp(3rem,12vw,160px)] text-center mb-16 sm:mb-20 md:mb-28 leading-none tracking-tight">
          Project
        </h2>

        <div className="w-full max-w-6xl mx-auto flex flex-col space-y-[10vh] md:space-y-[15vh]">
          {projects.map((proj, i) => (
            <ProjectCard
              key={proj.num}
              project={proj}
              index={i}
              totalCards={projects.length}
              onClick={() => {
                setSelectedProject(proj);
                setCurrentImageIndex(0);
                setIsDetailsExpanded(false);
              }}
            />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 pointer-events-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 200,
                mass: 0.8,
              }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[30px] sm:rounded-[40px] shadow-2xl overflow-y-auto flex flex-col z-10"
            >
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 z-20">
                <button
                  onClick={handlePrevProject}
                  className="p-2 sm:p-2.5 rounded-full bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border border-[#D7E2EA]/20 text-[#D7E2EA] transition-colors"
                  aria-label="Previous project"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={handleNextProject}
                  className="p-2 sm:p-2.5 rounded-full bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border border-[#D7E2EA]/20 text-[#D7E2EA] transition-colors"
                  aria-label="Next project"
                >
                  <ChevronRight size={24} />
                </button>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 sm:p-2.5 rounded-full bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border border-[#D7E2EA]/20 text-[#D7E2EA] transition-colors sm:ml-2"
                  aria-label="Close modal"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-6 pt-20 sm:p-8 sm:pt-24 md:p-12 md:pt-24 flex flex-col gap-8 md:gap-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-10">
                  <div className="flex flex-col gap-2">
                    <span className="text-[#D7E2EA] opacity-60 uppercase text-sm sm:text-base font-medium tracking-widest">
                      {selectedProject.cat}
                    </span>
                    <h3 className="text-[#D7E2EA] font-medium uppercase text-3xl sm:text-4xl md:text-5xl leading-tight">
                      {selectedProject.name}
                    </h3>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start md:items-end gap-4 sm:items-center">
                    <div className="flex gap-3">
                      <a
                        href={`https://twitter.com/intent/tweet?text=Check out this awesome project: ${selectedProject.name}&url=${encodeURIComponent(selectedProject.liveUrl || window.location.href)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA] transition-all"
                        aria-label="Share on Twitter"
                      >
                        <Twitter size={20} />
                      </a>
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(selectedProject.liveUrl || window.location.href)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA] transition-all"
                        aria-label="Share on LinkedIn"
                      >
                        <Linkedin size={20} />
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(selectedProject.liveUrl || window.location.href)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA] transition-all"
                        aria-label="Share on Facebook"
                      >
                        <Facebook size={20} />
                      </a>
                    </div>
                    {selectedProject.liveUrl && (
                      <LiveProjectButton href={selectedProject.liveUrl} />
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <h4 className="text-[#D7E2EA]/50 uppercase text-xs sm:text-sm font-semibold tracking-widest">
                    Core Technologies
                  </h4>
                  <div className="flex flex-wrap gap-3 sm:gap-4">
                    {selectedProject.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="px-5 py-2 sm:px-6 sm:py-3 bg-[#D7E2EA]/5 border border-[#D7E2EA]/20 rounded-full text-[#D7E2EA] text-xs sm:text-sm md:text-base uppercase tracking-widest font-medium hover:bg-[#D7E2EA]/10 transition-colors cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setIsDetailsExpanded(!isDetailsExpanded)}
                  className="self-start px-6 py-2 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] text-sm uppercase tracking-wider font-medium hover:bg-[#D7E2EA]/10 transition-colors flex items-center gap-2"
                >
                  {isDetailsExpanded ? "View Less" : "View More"}
                  <motion.svg
                    animate={{ rotate: isDetailsExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </motion.svg>
                </button>

                <AnimatePresence initial={false}>
                  {isDetailsExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-8 md:gap-12 pb-4">
                        <p className="text-[#D7E2EA] font-light leading-relaxed text-base sm:text-lg md:text-xl opacity-80 max-w-4xl">
                          {selectedProject.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#D7E2EA]/10 w-full max-w-4xl">
                          <div className="flex flex-col gap-1.5">
                            <span className="text-[#D7E2EA]/50 uppercase text-xs font-semibold tracking-widest">
                              Client
                            </span>
                            <span className="text-[#D7E2EA] font-medium">
                              {selectedProject.client}
                            </span>
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <span className="text-[#D7E2EA]/50 uppercase text-xs font-semibold tracking-widest">
                              Duration
                            </span>
                            <span className="text-[#D7E2EA] font-medium">
                              {selectedProject.duration}
                            </span>
                          </div>
                        </div>

                        {selectedProject.testimonial && (
                          <div className="bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 rounded-2xl p-6 sm:p-8 relative">
                            <div className="absolute -top-4 -left-2 text-[80px] text-[#B600A8]/30 font-serif leading-none select-none">
                              "
                            </div>
                            <p className="text-[#D7E2EA] italic text-base sm:text-lg opacity-90 relative z-10 pl-6 border-l-2 border-[#B600A8]/50">
                              "{selectedProject.testimonial}"
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div
                  className="relative w-full h-[clamp(300px,50vh,600px)] rounded-[20px] sm:rounded-[30px] overflow-hidden group"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.img
                      key={currentImageIndex}
                      src={images[currentImageIndex]}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.2 },
                      }}
                      className="absolute inset-0 w-full h-full object-cover cursor-zoom-in"
                      loading="lazy"
                      onClick={() => setZoomedImage(images[currentImageIndex])}
                    />
                  </AnimatePresence>

                  <button
                    onClick={() => paginate(-1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-[#D7E2EA] opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80 z-20"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() => paginate(1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-[#D7E2EA] opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80 z-20"
                  >
                    <ChevronRight size={24} />
                  </button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setDirection(idx > currentImageIndex ? 1 : -1);
                          setCurrentImageIndex(idx);
                        }}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentImageIndex ? "bg-white" : "bg-white/40 hover:bg-white/80"}`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {zoomedImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/80"
              onClick={() => setZoomedImage(null)}
            />
            <button
              onClick={() => setZoomedImage(null)}
              className="absolute top-4 right-4 sm:top-8 sm:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-[110]"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={zoomedImage}
              alt="Zoomed project"
              className="relative z-[105] w-full max-w-7xl max-h-[90vh] object-contain rounded-xl shadow-2xl cursor-zoom-out"
              onClick={() => setZoomedImage(null)}
            />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function ProjectCard({
  project,
  index,
  totalCards,
  onClick,
}: {
  project: any;
  index: number;
  totalCards: number;
  onClick: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-[75vh] sm:h-[80vh] lg:h-[85vh] flex justify-center items-start sticky top-20 sm:top-24 md:top-32"
      style={{ top: `calc(4rem + ${index * 20}px)` }}
    >
      <motion.div
        onClick={onClick}
        style={{ scale }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        whileHover={{
          scale: 1.02,
          borderColor: "#FFFFFF",
          boxShadow: "0px 0px 30px rgba(215,226,234,0.3)",
          transition: { duration: 0.3, ease: "easeOut" },
        }}
        className="w-full h-full flex flex-col rounded-[32px] sm:rounded-[40px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-3 sm:p-6 md:p-8 transform-gpu origin-top cursor-pointer overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-8 md:mb-10 gap-3 sm:gap-4 shrink-0">
          <div className="flex items-center gap-3 sm:gap-6 md:gap-8">
            <span className="font-black text-[#D7E2EA] text-[clamp(2.5rem,8vw,100px)] leading-none">
              {project.num}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-[#D7E2EA] opacity-60 uppercase text-[10px] sm:text-xs font-medium tracking-widest">
                {project.cat}
              </span>
              <h3 className="text-[#D7E2EA] font-medium uppercase text-lg sm:text-2xl md:text-3xl lg:text-4xl leading-tight">
                {project.name}
              </h3>
            </div>
          </div>
          <div
            className="self-end sm:self-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <LiveProjectButton />
          </div>
        </div>

        <div className="flex flex-row gap-2 sm:gap-4 md:gap-6 w-full flex-grow overflow-hidden min-h-[250px]">
          <div className="w-[40%] flex flex-col gap-2 sm:gap-4 md:gap-6 h-full">
            <div className="w-full flex-[0.4] rounded-[16px] sm:rounded-[24px] md:rounded-[32px] overflow-hidden group relative">
              <img
                src={project.images.left1}
                alt="Project visual 1"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="w-full flex-[0.6] rounded-[16px] sm:rounded-[24px] md:rounded-[32px] overflow-hidden group relative">
              <img
                src={project.images.left2}
                alt="Project visual 2"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
          <div className="w-[60%] flex h-full">
            <div className="w-full h-full rounded-[16px] sm:rounded-[24px] md:rounded-[32px] overflow-hidden group relative">
              <img
                src={project.images.right}
                alt="Project visual main"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
