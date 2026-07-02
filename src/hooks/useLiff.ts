import { useEffect, useState } from "react";
import { initLiff, type LiffProfile } from "../liff/liffClient";

interface LiffState {
  error: string | null;
  isLoading: boolean;
  profile: LiffProfile | null;
}

export function useLiff() {
  const [state, setState] = useState<LiffState>({
    error: null,
    isLoading: true,
    profile: null,
  });

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        const profile = await initLiff();

        if (!isMounted) {
          return;
        }

        setState({
          error: profile ? null : "正在前往 LINE 登入...",
          isLoading: false,
          profile,
        });
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setState({
          error:
            error instanceof Error
              ? error.message
              : "LIFF 初始化失敗，請重新開啟頁面。",
          isLoading: false,
          profile: null,
        });
      }
    }

    void loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}
