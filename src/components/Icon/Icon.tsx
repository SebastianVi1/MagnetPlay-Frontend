const paths = {
  play: <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="none" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  home: <path d="M4 11 12 4l8 7v9h-5.5v-5.5h-5V20H4z" />,
  tv: (
    <>
      <path d="M3.5 5h17v11.5h-17z" />
      <path d="M8.5 20.5h7" />
    </>
  ),
  heart: (
    <path d="M12 20S3.5 15 3.5 9.2A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.4C20.5 15 12 20 12 20z" />
  ),
  star: (
    <path
      d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"
      fill="currentColor"
      stroke="none"
    />
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  previous: <path d="m14.5 5-7 7 7 7" />,
  down: <path d="m5 9.5 7 7 7-7" />,
  next: <path d="m9.5 5 7 7-7 7" />,
  user: (
    <>
      <circle cx="12" cy="8.5" r="4" />
      <path d="M4.5 20.5c.8-4 3.8-5.5 7.5-5.5s6.7 1.5 7.5 5.5" />
    </>
  ),
};

interface IconProps {
  name: keyof typeof paths;
  size?: number;
  filled?: boolean;
}

export default function Icon({ name, size = 20, filled = false }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      style={{ flex: "none" }}
    >
      {paths[name]}
    </svg>
  );
}

/** A horseshoe magnet with a play triangle held between its poles. */
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M22 5.5H14.5a10.5 10.5 0 0 0 0 21H22"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="6"
      />
      <path d="M24 2.5h5v6h-5zM24 23.5h5v6h-5z" fill="var(--text)" />
      <path d="M15 11v10l9-5z" fill="var(--text)" />
    </svg>
  );
}
