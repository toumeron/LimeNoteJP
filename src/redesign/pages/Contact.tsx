import { useState } from "react";
import { ExternalLink, Mail } from "lucide-react";
import { Faq, PageHero } from "@/redesign/components/ui";
import { contactFormUrl, contactTopics, type ContactTopic } from "@/content/site";

const details: Record<ContactTopic, string> = {
  business:
    "サービスの連携、共同企画、技術面での協力などのご相談を承ります。ご提案の背景、関係するサービス、希望する連携の内容をお知らせください。",
  press:
    "取材・記事掲載・サービス情報の確認について承ります。媒体・企画の概要、確認したい内容、掲載予定時期をお知らせください。",
  recruit:
    "希望する職種や採用区分、これまでの経験・活動、参加可能な時期をお知らせください。応募前の相談や、副業・業務委託などの参加方法についての質問も受け付けます。",
  support:
    "ご利用中のサービスでお困りの際は、サービス名、発生した状況、操作の手順、端末・ブラウザーをお知らせください。再現に必要な情報があると、確認を進めやすくなります。",
};

export function ContactPage() {
  const [topic, setTopic] = useState<ContactTopic>("business");
  const keys = Object.keys(contactTopics) as ContactTopic[];
  return (
    <div className="page contact-page">
      <PageHero
        en="CONTACT"
        title="お問い合わせ"
        description="事業・協業、取材、採用、サービスのサポートに関するご相談を受け付けています。"
      />
      <div className="wrap">
        <div className="contact-main">
          <div
            className="topic-list"
            role="radiogroup"
            aria-label="お問い合わせの種類"
          >
            {keys.map((key, i) => (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={topic === key}
                onClick={() => setTopic(key)}
              >
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <span className="topic-label">{contactTopics[key].label}</span>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>

          <section className="contact-detail" key={topic} aria-live="polite">
            <Mail aria-hidden="true" strokeWidth={1.2} />
            <h2>{contactTopics[topic].label}</h2>
            <p>{details[topic]}</p>
            <a
              className="btn btn-light"
              href={contactFormUrl(topic)}
              target="_blank"
              rel="noreferrer"
            >
              お問い合わせフォームを開く
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <p className="small-note">
              共通の「LimeNote
              お問い合わせフォーム」を別タブで開きます。種類と相談内容の書き出しが入力された状態で、編集・確認してから送信できます。
            </p>
          </section>
        </div>

        <section className="contact-before">
          <h2 className="block-title">
            <span>お問い合わせの前に</span>
          </h2>
          <ol className="before-list">
            {[
              "LimeNote IDでご連絡ください。パスワード・認証コード・住所・電話番号などの個人情報や機密情報は記載しないでください。",
              "内容を確認後、担当する領域で回答します。調査が必要な場合や、情報が不足している場合は、お時間をいただくことがあります。",
              "採用相談は、まず希望区分や担当したい仕事についてお知らせください。履歴書などの資料を、このフォームに添付する必要はありません。",
            ].map((t, i) => (
              <li key={t}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <p>{t}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact-faq">
          <h2 className="block-title">
            <span>よくあるご質問</span>
          </h2>
          <Faq
            items={[
              [
                "企業への問い合わせも同じフォームですか？",
                "はい。既存のLimeNoteお問い合わせフォームを共通の窓口として利用しています。このページで選んだ相談の種類を、説明欄へ引き継ぎます。",
              ],
              [
                "ログインできない場合はどうすればよいですか？",
                "LimeNote共通のログイン画面をご利用ください。アカウントにアクセスできない場合は、フォームで該当するトピックを選び、パスワードや認証コードを含めずに状況をお知らせください。",
              ],
              [
                "取材時にサービス画面を掲載できますか？",
                "企画内容、掲載予定の画面、掲載時期を事前にお知らせください。個人の投稿やプロフィールを含む場合は、その取り扱いについても確認をお願いします。",
              ],
              [
                "対面やオンラインの打ち合わせは可能ですか？",
                "事業・協業の窓口から、議題と希望日時、参加人数をお知らせください。アクセスページにも予約方法をご案内しています。",
              ],
            ]}
          />
        </section>
      </div>
    </div>
  );
}
