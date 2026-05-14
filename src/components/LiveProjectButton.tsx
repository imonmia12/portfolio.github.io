import { ExternalLink } from "lucide-react";

interface LiveProjectButtonProps {
  label?: string;
  onClick?: () => void;
  href?: string;
}

export function LiveProjectButton({ label = "Live Project", onClick, href }: LiveProjectButtonProps) {
  const className = "group rounded-full border-2 border-[#D7E2EA] bg-[#D7E2EA] text-[#0C0C0C] font-semibold uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-transparent hover:text-[#D7E2EA] transition-all duration-300 inline-flex items-center justify-center gap-3 outline-none focus-visible:ring-4 focus-visible:ring-[#D7E2EA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C] shadow-[0_0_20px_rgba(215,226,234,0.2)] hover:shadow-[0_0_30px_rgba(215,226,234,0.4)]";

  if (href) {
    return (
      <a 
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
        aria-label={`Open ${label} in a new tab`}
      >
        <span>{label}</span>
        <ExternalLink size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </a>
    );
  }

  return (
    <button 
      onClick={onClick}
      className={className}
    >
      <span>{label}</span>
      <ExternalLink size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
    </button>
  );
}

