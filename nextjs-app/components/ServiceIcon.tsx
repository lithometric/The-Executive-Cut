type Props = { name: string; className?: string };

export default function ServiceIcon({ name, className = "h-7 w-7" }: Props) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };

  switch (name) {
    case "scissors":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M8.12 8.12 20 20M14.47 14.48 20 4M8.12 15.88 12 12" />
        </svg>
      );
    case "fade":
      return (
        <svg {...common}>
          <path d="M4 20h16" />
          <path d="M4 16h12" opacity="0.85" />
          <path d="M4 12h8" opacity="0.65" />
          <path d="M4 8h5" opacity="0.45" />
          <path d="M4 4h3" opacity="0.3" />
        </svg>
      );
    case "razor":
      return (
        <svg {...common}>
          <path d="M3 21 14 10" />
          <path d="m12.5 8.5 3-3a2.121 2.121 0 0 1 3 3l-3 3z" />
          <path d="m16 12 3.5 3.5" opacity="0.5" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <path d="m12 3 2.7 5.6 6.3.8-4.6 4.3 1.2 6.1L12 16.9 6.4 19.8l1.2-6.1L3 9.4l6.3-.8z" />
        </svg>
      );
    default:
      return null;
  }
}
