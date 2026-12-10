/* 智慧出門隨身管家 — script.js
   純前端原型：不使用資料庫，行程、清單勾選與地點存在瀏覽器 localStorage。
   氣象署 F-C0032-001 與環境部 AQX_P_432 為規劃中，尚未串接即時 API。 */
"use strict";

/* ---------- 基本資料 ---------- */
const SCENARIOS = {
  school: {
    label: "上學",
    items: ["手機", "錢包／悠遊卡", "鑰匙", "筆電或平板", "充電線", "水壺", "雨傘"],
    outfit: "穿好走的鞋，帶一件薄外套應付教室冷氣"
  },
  work: {
    label: "上班",
    items: ["手機", "錢包／悠遊卡", "鑰匙", "識別證", "筆電", "充電線", "雨傘"],
    outfit: "選俐落好活動的穿搭，包包裡備一件薄外套"
  },
  sport: {
    label: "運動",
    items: ["運動鞋", "水壺", "毛巾", "換洗衣物", "手機", "鑰匙"],
    outfit: "穿透氣排汗的衣服，運動後記得補水"
  },
  travel: {
    label: "旅行",
    items: ["身分證件", "手機", "錢包", "充電器／行動電源", "盥洗用品", "換洗衣物", "雨傘"],
    outfit: "穿好走的鞋，衣服用洋蔥式穿法應付溫差"
  },
  date: {
    label: "約會",
    items: ["手機", "錢包", "鑰匙", "面紙", "雨傘", "小禮物（如果有準備）"],
    outfit: "穿乾淨合身、自己舒服的衣服就好"
  },
  gathering: {
    label: "朋友聚餐",
    items: ["手機", "錢包／支付工具", "鑰匙", "面紙", "雨傘"],
    outfit: "輕鬆休閒即可，帶件薄外套應付餐廳冷氣"
  },
  shopping: {
    label: "購物採買",
    items: ["手機", "錢包／支付工具", "購物袋", "採買清單", "鑰匙"],
    outfit: "穿好走的鞋，帶大一點的袋子比較方便"
  },
  errand: {
    label: "就醫／辦事",
    items: ["身分證件", "健保卡", "手機", "錢包", "相關文件", "雨傘"],
    outfit: "穿方便穿脫的衣服，文件先放進包包同一層"
  }
};

/* 22 縣市與概略座標（供自動定位找最近縣市） */
const CITIES = [
  ["臺北市", 25.033, 121.565], ["新北市", 25.012, 121.465],
  ["桃園市", 24.994, 121.301], ["臺中市", 24.137, 120.687],
  ["臺南市", 22.999, 120.227], ["高雄市", 22.627, 120.301],
  ["基隆市", 25.128, 121.742], ["新竹市", 24.814, 120.967],
  ["嘉義市", 23.480, 120.449], ["新竹縣", 24.839, 121.012],
  ["苗栗縣", 24.560, 120.821], ["彰化縣", 24.052, 120.516],
  ["南投縣", 23.961, 120.972], ["雲林縣", 23.709, 120.431],
  ["嘉義縣", 23.452, 120.255], ["屏東縣", 22.551, 120.549],
  ["宜蘭縣", 24.702, 121.738], ["花蓮縣", 23.987, 121.601],
  ["臺東縣", 22.755, 121.144], ["澎湖縣", 23.571, 119.579],
  ["金門縣", 24.433, 118.318], ["連江縣", 26.160, 119.949]
];

/* ---------- 狀態與本地儲存 ---------- */
const STORAGE_KEY = "smartButlerState.v1";
const defaultState = {
  scenario: "school",
  city: "臺北市",
  aqi: 65,
  schedules: [],
  checked: {},
  customItems: {}
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Object.assign({}, defaultState, saved || {});
  } catch (error) {
    return Object.assign({}, defaultState);
  }
}

