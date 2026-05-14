import { motion } from 'motion/react';
import { Instagram, Linkedin, Github, Mail, Facebook } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function FooterSection() {
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/md.emon.mia.616902' },
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/imonmia77' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/imon-mia-177a0438a' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/imonmia12' },
    { name: 'Email', icon: Mail, href: 'mailto:imonmia206@gmail.com' },
  ];

  return (
    <section id="contact" className="w-full bg-[#0C0C0C] py-20 px-6 sm:px-10 border-t border-[#D7E2EA]/10 flex flex-col items-center justify-center relative z-20">
      <FadeIn delay={0} y={20} className="flex flex-col items-center gap-10 max-w-4xl w-full">
        <h2 className="text-[#D7E2EA] font-medium text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider text-center">
          Let's Connect
        </h2>
        
        <p className="text-[#D7E2EA]/60 text-center text-lg max-w-2xl font-light">
          Open for new opportunities and collaborations. Feel free to reach out through any of the platforms below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 mt-4">
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
              whileHover={{ 
                y: -5,
                scale: 1.1,
                boxShadow: "0 10px 25px -5px rgba(215, 226, 234, 0.2)",
                borderColor: "#D7E2EA",
                backgroundColor: "rgba(215, 226, 234, 0.1)"
              }}
              className="p-4 sm:p-5 border border-[#D7E2EA]/20 rounded-full text-[#D7E2EA] bg-[#0C0C0C] transition-all flex items-center justify-center group"
              aria-label={social.name}
            >
              <social.icon className="w-6 h-6 sm:w-7 sm:h-7 opacity-80 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={0.3} y={10} className="w-full mt-24 flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[#D7E2EA]/10 text-sm text-[#D7E2EA]/40">
        <p>© {new Date().getFullYear()} EMON Studio. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Crafted with passion</p>
      </FadeIn>
    </section>
  );
}
