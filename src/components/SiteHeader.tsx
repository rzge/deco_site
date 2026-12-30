"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Icon } from "./Icon";
import { Brand } from "./Brand";
import { navigation, siteConfig } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeMenu = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
  };

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      document.body.style.overflow = "";
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1180) closeMenu();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    document.body.style.overflow = "hidden";
    dialog.showModal();
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Brand />

        <nav className="site-nav" aria-label="Основная навигация">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`site-nav__link${isActive(item.href) ? " site-nav__link--active" : ""}`}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link href="/#lead" className="btn btn--brass btn--small site-header__cta">
            Рассчитать проект
          </Link>
          <a
            href={siteConfig.phoneHref}
            className="icon-button site-header__phone"
            aria-label={`Позвонить: ${siteConfig.phone}`}
            data-goal="phone_click"
          >
            <Icon name="phone" size={20} />
          </a>
          <button
            type="button"
            className="icon-button site-header__burger"
            aria-label="Открыть меню"
            aria-haspopup="dialog"
            aria-controls="mobile-navigation"
            onClick={openMenu}
          >
            <Icon name="menu" size={24} />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        className="mobile-nav"
        aria-labelledby="mobile-navigation-title"
      >
        <div className="mobile-nav__inner">
          <div className="mobile-nav__top">
            <Brand onClick={closeMenu} />
            <button
              type="button"
              className="icon-button"
              aria-label="Закрыть меню"
              onClick={closeMenu}
            >
              <Icon name="close" size={24} />
            </button>
          </div>

          <h2 id="mobile-navigation-title" className="sr-only">
            Навигация по сайту
          </h2>

          <nav className="mobile-nav__links" aria-label="Мобильная навигация">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`mobile-nav__link${isActive(item.href) ? " mobile-nav__link--active" : ""}`}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/ornamenty"
              className="mobile-nav__link"
              onClick={closeMenu}
            >
              Орнаменты решёток
            </Link>
          </nav>

          <div className="mobile-nav__contacts">
            <a href={siteConfig.phoneHref} data-goal="phone_click">
              <Icon name="phone" size={17} />
              {siteConfig.phone}
            </a>
            <a href={siteConfig.emailHref} data-goal="email_click">
              <Icon name="mail" size={17} />
              {siteConfig.email}
            </a>
            <span>
              <Icon name="clock" size={17} />
              {siteConfig.hours}
            </span>
          </div>

          <Link
            href="/#lead"
            className="btn btn--brass mobile-nav__cta"
            onClick={closeMenu}
          >
            Обсудить проект
          </Link>
        </div>
      </dialog>
    </header>
  );
}
