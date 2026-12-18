import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import { Atmosphere, DefinitionList, Faq, PageHero } from "@/redesign/components/ui";
import { culture, employment } from "@/content/editorial";
import { contactFormUrl, jobs } from "@/content/site";
import businessImage from "@/assets/home-business.png";

const jobIds = jobs.map((j) => j.id);

function Job({ id, open }: { id: string; open: boolean }) {
  const j = jobs.find((x) => x.id === id)!;
  const e = employment[id as keyof typeof employment];
  const ref = useRef<HTMLDetailsElement>(null);
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    if (ref.current) ref.current.open = true;
    window.setTimeout(
      () => box.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60,
    );
  }, [open]);
  return (
    <section className="job" id={id} ref={box}>
      <h3 className="job-title">{j.title}</h3>
      <p className="job-intro">{j.intro}</p>
      <details ref={ref} className="job-details">
        <summary>
          仕事内容・募集要項<span aria-hidden="true">＋</span>
        </summary>
        <div className="job-content">
          <section>
            <h4>募集職種・参加領域</h4>
            <ul className="tag-list">
              {e.positions.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p>{j.work}</p>
          </section>
          <section>
            <h4>担当する仕事</h4>
            <p>{e.support}</p>
            <ul className="body-list">
              {e.projects.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4>対象となる方</h4>
            <p>{j.audience}</p>
            <p>{e.requirements}</p>
          </section>
          <section>
            <h4>募集要項</h4>
            <DefinitionList items={e.terms} />
            <p className="small-note">
              具体的な配属、勤務条件、参加時期は面談で確認し、契約前にご案内します。
            </p>
          </section>
          <section>
            <h4>選考・相談の流れ</h4>
            <ol className="flow">
              {[
                [
                  "エントリーの相談",
                  "希望する職種、経験・活動内容、参加可能な時期をフォームからお知らせください。",
                ],
                [
                  "面談・相互理解",
                  "募集状況を確認したうえで、担当者と取り組みたいことや期待する役割についてお話しします。",
                ],
                [
                  "条件の確認・参加決定",
                  "担当業務、報酬、勤務時間、契約期間を双方で確認し、参加時期と最初の課題を決めます。",
                ],
              ].map(([t, b], i) => (
                <li key={t}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h5>{t}</h5>
                  <p>{b}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="entry-box">
            <h4>エントリーについて</h4>
            <p>
              応募前の相談や、募集職種についての質問も受け付けています。希望区分を引き継いだ状態で、共通のお問い合わせフォームが開きます。
            </p>
            <a
              className="btn"
              href={contactFormUrl("recruit", j.title)}
              target="_blank"
              rel="noreferrer"
            >
              {j.title}について相談する
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <p className="small-note">
              LimeNote
              IDでご連絡ください。フォームには履歴書・住所・電話番号などの個人情報を送らず、まずは相談内容をお知らせください。
            </p>
          </section>
          <section>
            <h4>よくあるご質問</h4>
            <Faq
              items={[
                [
                  id === "graduates"
                    ? "専攻や学部による制限はありますか？"
                    : "応募前に相談だけでもできますか？",
                  id === "graduates"
                    ? "専攻は問いません。学習・研究・制作などで取り組んだことと、関心のある職種をお聞かせください。"
                    : "はい。関心のある職種や参加形態について、選考に進む前のご相談も受け付けます。",
                ],
                [
                  "遠方から参加できますか？",
                  "リモートでの勤務・参加を基本に相談できます。対面での活動が必要な場合は、頻度や場所を事前に確認します。",
                ],
                [
                  "制作物や実績はどのように伝えればよいですか？",
                  "個人情報や機密情報を含まない、公開可能なURLでお知らせください。初回の相談で資料の提出が難しい場合は、活動内容の説明だけでも構いません。",
                ],
              ]}
            />
          </section>
        </div>
      </details>
    </section>
  );
}

export function RecruitPage({ params }: { params: URLSearchParams }) {
  const target = params.get("s");
  return (
    <div className="page recruit-page">
      <PageHero en="RECRUIT" title="採用情報" compact />
      <div className="wrap">
        <section className="recruit-intro">
          <div className="recruit-scene" aria-hidden="true">
            <Atmosphere />
            <img src={businessImage} alt="" />
          </div>
          <h2>
            <span>いいサービスを、</span>
            <span>いい働き方から。</span>
          </h2>
        </section>

        <div className="recruit-message" data-reveal>
          <p className="recruit-message-lead">
            SNS、AI、地図。あなたの専門性とアイデアを、日々使われるサービスへ。
          </p>
          <p>
            一人ひとりが力を発揮できる環境を、プロダクトづくりと同じくらい大切に。LimeServiceは、開発・デザイン・運営が対話しながら、企画から公開後の改善まで取り組むチームです。
          </p>
          <p>
            SNSの交流体験、AIとの対話、地図から広がる発見。あなたの提案で、利用者の毎日を少し便利に。企画から改善まで、ものづくりの手応えを一緒に育てませんか。
          </p>
        </div>

        <section className="recruit-culture" data-reveal>
          <h2 className="rec-title">働く環境</h2>
          <div className="culture-grid">
            {culture.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="recruit-opportunities" data-reveal>
          <h2 className="rec-title">募集区分</h2>
          {jobIds.map((id) => (
            <Job key={id} id={id} open={target === id} />
          ))}
        </section>
      </div>
    </div>
  );
}
