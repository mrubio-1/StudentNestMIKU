import { request } from "./client";
import { USE_MOCK_API } from "./config";
import { readStoredValue, writeStoredValue } from "./storage";

const REPORT_STORAGE_KEY = "reports";

export async function submitReport(report) {
  if (USE_MOCK_API) {
    const reportStore = readStoredValue(REPORT_STORAGE_KEY, []);
    reportStore.push({
      ...report,
      id: String(reportStore.length + 1),
      createdAt: new Date().toISOString(),
    });
    writeStoredValue(REPORT_STORAGE_KEY, reportStore);
    return { ok: true };
  }

  return request("/reports", {
    method: "POST",
    body: report,
  });
}
