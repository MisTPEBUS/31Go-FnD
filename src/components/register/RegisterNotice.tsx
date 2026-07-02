const notices = [
  "每張票券限參加一次活動。",
  "活動期間內請於指定景點完成打卡。",
  "領獎 QR Code 僅供本人使用，請勿轉讓或分享。",
  "活動獎品數量有限，依活動公告為準。",
  "主辦單位保留活動解釋、修改及終止之權利。",
] as const;

function RegisterNotice() {
  return (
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
  );
}

export default RegisterNotice;
