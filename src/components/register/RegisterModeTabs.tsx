export type RegisterMode = "manual" | "scan";

interface RegisterModeTabsProps {
  mode: RegisterMode;
  onChange: (mode: RegisterMode) => void;
}

function RegisterModeTabs({ mode, onChange }: RegisterModeTabsProps) {
  const activeClass = "bg-white text-[#2C6E9B] shadow-sm";
  const inactiveClass = "text-slate-500";

  return (
    <div className="grid grid-cols-2 gap-3 rounded-[24px] bg-slate-100 p-2">
      <button
        className={`h-12 rounded-2xl font-black transition ${
          mode === "manual" ? activeClass : inactiveClass
        }`}
        type="button"
        onClick={() => onChange("manual")}
      >
        輸入票號
      </button>
      <button
        className={`h-12 rounded-2xl font-black transition ${
          mode === "scan" ? activeClass : inactiveClass
        }`}
        type="button"
        onClick={() => onChange("scan")}
      >
        掃描 QR
      </button>
    </div>
  );
}

export default RegisterModeTabs;
