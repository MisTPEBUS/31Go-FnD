interface RegisterSuccessModalProps {
  message: string;
  onClose: () => void;
}

function RegisterSuccessModal({ message, onClose }: RegisterSuccessModalProps) {
  if (!message) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">
      <div className="w-full max-w-sm rounded-[36px] bg-white p-8 text-center shadow-2xl">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-4xl font-black text-emerald-600">
          ✓
        </div>

        <h2 className="mt-6 text-2xl font-black text-slate-800">註冊完成</h2>
        <p className="mt-4 text-sm leading-7 text-slate-500">{message}</p>

        <button
          className="mt-7 h-12 w-full rounded-2xl bg-[#2C6E9B] font-bold !text-white"
          style={{ color: "#fff" }}
          type="button"
          onClick={onClose}
        >
          確定
        </button>
      </div>
    </div>
  );
}

export default RegisterSuccessModal;
