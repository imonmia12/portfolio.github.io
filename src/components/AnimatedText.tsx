import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = "" }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  });

  const words = text.split(' ');
  let charIndex = 0;
  const totalChars = text.length;

  return (
    <p ref={containerRef} className={`relative ${className}`}>
      {words.map((word, wordIndex) => {
        return (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {word.split('').map((char, charIdx) => {
              const start = charIndex / totalChars;
              const end = start + (1 / totalChars);
              charIndex++;
              return (
                <Character key={charIdx} char={char} progress={scrollYProgress} range={[start, end]} />
              );
            })}
            {wordIndex < words.length - 1 && (
              <Character 
                char=" " 
                progress={scrollYProgress} 
                range={[charIndex / totalChars, (charIndex + 1) / totalChars]} 
              />
            )}
            {wordIndex < words.length - 1 && (() => { charIndex++; return null; })()}
          </span>
        );
      })}
    </p>
  );
}

function Character({ char, progress, range }: any) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="invisible">{char === ' ' ? '\u00A0' : char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
}
