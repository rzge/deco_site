import Link from "next/link";
import { Brand } from "./Brand";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { Icon } from "./Icon";
import { navigation, serviceNavigation, siteConfig } from "@/lib/site";

const companyNavigation = [
  navigation[0],
  { href: "/#about", label: "О производстве" },
  navigation[4],
  navigation[5],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <div className="site-footer__brand">
          <Brand light />
          <p>
            Проектирование, производство и монтаж декоративных изделий из
            латуни, меди, бронзы и нержавеющей стали. Собственное производство в
            Москве с 2015 года.
          </p>
          <div className="site-footer__socials">
            <a
              href={siteConfig.telegram}
              target="_blank"
              rel="noopener noreferrer"
              data-goal="telegram_click"
            >
              Telegram
            </a>
            <a
              href={siteConfig.vk}
              target="_blank"
              rel="noopener noreferrer"
              data-goal="vk_click"
            >
              VK
            </a>
          </div>
        </div>

        <div className="site-footer__column">
          <p className="site-footer__heading">Направления</p>
          <ul>
            {serviceNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__column">
          <p className="site-footer__heading">Компания</p>
          <ul>
            {companyNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__column">
          <p className="site-footer__heading">Контакты</p>
          <ul className="site-footer__contacts">
            <li>
              <a
                href={siteConfig.phoneHref}
                data-goal="phone_click"
                className="footer-contact"
              >
                <Icon name="phone" size={17} />
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.emailHref}
                data-goal="email_click"
                className="footer-contact"
              >
                <Icon name="mail" size={17} />
                {siteConfig.email}
              </a>
            </li>
            <li>
              <span className="footer-contact footer-contact--text">
                <Icon name="mapPin" size={17} />
                {siteConfig.productionAddress}
              </span>
            </li>
            <li>
              <span className="footer-contact footer-contact--text">
                <Icon name="clock" size={17} />
                {siteConfig.hours}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell site-footer__bottom">
        <div className="site-footer__legal">
          <p>
            © 2015–2026 Decobrass. Производство декоративных изделий из латуни
            и стали.
          </p>
          <p>
            Оператор персональных данных: {siteConfig.legalName}, ИНН{" "}
            {siteConfig.inn}, ОГРНИП {siteConfig.ogrnip}.
          </p>
        </div>
        <div className="site-footer__legal-links">
          <Link href={siteConfig.policyPath}>
            Политика обработки персональных данных
          </Link>
          <Link href={siteConfig.consentPath}>
            Согласие на обработку персональных данных
          </Link>
          <Link href={siteConfig.cookiePath}>Файлы cookie</Link>
          <CookieSettingsButton className="footer-settings-button" />
        </div>
      </div>
    </footer>
  );
}
