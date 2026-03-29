import * as React from "react";
import { cn } from "../../lib/utils";

interface ButtonCtaProps {
  label?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  children?: React.ReactNode;
}

function ButtonCta({ label = "Get Estimate", className, onClick, type = "button", ...props }: ButtonCtaProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "group relative h-10 px-6 rounded-full overflow-hidden transition-all duration-500 cursor-pointer",
        className
      )}
      {...props}
    >
      {/* Border gradient */}
      <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-b from-[#5a4a1a] via-[#141210] to-[#1a2a16]">
        <div className="absolute inset-0 bg-[#141210] rounded-full opacity-90" />
      </div>

      <div className="absolute inset-[2px] bg-[#141210] rounded-full opacity-95" />

      {/* Gradient layers */}
      <div className="absolute inset-[2px] bg-gradient-to-r from-[#141210] via-[#1a1610] to-[#141210] rounded-full opacity-90" />
      <div className="absolute inset-[2px] bg-gradient-to-b from-[#5a4a1a]/40 via-[#1a1610] to-[#1a2a16]/30 rounded-full opacity-80" />
      <div className="absolute inset-[2px] bg-gradient-to-br from-[#d4a017]/10 via-[#1a1610] to-[#1a2a16]/50 rounded-full" />

      {/* Inner shadow */}
      <div className="absolute inset-[2px] shadow-[inset_0_0_15px_rgba(212,160,23,0.15)] rounded-full" />

      {/* Text */}
      <div className="relative flex items-center justify-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider bg-gradient-to-b from-[#e8b84a] to-[#d4a017] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(212,160,23,0.4)]">
          {label}
        </span>
      </div>

      {/* Hover effect */}
      <div className="absolute inset-[2px] opacity-0 transition-opacity duration-300 bg-gradient-to-r from-[#1a2a16]/20 via-[#d4a017]/10 to-[#1a2a16]/20 group-hover:opacity-100 rounded-full" />
    </button>
  );
}

export { ButtonCta };