let state = loadState();
let editingId = null;
let pendingDeleteId = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ---------- DOM ---------- */
const $ = (id) => document.getElementById(id);
const els = {
  todayLabel: $("todayLabel"),
  scenarioChips: $("scenarioChips"),
  citySelect: $("citySelect"),
  locateButton: $("locateButton"),
  locateStatus: $("locateStatus"),
  overviewAdvice: $("overviewAdvice"),
  weatherCity: $("weatherCity"),
  aqiRange: $("aqiRange"),
  aqiValue: $("aqiValue"),
  aqiLevel: $("aqiLevel"),
  aqiDot: $("aqiDot"),
  aqiAdvice: $("aqiAdvice"),
  checklist: $("checklist"),
  checklistProgress: $("checklistProgress"),
  progressBar: $("progressBar"),
  customItemForm: $("customItemForm"),
  customItemInput: $("customItemInput"),
  resetChecklistButton: $("resetChecklistButton"),
  scheduleForm: $("scheduleForm"),
  scheduleTitleInput: $("scheduleTitleInput"),
  scheduleDateInput: $("scheduleDateInput"),
  arrivalTimeInput: $("arrivalTimeInput"),
  travelMinutesInput: $("travelMinutesInput"),
  bufferMinutesInput: $("bufferMinutesInput"),
  transportSelect: $("transportSelect"),
  locationInput: $("locationInput"),
  scheduleSubmitButton: $("scheduleSubmitButton"),
  cancelEditButton: $("cancelEditButton"),
  scheduleList: $("scheduleList"),
  scheduleEmpty: $("scheduleEmpty"),
  reminderCard: document.querySelector(".reminder-card"),
  reminderBadge: $("reminderBadge"),
  reminderMain: $("reminderMain"),
  reminderDetail: $("reminderDetail"),
  countdown: $("countdown")
};

/* ---------- 工具函式 ---------- */
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function pad(number) { return String(number).padStart(2, "0"); }

function formatTime(date) {
  return pad(date.getHours()) + ":" + pad(date.getMinutes());
}

function formatDateLabel(dateText) {
  const date = new Date(dateText + "T00:00:00");
  return date.toLocaleDateString("zh-TW", {
    month: "long", day: "numeric", weekday: "short"
  });
}

function arrivalDate(schedule) {
  return new Date(schedule.date + "T" + schedule.arrivalTime + ":00");
}

/* 核心算法：出發時間 = 抵達時間 − 交通時間 − 緩衝時間 */
function departureDate(schedule) {
  const totalMinutes = Number(schedule.travelMinutes) + Number(schedule.bufferMinutes);
  return new Date(arrivalDate(schedule).getTime() - totalMinutes * 60000);
}

function aqiInfo(aqi) {
  if (aqi <= 50) return { level: "良好", color: "#22c55e", advice: "空氣很好，適合戶外活動。" };
  if (aqi <= 100) return { level: "普通", color: "#eab308", advice: "空氣普通，一般活動沒問題，敏感族群留意身體狀況。" };
  if (aqi <= 150) return { level: "對敏感族群不健康", color: "#f97316", advice: "建議戴口罩，敏感族群減少長時間戶外活動。" };
  if (aqi <= 200) return { level: "對所有族群不健康", color: "#ef4444", advice: "請戴口罩，減少戶外活動，運動改到室內。" };
  if (aqi <= 300) return { level: "非常不健康", color: "#a855f7", advice: "避免戶外活動，外出務必戴口罩。" };
  return { level: "危害", color: "#881337", advice: "盡量不要外出，留在室內並關好門窗。" };
}

function currentItems() {
  const base = SCENARIOS[state.scenario].items.slice();
  if (state.aqi >= 101) base.push("口罩");
  const custom = state.customItems[state.scenario] || [];
  return Array.from(new Set(base.concat(custom)));
}

/* ---------- 畫面渲染 ---------- */
function renderToday() {
  els.todayLabel.textContent = new Date().toLocaleDateString("zh-TW", {
    year: "numeric", month: "long", day: "numeric", weekday: "long"
  });
}

function renderScenarios() {
  els.scenarioChips.innerHTML = Object.keys(SCENARIOS).map((key) => {
    const pressed = key === state.scenario ? "true" : "false";
    return '<button type="button" class="chip" data-scenario="' + key +
      '" aria-pressed="' + pressed + '">' + SCENARIOS[key].label + "</button>";
  }).join("");
}

function renderCities() {
  els.citySelect.innerHTML = CITIES.map(([name]) =>
    '<option value="' + name + '">' + name + "</option>"
  ).join("");
  els.citySelect.value = state.city;
  els.weatherCity.textContent = state.city;
}

function renderAqiAndAdvice() {
  const info = aqiInfo(state.aqi);
  els.aqiRange.value = state.aqi;
  els.aqiValue.textContent = state.aqi;
  els.aqiLevel.textContent = info.level;
  els.aqiDot.style.background = info.color;
  els.aqiAdvice.textContent = info.advice;

  const scenario = SCENARIOS[state.scenario];
  els.overviewAdvice.textContent =
    state.city + "天氣即時資料尚未串接，出門前留意預報、備傘；" +
    "空氣 AQI 預覽值 " + state.aqi + "（" + info.level + "），" + info.advice +
    "穿搭建議：" + scenario.outfit + "。";
}

