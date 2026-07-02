import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const FaqPage = lazy(() => import("../pages/front/FaqPage"));
const RegisterPage = lazy(() => import("../pages/front/RegisterPage"));

function AppRoutes() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA] text-sm font-bold text-slate-500">
          載入中...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Navigate to="/faq" replace />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/faq.html" element={<Navigate to="/faq" replace />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/register.html"
          element={<Navigate to="/register" replace />}
        />
        <Route path="*" element={<Navigate to="/faq" replace />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
