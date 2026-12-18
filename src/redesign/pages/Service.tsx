import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Link, useQueryState } from "@/redesign/lib/router";
import { Atmosphere, Faq, PageHero } from "@/redesign/components/ui";
import { productIcons } from "./Home";
import { productDetails } from "@/content/editorial";
import { products, snsUrl } from "@/content/site";
import campaignImage from "@/assets/limeai6-campaign.png";
import businessImage from "@/assets/home-business.png";

const ids = [...products.map((p) => p.id), "numbers"] as const;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function ProductPanel({
  id,
  onStep,
}: {
  id: string;
  onStep: (direction: number) => void;
}) {
  const p = products.find((x) => x.id === id)!;
  const d = productDetails[id as keyof typeof productDetails];
  const Icon = productIcons[id as keyof typeof productIcons];
  const index = products.findIndex((x) => x.id === id);
  const prev = products[(index + products.length - 1) % products.length];
  const next = products[(index + 1) % products.length];
  return (
    <div
      className="svc-panel"
      role="tabpanel"
      id={`svc-panel-${id}`}
      aria-labelledby={`svc-tab-${id}`}
    >
      <div className="svc-intro">
        <div className="svc-copy">
          {d.tag && (
            <p className="svc-tag">
              <Icon aria-hidden="true" />
              {d.tag}
            </p>
          )}
          <h2>{d.lead}</h2>
          <p className="svc-overview">{d.overview}</p>
          {d.audience && <p className="svc-audience">{d.audience}</p>}
          <a className="btn" href={snsUrl(p.path)}>
            {p.name}を開く
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
        <div className={`svc-visual svc-visual-${id}`} aria-hidden="true">
          <Atmosphere />
          {id === "limeai" ? (
            <img src={campaignImage} alt="" />
          ) : id === "limenote" ? (
            <img className="is-person" src={businessImage} alt="" />
          ) : (
            <Icon className="svc-visual-icon" strokeWidth={0.8} />
          )}
          <div className="svc-visual-label">
            <span>{p.name}</span>
          </div>
          <div className="svc-visual-tags">
            {p.features.slice(0, 3).map((f) => (
              <span key={f.title}># {f.title}</span>
            ))}
          </div>
        </div>
      </div>

      <section className="svc-block">
        <h3 className="block-title">
          <span>主な機能</span>
        </h3>
        <div className="feature-grid">
          {p.features.map((f, i) => (
            <article key={f.title}>
              <span className="num">{pad(i + 1)}</span>
              <h4>{f.title}</h4>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="svc-block">
        <h3 className="block-title">
          <span>こんな場面で使えます</span>
        </h3>
        <div className="scene-grid">
          {d.scenes.map(([title, text], i) => (
            <article key={title}>
              <span className="num">{pad(i + 1)}</span>
              <h4>{title}</h4>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="svc-start">
        <div>
          <h3>利用を始めるには</h3>
          <p>
            LimeNoteのアカウントでログインし、サービスを開いてください。既に同じブラウザーでログインしている場合は、その状態で利用できます。表示や設定を確認しながら、ご自身に合う使い方をお選びください。
          </p>
        </div>
        <a className="btn btn-light" href={snsUrl(p.path)}>
          {p.name}を利用する
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </section>

      <section className="svc-block">
        <h3 className="block-title">
          <span>よくあるご質問</span>
        </h3>
        <Faq items={d.faqs} />
      </section>

      <div className="svc-step">
        <button type="button" onClick={() => onStep(-1)} aria-label="前のサービス">
          <ArrowLeft size={20} aria-hidden="true" />
          <span>{prev.name}</span>
        </button>
        <button type="button" onClick={() => onStep(1)} aria-label="次のサービス">
          <span>{next.name}</span>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function ServicePage({
  path,
  params,
}: {
  path: string;
  params: URLSearchParams;
}) {
  const [sel, select] = useQueryState(path, params, "s", ids, "limenote");
  const product = sel === "numbers" ? "limenote" : sel;

  useEffect(() => {
    if (sel !== "numbers") return;
    const t = window.setTimeout(
      () =>
        document
          .getElementById("numbers")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60,
    );
    return () => window.clearTimeout(t);
  }, [sel]);

  const step = (direction: number) => {
    const i = products.findIndex((p) => p.id === product);
    select(
      products[(i + direction + products.length) % products.length].id as (typeof ids)[number],
    );
    document
      .getElementById("svc-tabs")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="page service-page">
      <PageHero en="SERVICE" title="サービス紹介" />
      <div className="wrap">
        <div
          id="svc-tabs"
          className="svc-tabs"
          role="tablist"
          aria-label="サービスの選択"
        >
          {products.map((p) => {
            const Icon = productIcons[p.id as keyof typeof productIcons];
            const active = p.id === product;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`svc-tab-${p.id}`}
                aria-selected={active}
                aria-controls={`svc-panel-${p.id}`}
                onClick={() => select(p.id as (typeof ids)[number])}
              >
                <Icon aria-hidden="true" />
                <strong>{p.name}</strong>
                <span>{p.description}</span>
              </button>
            );
          })}
        </div>

        <ProductPanel key={product} id={product} onStep={step} />

        <section className="svc-numbers" id="numbers" data-reveal>
          <div className="svc-numbers-head">
            <span className="eyebrow">LIMENOTE</span>
            <h2>数字で見るLimeNote</h2>
            <p>投稿・投票機能の基本仕様です。</p>
          </div>
          <dl className="spec-grid">
            <div>
              <dt>通常の投稿</dt>
              <dd>最大500文字。画像・動画・投票を添えて投稿できます。</dd>
            </div>
            <div>
              <dt>投票の選択肢</dt>
              <dd>2〜4個。投票の目的に合わせて回答を設定できます。</dd>
            </div>
            <div>
              <dt>投票期間</dt>
              <dd>
                1分〜7日。短時間の相談と、時間をかける意見募集で使い分けられます。
              </dd>
            </div>
          </dl>
          <p className="small-note">2026年10月時点の通常機能の仕様です。</p>
        </section>

        <section className="svc-connect" data-reveal>
          <h2 className="block-title">
            <span>サービスをつなぐ仕組み</span>
          </h2>
          <div className="connect-grid">
            {[
              [
                "共通アカウント",
                "LimeNoteのアカウントで各サービスを利用できます。同じブラウザーではログイン状態を共有し、サービスを移動するたびに操作し直す手間を減らします。",
              ],
              [
                "LimeDrop",
                "LimeNoteで送られた投稿を、企業サイトの閲覧中にも受け取れます。受信した内容を確認し、開くかどうかを自分で選べます。",
              ],
              [
                "共通のサポート",
                "サービスに関する相談は、既存のLimeNoteお問い合わせフォームで受け付けます。サービス名と状況を添えてご連絡ください。",
              ],
            ].map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <Link to="/contact" className="text-link connect-link">
            お問い合わせ
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