function renderChecklist() {
  const items = currentItems();
  const checkedForScenario = state.checked[state.scenario] || {};
  let done = 0;

  els.checklist.innerHTML = items.map((item) => {
    const isChecked = Boolean(checkedForScenario[item]);
    if (isChecked) done += 1;
    return '<li><label class="' + (isChecked ? "is-done" : "") + '">' +
      '<input type="checkbox" data-item="' + escapeHtml(item) + '"' +
      (isChecked ? " checked" : "") + " />" +
      "<span>" + escapeHtml(item) + "</span></label></li>";
  }).join("");

  els.checklistProgress.textContent = done + " / " + items.length;
  els.progressBar.style.width = items.length ? (done / items.length * 100) + "%" : "0";
}

function sortedSchedules() {
  return state.schedules.slice().sort((a, b) => arrivalDate(a) - arrivalDate(b));
}

function renderSchedules() {
  const schedules = sortedSchedules();
  els.scheduleEmpty.hidden = schedules.length > 0;
  els.scheduleList.innerHTML = schedules.map((schedule) => {
    const departure = departureDate(schedule);
    const place = schedule.location ? " · " + escapeHtml(schedule.location) : "";
    return '<article class="schedule-item">' +
      "<div>" +
        "<h3>" + escapeHtml(schedule.title) + "</h3>" +
        '<p class="schedule-meta">' + formatDateLabel(schedule.date) +
          " " + schedule.arrivalTime + " 抵達" + place + " · " +
          escapeHtml(schedule.transport) + " " + schedule.travelMinutes +
          " 分鐘 · 緩衝 " + schedule.bufferMinutes + " 分鐘</p>" +
        '<p class="schedule-departure">最晚 ' + formatTime(departure) + " 出發</p>" +
      "</div>" +
      '<div class="schedule-actions">' +
        '<button type="button" class="small-button" data-action="edit" data-id="' + schedule.id + '">修改</button>' +
        '<button type="button" class="small-button is-danger" data-action="delete" data-id="' + schedule.id + '">刪除</button>' +
      "</div>" +
    "</article>";
  }).join("");
  renderReminder();
}

function renderReminder() {
  const now = new Date();
  const next = sortedSchedules().find((schedule) => arrivalDate(schedule) > now);

  if (!next) {
    els.reminderBadge.textContent = "尚無行程";
    els.reminderMain.textContent = "新增行程後，這裡會算出最晚出發時間。";
    els.reminderDetail.textContent = "出發時間 = 抵達時間 − 交通時間 − 緩衝時間";
    els.countdown.textContent = "";
    els.reminderCard.classList.remove("is-urgent");
    return;
  }

  const departure = departureDate(next);
  const minutesLeft = Math.round((departure - now) / 60000);
  els.reminderBadge.textContent = formatDateLabel(next.date);
  els.reminderMain.textContent = "「" + next.title + "」最晚 " + formatTime(departure) + " 出發";
  els.reminderDetail.textContent =
    next.arrivalTime + " 抵達 · " + next.transport + " " + next.travelMinutes +
    " 分鐘 · 緩衝 " + next.bufferMinutes + " 分鐘" +
    (next.location ? " · " + next.location : "") +
    " · 空氣 AQI 預覽值 " + state.aqi + "（" + aqiInfo(state.aqi).level + "）";

  if (minutesLeft > 60) {
    els.countdown.textContent = "距離出發還有約 " + Math.floor(minutesLeft / 60) +
      " 小時 " + (minutesLeft % 60) + " 分鐘";
  } else if (minutesLeft > 0) {
    els.countdown.textContent = "距離出發還有 " + minutesLeft + " 分鐘";
  } else {
    els.countdown.textContent = "已經到出發時間了，現在就出門吧！";
  }
  els.reminderCard.classList.toggle("is-urgent", minutesLeft <= 10);
}

function renderAll() {
  renderToday();
  renderScenarios();
  renderCities();
  renderAqiAndAdvice();
  renderChecklist();
  renderSchedules();
}

/* ---------- 事件 ---------- */
els.scenarioChips.addEventListener("click", (event) => {
  const button = event.target.closest("[data-scenario]");
  if (!button) return;
  state.scenario = button.dataset.scenario;
  saveState();
  renderScenarios();
  renderAqiAndAdvice();
  renderChecklist();
});

els.citySelect.addEventListener("change", () => {
  state.city = els.citySelect.value;
  saveState();
  renderCities();
  renderAqiAndAdvice();
  els.locateStatus.textContent = "已記住地點：" + state.city;
});

