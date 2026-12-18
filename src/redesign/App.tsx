import { useEffect } from "react";
import { useRoute } from "@/redesign/lib/router";
import { Footer, Header } from "@/redesign/components/Layout";
import { HomePage } from "@/redesign/pages/Home";
import { CompanyPage } from "@/redesign/pages/Company";
import { ServicePage } from "@/redesign/pages/Service";
import { RecruitPage } from "@/redesign/pages/Recruit";
import { NewsArticle, NewsPage } from "@/redesign/pages/News";
import { ContactPage } from "@/redesign/pages/Contact";

const titles: Record<string, string> = {
  "/": "LimeService株式会社",
  "/company": "企業情報",
  "/service": "サービス紹介",
  "/recruit": "採用情報",
  "/news": "ニュース",
  "/contact": "お問い合わせ",
};

export default function App() {
  const { path, params } = useRoute();
  const base = path.startsWith("/news/") ? "/news" : path;

  useEffect(() => {
    const t = titles[base];
    document.title =
      !t || base === "/" ? "LimeService株式会社" : `${t} | LimeService株式会社`;
    window.scrollTo(0, 0);

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  let page;
  if (path.startsWith("/news/")) page = <NewsArticle id={path.slice(6)} />;
  else if (path === "/company") page = <CompanyPage path={path} params={params} />;
  else if (path === "/service") page = <ServicePage path={path} params={params} />;
  else if (path === "/recruit") page = <RecruitPage params={params} />;
  else if (path === "/news") page = <NewsPage params={params} />;
  else if (path === "/contact") page = <ContactPage />;
  else page = <HomePage />;

  return (
    <div className="site-shell">
      <Header path={base} />
      <main id="main-content" tabIndex={-1}>
        {page}
      </main>
      <Footer />
    </div>
  );
}
