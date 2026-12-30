import Link from "next/link";
import { Icon } from "@/components/Icon";

export const metadata = {
  title: "Страница не найдена",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="shell not-found__inner">
        <p className="eyebrow eyebrow--light">404</p>
        <h1>Страница не найдена</h1>
        <p>
          Возможно, ссылка устарела или в адресе есть опечатка. Вернитесь на
          главную или выберите нужный раздел.
        </p>
        <div className="not-found__actions">
          <Link href="/" className="btn btn--brass">
            На главную
            <Icon name="arrowRight" size={18} />
          </Link>
          <Link href="/nashi-raboty" className="btn btn--outline-light">
            Наши работы
          </Link>
          <Link href="/kontakty" className="btn btn--outline-light">
            Контакты
          </Link>
        </div>
      </div>
    </section>
  );
}
