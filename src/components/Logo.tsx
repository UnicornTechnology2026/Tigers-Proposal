import { useId } from "react";

/**
 * Placeholder Unicorn Technologies logo (horn + "U" mark with wordmark).
 * To use your real logo instead, drop it in /public (e.g. logo.png) and
 * replace the body of this component with:
 *   <img src="/logo.png" alt="Unicorn Technologies" className={...} />
 */
export function Logo({
  light = false,
  size = 44,
}: {
  light?: boolean;
  size?: number;
}) {
  const id = useId();
  return (
    <div className="flex items-center gap-3">
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff5a63" />
            <stop offset="1" stopColor="#a3101e" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill={light ? "#fff" : `url(#${id})`} />
        {/* horn */}
        <path d="M31 7.5l5.5 10.2-9.4-3.1z" fill={light ? "#c4121f" : "#fff"} />
        {/* U */}
        <path
          d="M14 19v9.5a8 8 0 0016 0V22"
          fill="none"
          stroke={light ? "#c4121f" : "#fff"}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-none">
        <div
          className={`font-display text-[15pt] font-extrabold tracking-wide ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          UNICORN
        </div>
        <div
          className={`mt-1 text-[6.5pt] font-semibold tracking-[0.42em] ${
            light ? "text-iris-100" : "text-iris-500"
          }`}
        >
          TECHNOLOGIES
        </div>
      </div>
    </div>
  );
}
