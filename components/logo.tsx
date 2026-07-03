import { cn } from "@/lib/utils";

export function Logo({ className, wordmark = true }: { className?: string; wordmark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-sm">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 19V5.5A1.5 1.5 0 0 1 6.5 4H18a1 1 0 0 1 1 1v11" />
          <path d="M5 19a2 2 0 0 0 2 2h12" />
          <path d="M9 9h6M9 13h4" />
        </svg>
      </div>
      {wordmark && (
        <span className="text-[17px] font-bold tracking-tight">
          Orb<span className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">iq</span>
        </span>
      )}
    </div>
  );
}
