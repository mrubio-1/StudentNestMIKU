import { request } from "./client";
import { USE_MOCK_API } from "./config";

const reportStore = [];

export async function submitReport(report) {
  if (USE_MOCK_API) {
    reportStore.push({
      ...report,
      id: String(reportStore.length + 1),
      createdAt: new Date().toISOString(),
    });
    return { ok: true };
  }

  return request("/reports", {
    method: "POST",
    body: report,
  });
}
