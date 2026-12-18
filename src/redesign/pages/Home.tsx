import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  MapPinned,
  MessageSquare,
} from "lucide-react";
import { Link } from "@/redesign/lib/router";
import { Atmosphere } from "@/redesign/components/ui";
import { newsCategories, newsItems, products } from "@/content/site";
import campaignImage from "@/assets/limeai6-campaign.png";
import businessImage from "@/assets/home-business.png";

export const productIcons = {
  limenote: MessageSquare,
  limeai: BrainCircuit,
  limemaps: MapPinned,
};

export function NewsList({ items }: { items: typeof newsItems }) {
  return (
    <ul className="news-list">
      {items.map((n) => (
        <li key={n.id}>
          <a href={`#/news/${n.id}`}>
            <time dateTime={n.date.replace(/\./g, "-")}>{n.date}</time>
            <span className="chip">{newsCategories[n.category]}</span>
            <strong>{n.title}</strong>
            <ArrowRight size={20} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HomePage() {
  return (
    <div className="home">
      <section className="hero-campaign">
        <h1 className="sr-only">LimeService株式会社</h1>
        <Link to="/service/limeai" aria-label="LimeAIのサービス紹介を見る">
          <img
            src={campaignImage}
            alt="LimeAI 6。月面に座る猫と地球の宣伝画像"
            width={1800}
            height={1200}
            fetchPriority="high"
          />
        </Link>
      </section>

      <section className="biz wrap" aria-labelledby="biz-title" data-reveal>
        <div className="biz-banner">
          <Atmosphere />
          <img className="biz-image" src={businessImage} alt="" />
          <div className="biz-copy">
            <h2 id="biz-title">事業内容</h2>
            <p>
              LimeServiceは、SNSのLimeNote、AIアシスタントのLimeAI、地図サービスのLimeMapsを開発・運営しています。
            </p>
            <Link className="btn btn-block" to="/service">
              サービス紹介
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="biz-services">
          {products.map((p) => {
            const Icon = productIcons[p.id as keyof typeof productIcons];
            return (
              <article key={p.id}>
                <h3>
                  <Link to={`/service/${p.id}`}>
                    <Icon aria-hidden="true" />
                    <span className="biz-name">{p.name}</span>
                    <span className="round-arrow" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                </h3>
                <p>{p.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <nav className="entry wrap" aria-label="企業・採用情報" data-reveal>
        <Link to="/company" className="entry-card entry-company">
          <small>COMPANY</small>
          <strong>企業情報</strong>
          <span className="square-arrow" aria-hidden="true">
            <ArrowUpRight size={24} strokeWidth={1.4} />
          </span>
        </Link>
        <Link to="/recruit" className="entry-card entry-recruit">
          <small>RECRUIT</small>
          <strong>採用情報</strong>
          <span className="square-arrow" aria-hidden="true">
            <ArrowUpRight size={24} strokeWidth={1.4} />
          </span>
        </Link>
      </nav>

      <section className="home-news wrap" data-reveal>
        <div className="home-news-head">
          <div>
            <span className="eyebrow">NEWS</span>
            <h2>ニュース</h2>
          </div>
          <Link to="/news" className="text-link">
            一覧を見る
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <NewsList items={newsItems.slice(0, 3)} />
      </section>
    </div>
  );
}
