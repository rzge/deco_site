import Image from "next/image";
import type { ServiceGroup } from "@/data/types";

export function ProductGroups({ groups }: { groups: ServiceGroup[] }) {
  return (
    <div className="product-groups">
      {groups.map((group) => (
        <section className="product-group" key={group.title}>
          <div className="product-group__head">
            <h3>{group.title}</h3>
            {group.note && <p>{group.note}</p>}
          </div>
          <div className="product-grid">
            {group.items.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-card__media">
                  <Image
                    src={product.src}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="product-card__image"
                  />
                </div>
                <div className="product-card__body">
                  <h4>{product.title}</h4>
                  {product.description && <p>{product.description}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
