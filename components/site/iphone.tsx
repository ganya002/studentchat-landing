import type { ReactNode } from "react";

/**
 * iPhone 18 Pro, drawn in HTML/CSS/SVG. Proportions from Apple's tech specs
 * (71.9 × 150.0 mm body, 2622 × 1206 px display at 460 ppi). The Dynamic
 * Island uses the widely reported ~13.5 mm width; Apple does not publish it.
 * Styles live in app/globals.css under "iPhone 18 Pro".
 */
export function IPhone({
  children,
  className,
  label,
  time = "9:41",
}: {
  children: ReactNode;
  className?: string;
  label: string;
  /** Status bar clock, iOS-style. */
  time?: string;
}) {
  return (
    <figure className={className} aria-label={label} role="img">
      <div className="iphone">
        {/* Side buttons: action + volume on the left, power on the right. */}
        <span aria-hidden className="iphone__button" style={{ left: "-0.9%", top: "17.5%", height: "3.6%" }} />
        <span aria-hidden className="iphone__button" style={{ left: "-0.9%", top: "24%", height: "6.4%" }} />
        <span aria-hidden className="iphone__button" style={{ left: "-0.9%", top: "32%", height: "6.4%" }} />
        <span aria-hidden className="iphone__button" style={{ right: "-0.9%", top: "26%", height: "10%" }} />
        <div className="iphone__bezel" />
        <div className="iphone__screen" aria-hidden>
          <StatusBar time={time} />
          <div className="ios-island" />
          <Header />
          {children}
          <Compose />
          <div className="ios-home" />
        </div>
      </div>
    </figure>
  );
}

function StatusBar({ time }: { time: string }) {
  return (
    <div className="ios-status">
      <span>{time}</span>
      <span className="flex items-center" style={{ gap: "calc(var(--pt) * 6)" }}>
        <svg viewBox="0 0 18 12" style={{ width: "calc(var(--pt) * 18)" }} fill="#fff">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" style={{ width: "calc(var(--pt) * 16)" }} fill="#fff">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .4C5.2.4 2.7 1.5.8 3.3L2 4.6a8.5 8.5 0 0 1 6-2.4Z" />
          <path d="M8 5.6c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.8 7 7 0 0 0 3.2 5.7L4.4 7c1-.9 2.2-1.4 3.6-1.4Z" />
          <path d="M8 9c.5 0 1 .2 1.3.5L8 11 6.7 9.5C7 9.2 7.5 9 8 9Z" />
        </svg>
        <svg viewBox="0 0 27 13" style={{ width: "calc(var(--pt) * 27)" }}>
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" fill="none" stroke="#fff" strokeOpacity="0.4" />
          <rect x="2" y="2" width="18" height="9" rx="2.4" fill="#fff" />
          <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="#fff" fillOpacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

function Header() {
  return (
    <div className="ios-header">
      <svg viewBox="0 0 12 20" style={{ width: "calc(var(--pt) * 12)", marginTop: "calc(var(--pt) * 16)" }} fill="none" stroke="#0b84ff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2 2 10l8 8" />
      </svg>
      <div>
        <div className="ios-avatar">SC</div>
        <div className="ios-name">StudentChat ›</div>
      </div>
      <svg viewBox="0 0 26 18" style={{ width: "calc(var(--pt) * 26)", justifySelf: "end", marginTop: "calc(var(--pt) * 16)" }} fill="none" stroke="#0b84ff" strokeWidth="1.8" strokeLinejoin="round">
        <rect x="1" y="2" width="16" height="14" rx="3.5" />
        <path d="m17 7.5 7-4v11l-7-4Z" />
      </svg>
    </div>
  );
}

function Compose() {
  return (
    <div className="ios-compose">
      <span className="ios-compose__plus">
        <svg viewBox="0 0 16 16" style={{ width: "calc(var(--pt) * 15)" }} stroke="#c7c7cc" strokeWidth="2" strokeLinecap="round">
          <path d="M8 2v12M2 8h12" />
        </svg>
      </span>
      <span className="ios-compose__field">
        <span>iMessage</span>
        <svg viewBox="0 0 14 20" style={{ width: "calc(var(--pt) * 13)" }} fill="none" stroke="#6c6c70" strokeWidth="1.8" strokeLinecap="round">
          <rect x="4" y="1" width="6" height="11" rx="3" />
          <path d="M1 9a6 6 0 0 0 12 0M7 15v4" />
        </svg>
      </span>
    </div>
  );
}
