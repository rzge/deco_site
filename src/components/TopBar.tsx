import { Icon } from "./Icon";
import { siteConfig } from "@/lib/site";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="shell topbar__inner">
        <div className="topbar__group">
          <span>
            <Icon name="mapPin" size={14} />
            {siteConfig.productionAddress}
          </span>
          <span className="topbar__divider" aria-hidden="true" />
          <span>
            <Icon name="clock" size={14} />
            {siteConfig.hours}
          </span>
        </div>
        <div className="topbar__group">
          <a href={siteConfig.emailHref} data-goal="email_click">
            <Icon name="mail" size={14} />
            {siteConfig.email}
          </a>
          <span className="topbar__divider" aria-hidden="true" />
          <a
            href={siteConfig.phoneHref}
            className="topbar__phone"
            data-goal="phone_click"
          >
            <Icon name="phone" size={14} />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
