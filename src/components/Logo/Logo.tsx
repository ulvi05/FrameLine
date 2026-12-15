import { Link } from "react-router-dom";
import classes from "./Logo.module.css";

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="frameline-bg" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0" stopColor="#ff3b47" />
          <stop offset="1" stopColor="#b20710" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#frameline-bg)" />
      <path
        d="M8 12.5V10a2 2 0 0 1 2-2h2.5M19.5 8H22a2 2 0 0 1 2 2v2.5M24 19.5V22a2 2 0 0 1-2 2h-2.5M12.5 24H10a2 2 0 0 1-2-2v-2.5"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M11.5 16h9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link to="/" className={classes.logo} aria-label="Frameline home">
      <LogoMark />
      <span className={classes.wordmark}>
        Frame<span className={classes.accent}>line</span>
      </span>
    </Link>
  );
}
