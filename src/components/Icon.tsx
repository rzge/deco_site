import type { SVGProps } from "react";

export type IconName =
  | "phone"
  | "mail"
  | "clock"
  | "download"
  | "arrowRight"
  | "arrowUpRight"
  | "check"
  | "menu"
  | "close"
  | "mapPin"
  | "search"
  | "chevronLeft"
  | "chevronRight"
  | "zoom"
  | "factory"
  | "layers"
  | "ruler"
  | "user"
  | "calendar"
  | "shield"
  | "file"
  | "send";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {name === "phone" && (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z" />
      )}
      {name === "mail" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}
      {name === "clock" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      )}
      {name === "download" && <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16" />}
      {name === "arrowRight" && <path d="M4 12h15m0 0-6-6m6 6-6 6" />}
      {name === "arrowUpRight" && <path d="M7 17 17 7M8 7h9v9" />}
      {name === "check" && <path d="m5 12 4.2 4.2L19 6.5" />}
      {name === "menu" && <path d="M4 7h16M4 12h16M4 17h16" />}
      {name === "close" && <path d="m6 6 12 12M18 6 6 18" />}
      {name === "mapPin" && (
        <>
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.7" />
        </>
      )}
      {name === "search" && (
        <>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </>
      )}
      {name === "chevronLeft" && <path d="m15 18-6-6 6-6" />}
      {name === "chevronRight" && <path d="m9 18 6-6-6-6" />}
      {name === "zoom" && (
        <>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4M11 8v6M8 11h6" />
        </>
      )}
      {name === "factory" && (
        <>
          <path d="M3 21V10l5 3V9l5 3V6l5 4v11H3Z" />
          <path d="M8 21v-4h4v4M16 17h2" />
        </>
      )}
      {name === "layers" && (
        <>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </>
      )}
      {name === "ruler" && (
        <>
          <path d="m4 16 12-12 4 4L8 20l-4-4Z" />
          <path d="m8 12 2 2m2-6 2 2m2-6 2 2" />
        </>
      )}
      {name === "user" && (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </>
      )}
      {name === "calendar" && (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 10h18" />
        </>
      )}
      {name === "shield" && (
        <>
          <path d="M12 3 4.5 6v5.5c0 4.4 3 8.1 7.5 9.5 4.5-1.4 7.5-5.1 7.5-9.5V6L12 3Z" />
          <path d="m8.7 12 2.1 2.1 4.5-4.5" />
        </>
      )}
      {name === "file" && (
        <>
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
          <path d="M14 3v6h6M8 14h8M8 17h6" />
        </>
      )}
      {name === "send" && (
        <>
          <path d="m22 2-7 20-4-9-9-4 20-7Z" />
          <path d="M22 2 11 13" />
        </>
      )}
    </svg>
  );
}
