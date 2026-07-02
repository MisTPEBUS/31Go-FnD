interface TicketScanPanelProps {
  isScannerVisible: boolean;
  isScanning: boolean;
  readerId: string;
  onStartScan: () => void;
}

function TicketScanPanel({
  isScannerVisible,
  isScanning,
  readerId,
  onStartScan,
}: TicketScanPanelProps) {
  return (
    <div className="mt-7">
      <div className="text-xs tracking-[0.25em] text-slate-400">
        QR CODE SCAN
      </div>

      <h2 className="mt-3 text-lg font-black text-slate-800">
        掃描票券 QRCode
      </h2>

      <p className="mt-2 text-sm leading-7 text-slate-500">
        請將票券上的 QRCode
        對準相機。掃描後會自動填入車票號碼，仍需點擊確認註冊。
      </p>

      <button
        className="mt-5 h-14 w-full rounded-2xl bg-gradient-to-r from-[#4FA3D9] to-[#2C6E9B] font-bold !text-white shadow-lg shadow-sky-200/50 transition active:scale-[0.98] disabled:opacity-70"
        disabled={isScanning}
        style={{ color: "#fff" }}
        type="button"
        onClick={onStartScan}
      >
        {isScanning ? "掃描中..." : "開啟相機掃描"}
      </button>

      {isScannerVisible && (
        <div className="mt-5 overflow-hidden rounded-[28px] border border-slate-200 bg-black">
          <div id={readerId} />
        </div>
      )}
    </div>
  );
}

export default TicketScanPanel;
