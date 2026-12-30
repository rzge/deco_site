import Image from "next/image";
import Link from "next/link";
import type { MouseEventHandler } from "react";

export function Brand({
  light = false,
  onClick,
}: {
  light?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      href="/"
      className={`brand${light ? " brand--light" : ""}`}
      aria-label="Decobrass — на главную"
      onClick={onClick}
    >
      <Image
        src="/images/brand/logo-ag.png"
        alt=""
        width={48}
        height={48}
        className="brand__logo"
      />
      <span className="brand__text">
        <span className="brand__name">DECOBRASS</span>
        <span className="brand__tagline">декоративная латунь и сталь</span>
      </span>
    </Link>
  );
}
