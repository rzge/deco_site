import { Icon, type IconName } from "./Icon";
import type { Benefit } from "@/data/types";

export function FeatureGrid({
  items,
  icons,
  columns = 3,
}: {
  items: Benefit[];
  icons?: IconName[];
  columns?: 2 | 3;
}) {
  return (
    <div className={`features features--${columns}`}>
      {items.map((item, index) => (
        <article className="feature" key={item.title}>
          <div className="feature__top">
            <span className="feature__icon">
              {icons?.[index] ? (
                <Icon name={icons[index]} size={24} />
              ) : (
                <Icon name="check" size={24} />
              )}
            </span>
            <span className="feature__number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}
