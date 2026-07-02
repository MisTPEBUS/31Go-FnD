import { useState } from "react";
import { Link } from "react-router-dom";
import activityGuideImage from "../../assets/SAN-YINGGE.jpg";

const faqData = [
  ["如何參加活動？", "完成活動註冊後，即可取得活動資格。"],
  ["每張票券可以參加幾次活動？", "每張票券限參加一次活動。"],
  ["打卡需要到現場嗎？", "需要，請前往指定景點現場完成打卡。"],
  ["為什麼無法完成打卡？", "請確認已完成活動註冊、已到達指定景點及網路正常。"],
  ["活動進度在哪裡查看？", "可於活動紀錄頁面查看目前進度與領獎資格。"],
  ["完成所有景點後要做什麼？", "系統將自動產生領獎 QR Code。"],
  ["如何領取活動獎勵？", "向工作人員出示領獎 QR Code 即可。"],
  ["領獎 QR Code 可以截圖轉給別人使用嗎？", "不可，僅供本人使用。"],
  ["活動獎勵領取後還能再次領取嗎？", "每筆活動紀錄僅能領取一次。"],
  ["活動逾期怎麼辦？", "逾期後活動將自動失效。"],
  ["更換手機會影響活動進度嗎？", "不會，資料與 LINE 帳號綁定。"],
  ["活動頁面無法開啟怎麼辦？", "請確認使用 LINE 開啟並更新至最新版本。"],
] as const;

const notices = [
  "每張票券限參加一次活動。",
  "活動期間內請於指定景點完成打卡。",
  "領獎 QR Code 僅供本人使用，請勿轉讓或分享。",
  "活動獎品數量有限，依活動公告為準。",
  "主辦單位保留活動解釋、修改及終止之權利。",
] as const;

function FaqPage() {
  const [openedQuestion, setOpenedQuestion] = useState<number | null>(null);
  const [isImagePreviewOpen, setIsImagePreviewOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F8F6F1] via-[#FAFAF8] to-[#F2F4F7] text-slate-900">
      <div className="mx-auto max-w-lg px-4 py-8 pb-32">
        <section className="hero-gradient relative overflow-hidden rounded-[40px] p-8 text-white shadow-[0_20px_60px_rgba(102,115,200,0.25)]">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/10" />

          <div className="relative z-10">
            <div className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 text-xs font-bold tracking-[0.25em]">
              SANXIA - YINGGE GO TICKET
            </div>
            <h1 className="mt-5 text-4xl font-black">三鶯輕軌 GO</h1>
            <p className="mt-3 leading-7 text-white/85">
              景點打卡 x 集章探索 x 限定好禮
            </p>
          </div>
        </section>

        <section className="mt-8">
          <div className="rounded-[36px] border border-[#E8ECF3] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-black">活動辦法</h2>
            </div>

            <button
              aria-label="放大活動辦法圖片"
              className="block w-full overflow-hidden rounded-[24px] bg-[#F8F9FB] p-3 text-left"
              type="button"
              onClick={() => setIsImagePreviewOpen(true)}
            >
              <img
                src={activityGuideImage}
                alt="三鶯輕軌 GO 活動辦法"
                className="h-auto w-full rounded-2xl"
              />
            </button>
            <p className="text-center text-gray-600">點我可以立即放大</p>
          </div>
        </section>

        <section className="mt-6">
          <div className="relative overflow-hidden rounded-[36px] border border-[#EDF1F6] bg-gradient-to-br from-white to-[#FAFBFD] p-7 shadow-sm">
            <div className="absolute left-0 top-0 h-full w-2 bg-gradient-to-b from-[#183B5B] to-[#A7B0F4]" />

            <div className="pl-4">
              <h2 className="mb-6 text-2xl font-black">活動說明</h2>

              <div className="space-y-6 leading-8 text-slate-600">
                <p>
                  參加「三鶯輕軌 GO
                  限時活動」，完成指定景點打卡任務，即可累積活動進度。
                </p>
                <p>
                  完成所有指定景點後，可獲得活動限定紀念禮，為旅程留下專屬回憶。
                </p>
                <p>
                  沿著三鶯輕軌路線出發，走訪特色景點、文化聚落與在地風景，在探索城市的同時完成集章挑戰，體驗不一樣的旅行樂趣。
                </p>
                <p>
                  活動期間內，每張票券限參加一次活動，完成全部指定景點打卡後即可進行獎勵兌換。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <div className="rounded-[36px] border border-[#EDF1F6] bg-white p-7 shadow-sm">
            <h2 className="mb-7 text-2xl font-black">注意事項</h2>

            <div className="space-y-5">
              {notices.map((notice, index) => (
                <div className="flex gap-4" key={notice}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF1FF] font-bold text-[#183B5B]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="leading-7 text-slate-600">{notice}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-4">
          <div className="rounded-[30px] border border-slate-100 bg-[#FAFCFE] px-5 py-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-xl font-black text-[#183B5B]">常見問題</h2>
              <span className="text-[11px] tracking-[0.25em] text-slate-400">
                FAQ
              </span>
            </div>

            <div className="space-y-2">
              {faqData.map(([question, answer], index) => {
                const isOpen = openedQuestion === index;

                return (
                  <article
                    className="overflow-hidden rounded-[22px] border border-slate-100 bg-white shadow-sm transition-all"
                    key={question}
                  >
                    <button
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between px-5 py-4 text-left"
                      type="button"
                      onClick={() => setOpenedQuestion(isOpen ? null : index)}
                    >
                      <span className="pr-3 text-[15px] font-semibold text-slate-800">
                        Q{index + 1}｜{question}
                      </span>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6F2FB] text-sm font-bold text-[#295A86]">
                        {isOpen ? "-" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-7 text-slate-600">
                        {answer}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <div className="safe-bottom fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-white via-white to-transparent px-4 pb-4 pt-3">
        <div className="mx-auto max-w-lg">
          <Link
            className="flex h-14 w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#183B5B] to-[#295A86] font-black !text-white shadow-lg transition active:scale-[0.98]"
            style={{ color: "#fff" }}
            to="/register"
          >
            立即活動註冊
          </Link>
        </div>
      </div>

      {isImagePreviewOpen && (
        <div
          aria-modal="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4"
          role="dialog"
          onClick={() => setIsImagePreviewOpen(false)}
        >
          <div className="relative max-h-full w-full max-w-3xl">
            <button
              aria-label="關閉圖片預覽"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl font-bold leading-none text-slate-700 shadow-lg"
              type="button"
              onClick={() => setIsImagePreviewOpen(false)}
            >
              x
            </button>
            <img
              src={activityGuideImage}
              alt="放大的三鶯輕軌 GO 活動辦法"
              className="mx-auto max-h-[88vh] w-auto rounded-2xl bg-white object-contain shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        </div>
      )}
    </main>
  );
}

export default FaqPage;
