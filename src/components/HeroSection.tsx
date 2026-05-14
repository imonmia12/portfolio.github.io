import { FadeIn, ContactButton, Magnet } from './';

export function HeroSection() {
  return (
    <section className="h-screen flex flex-col overflow-x-clip relative w-full">
      {/* Navbar */}
      <FadeIn delay={0} y={-20}>
        <nav className="flex justify-start gap-5 sm:gap-8 md:gap-12 w-full px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
          {["About", "Services", "Projects", "Contact"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              onClick={(e) => {
                e.preventDefault();
                if (item === 'Contact') {
                  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                } else {
                  document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`hover:opacity-70 transition-opacity duration-200 cursor-pointer ${item === 'Contact' ? 'ml-auto' : ''}`}
            >
              {item}
            </a>
          ))}
        </nav>
      </FadeIn>
      
      {/* Spacer to push content down and form the flex layout */}
      <div className="flex-grow flex flex-col justify-between">
        {/* Heading */}
        <div className="overflow-hidden mt-6 sm:mt-4 md:-mt-5">
          <FadeIn delay={0.15} y={40} className="w-full">
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] text-center">
              Hi, i'm EMON
            </h1>
          </FadeIn>
        </div>
        
        {/* Bottom bar */}
        <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 relative z-20">
          <FadeIn delay={0.35} y={20}>
            <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px] text-[clamp(0.75rem,1.4vw,1.5rem)]">
              a 3d creator driven by crafting striking and unforgettable projects
            </p>
          </FadeIn>
          
          <FadeIn delay={0.5} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>

      {/* Hero Portrait */}
      <FadeIn delay={0.6} y={30} className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
        <Magnet padding={150} strength={3} className="w-[280px] h-[300px] sm:w-[338px] sm:h-[356px]">
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png" 
            alt="Emon Portrait" 
            className="w-full h-full object-cover pointer-events-none"
          />
        </Magnet>
      </FadeIn>
    </section>
  );
}
