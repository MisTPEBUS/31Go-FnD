const DEFAULT_CAMPAIGN_ID = "2750ef49-8292-42fa-9660-273c46678aad";

export const CAMPAIGN_ID =
  import.meta.env.VITE_CAMPAIGN_ID?.trim() || DEFAULT_CAMPAIGN_ID;

function getApiBaseUrl() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL 尚未設定");
  }

  return apiBaseUrl.replace(/\/$/, "");
}

async function parseApiResponse<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T & {
    message?: string;
    success?: boolean;
  };

  if (!response.ok || data.success === false) {
    throw new Error(data.message || "請求失敗，請稍後再試。");
  }

  return data;
}

export interface RegisterPayload {
  LineUserId: string;
  Name: string;
  OrderNo: string;
  TicketNo: string;
  CampaignId: string;
}

export interface RegisterResponse {
  success: boolean;
  message?: string;
}

export interface TicketCheckResponse {
  success: boolean;
  message?: string;
  data: {
    redeemCode: string;
  };
}

export async function checkQrTicket(qrTicketCode: string) {
  const response = await fetch(
    `${getApiBaseUrl()}/api/activity/register/Qr-Ticket-check`,
    {
      body: JSON.stringify({ qrTicketCode }),
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      method: "POST",
    },
  );

  const result = await parseApiResponse<TicketCheckResponse>(response);

  if (!result.data?.redeemCode) {
    throw new Error("查無票券資料");
  }

  return result.data.redeemCode;
}

export async function registerActivity(payload: RegisterPayload) {
  const response = await fetch(`${getApiBaseUrl()}/api/activity/register`, {
    body: JSON.stringify(payload),
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true",
    },
    method: "POST",
  });

  return parseApiResponse<RegisterResponse>(response);
}