els.locateButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    els.locateStatus.textContent = "這個瀏覽器不支援定位，請用下拉選單選縣市。";
    return;
  }
  els.locateStatus.textContent = "定位中…";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      let nearest = CITIES[0];
      let nearestDistance = Infinity;
      CITIES.forEach((city) => {
        const distance = Math.hypot(city[1] - latitude, city[2] - longitude);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = city;
        }
      });
      state.city = nearest[0];
      saveState();
      renderCities();
      renderAqiAndAdvice();
      els.locateStatus.textContent = "已定位到最近的縣市：" + state.city;
    },
    () => {
      els.locateStatus.textContent = "定位失敗或未授權，請用下拉選單選縣市。";
    },
    { timeout: 8000 }
  );
});

els.aqiRange.addEventListener("input", () => {
  state.aqi = Number(els.aqiRange.value);
  saveState();
  renderAqiAndAdvice();
  renderChecklist();
  renderReminder();
});

els.checklist.addEventListener("change", (event) => {
  const checkbox = event.target.closest('input[type="checkbox"]');
  if (!checkbox) return;
  if (!state.checked[state.scenario]) state.checked[state.scenario] = {};
  state.checked[state.scenario][checkbox.dataset.item] = checkbox.checked;
  saveState();
  renderChecklist();
});

els.customItemForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = els.customItemInput.value.trim();
  if (!item) return;
  if (!state.customItems[state.scenario]) state.customItems[state.scenario] = [];
  if (!state.customItems[state.scenario].includes(item)) {
    state.customItems[state.scenario].push(item);
  }
  els.customItemInput.value = "";
  saveState();
  renderChecklist();
});

els.resetChecklistButton.addEventListener("click", () => {
  state.checked[state.scenario] = {};
  saveState();
  renderChecklist();
});

function resetScheduleForm() {
  editingId = null;
  els.scheduleForm.reset();
  els.travelMinutesInput.value = 30;
  els.bufferMinutesInput.value = 10;
  const today = new Date();
  els.scheduleDateInput.value = today.getFullYear() + "-" +
    pad(today.getMonth() + 1) + "-" + pad(today.getDate());
  els.scheduleSubmitButton.textContent = "新增行程";
  els.cancelEditButton.hidden = true;
}

els.scheduleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const schedule = {
    id: editingId || (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    title: els.scheduleTitleInput.value.trim(),
    date: els.scheduleDateInput.value,
    arrivalTime: els.arrivalTimeInput.value,
    travelMinutes: Number(els.travelMinutesInput.value),
    bufferMinutes: Number(els.bufferMinutesInput.value),
    transport: els.transportSelect.value,
    location: els.locationInput.value.trim()
  };
  if (!schedule.title || !schedule.date || !schedule.arrivalTime) return;

  if (editingId) {
    state.schedules = state.schedules.map((item) =>
      item.id === editingId ? schedule : item
    );
  } else {
    state.schedules.push(schedule);
  }
  saveState();
  resetScheduleForm();
  renderSchedules();
});

els.cancelEditButton.addEventListener("click", resetScheduleForm);

els.scheduleList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const schedule = state.schedules.find((item) => item.id === button.dataset.id);
  if (!schedule) return;

  if (button.dataset.action === "edit") {
    editingId = schedule.id;
    els.scheduleTitleInput.value = schedule.title;
    els.scheduleDateInput.value = schedule.date;
    els.arrivalTimeInput.value = schedule.arrivalTime;
    els.travelMinutesInput.value = schedule.travelMinutes;
    els.bufferMinutesInput.value = schedule.bufferMinutes;
    els.transportSelect.value = schedule.transport;
    els.locationInput.value = schedule.location || "";
    els.scheduleSubmitButton.textContent = "儲存修改";
    els.cancelEditButton.hidden = false;
    els.scheduleTitleInput.focus();
    els.scheduleForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (button.dataset.action === "delete") {
    /* 兩段式確認：第一次按下變成確認文字，再按一次才真的刪除 */
    if (pendingDeleteId !== schedule.id) {
      pendingDeleteId = schedule.id;
      button.textContent = "再按一次刪除";
      return;
    }
    pendingDeleteId = null;
    state.schedules = state.schedules.filter((item) => item.id !== schedule.id);
    if (editingId === schedule.id) resetScheduleForm();
    saveState();
    renderSchedules();
  }
});

/* ---------- 啟動 ---------- */
resetScheduleForm();
renderAll();
setInterval(renderReminder, 30000);
