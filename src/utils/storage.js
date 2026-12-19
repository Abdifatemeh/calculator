const STORAGE_KEY = "calculator-history";

// خوندن تاریخچه از LocalStorage
export function loadHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return [];
    }
    const data = JSON.parse(saved);
    if (Array.isArray(data)) {
      return data;
    }
    return [];
  } catch {
    return [];
  }
}

// ذخیره‌ی تاریخچه در LocalStorage
export function saveHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // اگه ذخیره نشد، برنامه همچنان کار می‌کنه
  }
}