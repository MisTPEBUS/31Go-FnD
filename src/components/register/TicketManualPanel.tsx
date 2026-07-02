interface TicketManualPanelProps {
  ticketNo: string;
  onTicketNoChange: (value: string) => void;
}

function TicketManualPanel({
  ticketNo,
  onTicketNoChange,
}: TicketManualPanelProps) {
  return (
    <div className="mt-7">
      <div className="text-xs tracking-[0.25em] text-slate-400">
        TICKET NUMBER
      </div>

      <label
        className="mt-3 block text-sm font-bold text-slate-700"
        htmlFor="ticketNoInput"
      >
        車票號碼
      </label>

      <div className="mt-3 flex h-16 items-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 focus-within:border-[#4FA3D9] focus-within:ring-4 focus-within:ring-sky-100">
        <div className="shrink-0 border-r border-slate-200 px-5 text-lg font-black text-slate-700">
          PO-
        </div>
        <input
          className="h-full flex-1 bg-transparent px-4 text-center text-lg font-black tracking-[0.12em] outline-none"
          id="ticketNoInput"
          inputMode="text"
          maxLength={10}
          placeholder="xxxxxxxxxx"
          type="text"
          value={ticketNo}
          onChange={(event) => onTicketNoChange(event.target.value)}
        />
      </div>

      <p className="mt-3 text-xs leading-6 text-slate-400">
        格式範例：PO-1234567890
      </p>
    </div>
  );
}

export default TicketManualPanel;
