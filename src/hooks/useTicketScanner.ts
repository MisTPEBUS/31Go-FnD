import { useCallback, useEffect, useRef, useState } from "react";
import type { Html5Qrcode } from "html5-qrcode";
import { checkQrTicket } from "../api/register";

interface UseTicketScannerOptions {
  onTicketDetected: (orderNo: string) => void;
  readerId: string;
  showMessage: (message: string) => void;
}

export function useTicketScanner({
  onTicketDetected,
  readerId,
  showMessage,
}: UseTicketScannerOptions) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [isScannerVisible, setIsScannerVisible] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const stopScanner = useCallback(async () => {
    const scanner = scannerRef.current;

    if (!scanner) {
      return;
    }

    try {
      await scanner.stop();
    } catch {
      // Scanner can already be stopped after a decode or permission error.
    }

    try {
      await scanner.clear();
    } catch {
      // Clearing is best effort because the underlying library owns the DOM.
    }

    scannerRef.current = null;
    setIsScanning(false);
  }, []);

  const handleScanSuccess = useCallback(
    async (decodedText: string) => {
      try {
        const orderNo = await checkQrTicket(decodedText);

        onTicketDetected(orderNo);
        showMessage(`已取得票號：${orderNo}`);
      } catch (error) {
        showMessage(error instanceof Error ? error.message : "車票不存在");
      } finally {
        await stopScanner();
        setIsScannerVisible(false);
      }
    },
    [onTicketDetected, showMessage, stopScanner],
  );

  const startScanner = useCallback(async () => {
    try {
      setIsScannerVisible(true);
      setIsScanning(true);

      await stopScanner();

      const { Html5Qrcode } = await import("html5-qrcode");
      const scanner = new Html5Qrcode(readerId);

      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 240 },
        (decodedText) => {
          void handleScanSuccess(decodedText);
        },
        undefined,
      );

      document.getElementById(readerId)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    } catch (error) {
      setIsScanning(false);
      setIsScannerVisible(false);
      showMessage(
        error instanceof Error
          ? error.message
          : "無法開啟相機，請確認瀏覽器權限。",
      );
    }
  }, [handleScanSuccess, readerId, showMessage, stopScanner]);

  useEffect(() => {
    return () => {
      void stopScanner();
    };
  }, [stopScanner]);

  return {
    isScannerVisible,
    isScanning,
    startScanner,
    stopScanner,
  };
}
