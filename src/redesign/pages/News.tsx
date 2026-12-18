import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/redesign/lib/router";
import { PageHero } from "@/redesign/components/ui";
import { NewsList } from "./Home";
import { additionalNews } from "@/content/editorial";
import { newsCategories, newsItems } from "@/content/site";

export function NewsPage({ params }: { params: URLSearchParams }) {
  const c = params.get("category");
  const category = c === "press" || c === "notice" ? c : "all";
  const items = newsItems.filter(
    (n) => category === "all" || n.category === category,
  );
  return (
    <div className="page news-page">
      <PageHero en="NEWS" title="ニュース" />
      <div className="wrap narrow">
        <div className="filters" role="group" aria-label="ニュースのカテゴリー">
          {Object.entries(newsCategories).map(([key, label]) => (
            <a
              key={key}
              href={`#/news${key === "all" ? "" : `?category=${key}`}`}
              aria-current={category === key ? "true" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
        <p className="result-count" aria-live="polite">
          {items.length}件の記事
        </p>
        <NewsList items={items} />
        <section className="inline-cta">
          <h2>報道・掲載に関するお問い合わせ</h2>
          <p>
            取材、サービスの紹介、画像や掲載情報の確認については、企画内容とご希望の時期を添えてお問い合わせください。
          </p>
          <Link to="/contact" className="text-link">
            取材・広報のお問い合わせ
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}

export function NewsArticle({ id }: { id: string }) {
  const n = newsItems.find((x) => x.id === id);
  if (!n)
    return (
      <div className="page">
        <PageHero en="NEWS" title="ニュース" />
        <div className="wrap narrow">
          <Link to="/news" className="text-link">
            ニュース一覧へ戻る
          </Link>
        </div>
      </div>
    );
  return (
    <div className="page news-article">
      <PageHero
        en="NEWS"
        title={n.title}
        crumbs={[{ to: "/news", label: "ニュース" }]}
      />
      <div className="wrap narrow">
        <article className="article-body">
          <div className="article-meta">
            <time dateTime={n.date.replace(/\./g, "-")}>{n.date}</time>
            <span className="chip">{newsCategories[n.category]}</span>
          </div>
          <p className="article-lead">{n.intro}</p>
          {[...n.sections, ...(additionalNews[n.id] || [])].map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
          <section className="inline-cta">
            <h2>本件に関するお問い合わせ</h2>
            <p>
              LimeServiceお問い合わせ窓口へ、記事名と確認したい内容をお知らせください。
            </p>
            <Link to="/contact" className="text-link">
              お問い合わせ
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </section>
          <p>
            <Link to={n.related} className="text-link">
              関連するサービス・企業情報
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </article>
        <p className="back-link">
          <Link to="/news" className="text-link">
            <ArrowLeft size={16} aria-hidden="true" />
            ニュース一覧へ戻る
          </Link>
        </p>
      </div>
    </div>
  );
}
