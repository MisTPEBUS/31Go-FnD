import { useCallback, useState } from "react";
import { CAMPAIGN_ID, registerActivity } from "../api/register";
import type { LiffProfile } from "../liff/liffClient";

const ticketPattern = /^PO-[A-Z0-9]{10}$/;

function normalizeTicketInput(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
}

function toOrderNo(ticketNo: string) {
  return `PO-${ticketNo.trim().toUpperCase()}`;
}

interface UseRegisterFormOptions {
  profile: LiffProfile | null;
}

export function useRegisterForm({ profile }: UseRegisterFormOptions) {
  const [message, setMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [ticketNo, setTicketNo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setFormattedTicketNo = useCallback((value: string) => {
    setTicketNo(normalizeTicketInput(value));
  }, []);

  const setOrderNo = useCallback((orderNo: string) => {
    setTicketNo(normalizeTicketInput(orderNo.replace(/^PO-/i, "")));
  }, []);

  const submitRegister = useCallback(async () => {
    setMessage("");

    const orderNo = toOrderNo(ticketNo);

    if (!ticketPattern.test(orderNo)) {
      setMessage("請輸入正確票號格式：PO-xxxxxxxxxx");
      return;
    }

    if (!profile) {
      setMessage("LINE 使用者資料讀取失敗，請重新開啟頁面。");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await registerActivity({
        CampaignId: CAMPAIGN_ID,
        LineUserId: profile.lineUserId,
        Name: profile.displayName || "",
        OrderNo: orderNo,
        TicketNo: "",
      });

      setSuccessMessage(result.message || `車票號碼 ${orderNo} 已完成註冊。`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "系統發生錯誤");
    } finally {
      setIsSubmitting(false);
    }
  }, [profile, ticketNo]);

  return {
    campaignId: CAMPAIGN_ID,
    isSubmitting,
    message,
    setFormattedTicketNo,
    setMessage,
    setOrderNo,
    setSuccessMessage,
    submitRegister,
    successMessage,
    ticketNo,
  };
}
