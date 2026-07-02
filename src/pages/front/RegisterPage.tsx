import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import RegisterModeTabs, {
  type RegisterMode,
} from "../../components/register/RegisterModeTabs";
import RegisterNotice from "../../components/register/RegisterNotice";
import RegisterSuccessModal from "../../components/register/RegisterSuccessModal";
import TicketManualPanel from "../../components/register/TicketManualPanel";
import TicketScanPanel from "../../components/register/TicketScanPanel";
import { useLiff } from "../../hooks/useLiff";
import { useRegisterForm } from "../../hooks/useRegisterForm";
import { useTicketScanner } from "../../hooks/useTicketScanner";

const readerId = "ticket-qr-reader";

function RegisterPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<RegisterMode>("manual");
  const { error: liffError, isLoading: isLiffLoading, profile } = useLiff();
  const {
    campaignId,
    isSubmitting,
    message,
    setFormattedTicketNo,
    setMessage,
    setOrderNo,
    setSuccessMessage,
    submitRegister,
    successMessage,
    ticketNo,
  } = useRegisterForm({ profile });

  const handleTicketDetected = useCallback(
    (orderNo: string) => {
      setOrderNo(orderNo);
      setMode("manual");
    },
    [setOrderNo],
  );

  const { isScannerVisible, isScanning, startScanner } = useTicketScanner({
    onTicketDetected: handleTicketDetected,
    readerId,
    showMessage: setMessage,
  });

  const handleSuccessClose = useCallback(() => {
    setSuccessMessage("");
    navigate(`/progress?campaignId=${campaignId}`);
  }, [campaignId, navigate, setSuccessMessage]);

  const visibleMessage = message || liffError || "";

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#F8FBFD] via-[#F3F7FA] to-[#EDF3F7] text-slate-800">
      <div className="fixed right-[-80px] top-[-120px] h-[320px] w-[320px] rounded-full bg-sky-200/40 blur-3xl" />
      <div className="fixed bottom-[-100px] left-[-80px] h-[260px] w-[260px] rounded-full bg-cyan-200/30 blur-3xl" />

      <div className="relative z-10 mx-auto min-h-screen max-w-md px-5 py-8 pb-24">
        <section className="mb-6 text-center">
          <div className="mt-5 text-xs font-bold tracking-[0.35em] text-[#4FA3D9]">
            SAN-YING GO
          </div>
          <h1 className="mt-2 text-3xl font-black text-slate-800">活動註冊</h1>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            輸入車票號碼或掃描票券 QRCode，開始你的三鶯探索旅程。
          </p>
        </section>

        <section className="rounded-[36px] border border-white/70 bg-white/80 p-6 shadow-[0_20px_60px_rgba(44,110,155,0.12)] backdrop-blur-xl">
          <RegisterModeTabs mode={mode} onChange={setMode} />

          {mode === "manual" ? (
            <TicketManualPanel
              ticketNo={ticketNo}
              onTicketNoChange={setFormattedTicketNo}
            />
          ) : (
            <TicketScanPanel
              isScannerVisible={isScannerVisible}
              isScanning={isScanning}
              readerId={readerId}
              onStartScan={startScanner}
            />
          )}

          {visibleMessage && (
            <div className="mt-6 rounded-3xl border border-sky-100 bg-sky-50 p-4 text-sm font-bold leading-7 text-[#2C6E9B]">
              {visibleMessage}
            </div>
          )}

          <button
            className="mt-7 h-16 w-full rounded-[28px] bg-gradient-to-r from-[#183B5B] to-[#2C6E9B] text-lg font-black !text-white shadow-[0_16px_40px_rgba(44,110,155,0.25)] transition active:scale-[0.98] disabled:opacity-70"
            disabled={isLiffLoading || isSubmitting}
            style={{ color: "#fff" }}
            type="button"
            onClick={() => {
              void submitRegister();
            }}
          >
            {isSubmitting
              ? "註冊中..."
              : isLiffLoading
                ? "讀取 LINE 資料中..."
                : "確認註冊"}
          </button>
        </section>

        <RegisterNotice />
      </div>

      <RegisterSuccessModal
        message={successMessage}
        onClose={handleSuccessClose}
      />
    </main>
  );
}

export default RegisterPage;
