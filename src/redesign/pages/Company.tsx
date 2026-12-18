import { ArrowRight, MapPinned, MessageSquare, ShieldCheck } from "lucide-react";
import { Link, useQueryState } from "@/redesign/lib/router";
import { DefinitionList, PageHero } from "@/redesign/components/ui";
import {
  companyFacts,
  leaders,
  messageParagraphs,
  priorities,
  values,
} from "@/content/editorial";
import { contactFormUrl, products } from "@/content/site";

const items = [
  { id: "profile", label: "会社概要", en: "PROFILE" },
  { id: "message", label: "トップメッセージ", en: "MESSAGE" },
  { id: "vision", label: "ビジョン・企業理念", en: "VISION" },
  { id: "leadership", label: "取締役・執行役員・主席", en: "LEADERSHIP" },
  { id: "access", label: "アクセス", en: "ACCESS" },
] as const;
type Id = (typeof items)[number]["id"];
const ids = items.map((i) => i.id) as readonly Id[];

function Profile() {
  return (
    <>
      <p className="panel-lead">
        LimeService株式会社の事業内容、組織体制、拠点についてご案内します。
      </p>
      <DefinitionList items={companyFacts} />
      <h3 className="sub-title">事業領域</h3>
      <div className="card-grid cols-3">
        {products.map((p) => (
          <article className="card" key={p.id}>
            <h4>{p.name}</h4>
            <p>
              {p.description}{" "}
              企画、画面設計、開発、公開後の改善まで、プロダクトチームで継続して取り組んでいます。
            </p>
            <Link className="text-link" to={`/service/${p.id}`}>
              サービス詳細
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}

function Message() {
  return (
    <article className="message">
      <h3 className="message-lead">経営方針とサービス運営</h3>
      <div className="prose">
        {messageParagraphs.map((p) => (
          <p key={p.slice(0, 12)}>{p}</p>
        ))}
      </div>
      <p className="signature">
        LimeService株式会社
        <br />
        代表取締役CEO <strong>ねこ</strong>
      </p>
    </article>
  );
}

function Vision() {
  return (
    <>
      <section className="vision-statement">
        <h3>ビジョン</h3>
        <p>
          誰かと話すこと、考えること、知らない場所を訪れること。そうした小さな行動を支えることで、日常の中の選択肢を増やしていきます。特別な知識や経験がなくても、自分の関心をきっかけに参加できるサービスを目指します。
        </p>
      </section>
      <h3 className="sub-title">企業理念</h3>
      <div className="numbered-list">
        {values.map((v, i) => (
          <article key={v.title}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h4>{v.title}</h4>
            <p>{v.body}</p>
          </article>
        ))}
      </div>
      <h3 className="sub-title">ビジョンを実現するために</h3>
      <div className="numbered-list">
        {priorities.map((v, i) => (
          <article key={v.title}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h4>{v.title}</h4>
            <p>{v.body}</p>
          </article>
        ))}
      </div>
      <section className="note-box">
        <ShieldCheck aria-hidden="true" />
        <div>
          <h3>安心して利用できる環境への取り組み</h3>
          <p>
            公開範囲の設定、ミュート・ブロック、問い合わせ窓口などを通して、利用者が自分の環境を調整できるようにします。技術の導入と同時に、情報の扱い方や利用者への説明も見直していきます。
          </p>
        </div>
      </section>
    </>
  );
}

function Leadership() {
  return (
    <>
      <p className="panel-lead">
        経営、技術、デザインの各領域を担当するメンバーをご紹介します。
      </p>
      <div className="leaders">
        {leaders.map((l) => (
          <article key={l.name}>
            <div className="leader-initial" aria-hidden="true">
              {l.initial}
            </div>
            <div>
              <p className="role-label">
                {l.category} / {l.role}
              </p>
              <h3>{l.name}</h3>
              <p>{l.bio}</p>
              <h4>主な担当領域</h4>
              <p>{l.work}</p>
            </div>
          </article>
        ))}
      </div>
      <h3 className="sub-title">運営体制</h3>
      <div className="prose">
        <p>
          各プロダクトの担当者が週次で進捗と利用者の声を共有し、開発・デザイン・運営の課題を横断して確認します。日々の改善は担当者が提案し、サービス全体に関わる方針は経営・技術・デザインの観点から検討します。
        </p>
        <p>
          小規模なチームの機動力を活かしながら、判断の記録やレビューの手順を整え、属人的になりすぎない運営を目指しています。
        </p>
      </div>
    </>
  );
}

function Access() {
  return (
    <>
      <p className="panel-lead">
        ご来訪・お打ち合わせは、事前のご予約をお願いしています。
      </p>
      <section className="access-address">
        <h3>所在地・ご来訪</h3>
        <p className="address-line">神奈川県横浜市戸塚区</p>
        <p>
          開発・運営はリモートワークを基本としているため、ご来訪は事前予約制です。お打ち合わせの目的と希望時期をお問い合わせ窓口へお知らせください。日程を調整のうえ、詳しい場所とアクセス方法をご案内します。
        </p>
      </section>
      <div className="card-grid cols-2">
        <article className="card">
          <MapPinned aria-hidden="true" />
          <h4>対面でのお打ち合わせ</h4>
          <p>
            横浜エリアを中心に調整します。会場・最寄り駅・入館方法は、ご予約の確定時に個別にお知らせします。
          </p>
          <a
            className="text-link"
            href="https://www.google.com/maps/search/?api=1&query=%E6%A8%AA%E6%B5%9C%E5%B8%82%E6%88%B8%E5%A1%9A%E5%8C%BA"
            target="_blank"
            rel="noreferrer"
          >
            Googleマップで周辺を見る
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </article>
        <article className="card">
          <MessageSquare aria-hidden="true" />
          <h4>オンラインでのお打ち合わせ</h4>
          <p>
            遠方からのご相談や初回の面談は、オンラインでも承ります。ご希望の参加人数と議題を事前にお知らせください。
          </p>
          <Link className="text-link" to="/contact">
            お打ち合わせを相談する
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </article>
      </div>
      <h3 className="sub-title">ご予約について</h3>
      <DefinitionList
        items={[
          ["受付時間", "平日10:00〜18:00（土・日・祝日・年末年始を除く）"],
          [
            "ご連絡いただく内容",
            "お打ち合わせの目的、希望日時、参加人数、オンライン・対面のご希望。",
          ],
          [
            "当日のご案内",
            "日程確定後に、会場またはオンライン会議の参加方法をご案内します。変更がある場合は、同じ窓口へご連絡ください。",
          ],
        ]}
      />
      <p className="small-note">
        サービスの利用やアカウントに関するお問い合わせは、来訪せずサポート窓口をご利用いただけます。
      </p>
      <a
        className="btn"
        href={contactFormUrl("business")}
        target="_blank"
        rel="noreferrer"
      >
        ご来訪・お打ち合わせの相談
        <ArrowRight size={18} aria-hidden="true" />
      </a>
    </>
  );
}

export function CompanyPage({
  path,
  params,
}: {
  path: string;
  params: URLSearchParams;
}) {
  const [sel, select] = useQueryState<Id>(path, params, "s", ids, "profile");
  const current = items.find((i) => i.id === sel)!;
  return (
    <div className="page company-page">
      <PageHero en="COMPANY" title="企業情報" />
      <div className="wrap">
        <section className="company-intro">
          <h2>LimeServiceについて</h2>
          <div>
            <p>
              2023年、短い投稿で人とつながるLimeNoteの開発からスタートしました。現在は、文章づくりや情報整理を支えるLimeAI、場所の検索と移動を支えるLimeMapsを展開しています。
            </p>
            <p>
              プロダクトごとの機能を磨くとともに、共通のログインやサービス間の連携を整備。利用者が情報の発信、対話、検索を自然につなげられる体験を目指しています。
            </p>
          </div>
        </section>

        <div className="company-browser">
          <div
            className="side-tabs"
            role="tablist"
            aria-label="企業情報の項目"
            aria-orientation="vertical"
          >
            {items.map((i) => (
              <button
                key={i.id}
                type="button"
                role="tab"
                id={`co-tab-${i.id}`}
                aria-selected={i.id === sel}
                aria-controls="co-panel"
                onClick={() => select(i.id)}
              >
                <small>{i.en}</small>
                <span>{i.label}</span>
              </button>
            ))}
          </div>
          <div
            className="company-panel"
            key={sel}
            id="co-panel"
            role="tabpanel"
            aria-labelledby={`co-tab-${sel}`}
          >
            <h2 className="panel-title">{current.label}</h2>
            {sel === "profile" ? (
              <Profile />
            ) : sel === "message" ? (
              <Message />
            ) : sel === "vision" ? (
              <Vision />
            ) : sel === "leadership" ? (
              <Leadership />
            ) : (
              <Access />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
