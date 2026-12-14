const STORAGE_KEY = "home-expenses-v1";
const PRIVATE_FINANCE_KEY = "home-expenses-private-finance-v1";
const APP_VERSION = "2026-12-14-corregir-fechas-cierre-v47";
const DEFAULT_SUPABASE_STATE_ID = "hogar-eze-tami";
const CLOUD_PULL_INTERVAL_MS = 15000;
const moneyFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});
const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});
const dayHeadingFormatter = new Intl.DateTimeFormat("es-AR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});
const chartColors = ["#ec3013", "#7d7979", "#ff9783", "#201e1d", "#dd2b0f", "#bab6b6"];
const categories = [
  "Farmacia",
  "Supermercado",
  "Verduleria",
  "Carniceria",
  "Polleria/Pescaderia",
  "Despensa",
  "Dietetica",
  "Fiambreria",
  "Servicios",
  "Tarjeta de credito",
  "Combustible",
  "Otros",
];
const foodCategories = new Set([
  "Supermercado",
  "Verduleria",
  "Carniceria",
  "Polleria/Pescaderia",
  "Despensa",
  "Dietetica",
  "Fiambreria",
  "Comida",
]);
const sharedExpenseKeywords = [
  "seguro",
  "integrity",
  "cia seg la mer",
  "galicia seguro",
  "galicia seguros",
  "auto",
  "hogar",
  "moto",
  "netflix",
  "spotify",
  "disney",
  "prime",
  "amazon",
  "max",
  "hbo",
  "paramount",
  "youtube",
  "flow",
  "internet",
  "movistar",
  "telecentro",
  "claro",
  "edenor",
  "edesur",
  "aysa",
  "metrogas",
];
const ignoredStatementKeywords = [
  "pago",
  "saldo",
  "interes",
  "intereses",
  "financiacion",
  "financiación",
  "iva",
  "impuesto",
  "sellos",
  "resumen",
  "vencimiento",
  "debito automatico pago",
];
const householdCommonCategories = new Set([
  "Farmacia",
  "Supermercado",
  "Verduleria",
  "Carniceria",
  "Polleria/Pescaderia",
  "Despensa",
  "Dietetica",
  "Fiambreria",
  "Combustible",
]);
const spanishMonthAbbreviations = {
  ene: 1,
  feb: 2,
  mar: 3,
  abr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  ago: 8,
  sep: 9,
  set: 9,
  oct: 10,
  nov: 11,
  dic: 12,
};
const defaultState = {
  people: ["Eze", "Tami"],
  peopleUpdatedAt: 0,
  deviceOwner: "Eze",
  expenses: [],
  personalExpenses: [],
  settlements: [],
  recurringExpenses: [],
  notes: [],
  budgets: {},
  budgetsUpdatedAt: 0,
  personalBudgets: {},
  personalBudgetsUpdatedAt: 0,
};

const elements = {
  expenseToast: document.querySelector("#expenseToast"),
  expenseToastText: document.querySelector("#expenseToastText"),
  periodStart: document.querySelector("#periodStart"),
  periodEnd: document.querySelector("#periodEnd"),
  periodWeekButton: document.querySelector("#periodWeekButton"),
  periodMonthButton: document.querySelector("#periodMonthButton"),
  periodPrevButton: document.querySelector("#periodPrevButton"),
  periodNextButton: document.querySelector("#periodNextButton"),
  settingsOpenButton: document.querySelector("#settingsOpenButton"),
  settingsCloseButton: document.querySelector("#settingsCloseButton"),
  loadViewButton: document.querySelector("#loadViewButton"),
  summaryViewButton: document.querySelector("#summaryViewButton"),
  movementsViewButton: document.querySelector("#movementsViewButton"),
  historyViewButton: document.querySelector("#historyViewButton"),
  notesViewButton: document.querySelector("#notesViewButton"),
  notesTabBadge: document.querySelector("#notesTabBadge"),
  noteForm: document.querySelector("#noteForm"),
  noteText: document.querySelector("#noteText"),
  noteDueDate: document.querySelector("#noteDueDate"),
  noteSubmitButton: document.querySelector("#noteSubmitButton"),
  noteCancelEditButton: document.querySelector("#noteCancelEditButton"),
  notesList: document.querySelector("#notesList"),
  notesEmptyState: document.querySelector("#notesEmptyState"),
  dailyView: document.querySelector("#dailyView"),
  settingsView: document.querySelector("#settingsView"),
  exportBackupButton: document.querySelector("#exportBackupButton"),
  importBackupInput: document.querySelector("#importBackupInput"),
  backupStatus: document.querySelector("#backupStatus"),
  syncPullButton: document.querySelector("#syncPullButton"),
  syncPushButton: document.querySelector("#syncPushButton"),
  syncStatus: document.querySelector("#syncStatus"),
  peopleForm: document.querySelector("#peopleForm"),
  personAInput: document.querySelector("#personAInput"),
  personBInput: document.querySelector("#personBInput"),
  deviceOwnerSelect: document.querySelector("#deviceOwnerSelect"),
  commonPayerLabel: document.querySelector("#commonPayerLabel"),
  personalOwnerLabel: document.querySelector("#personalOwnerLabel"),
  personANameSummary: document.querySelector("#personANameSummary"),
  personBNameSummary: document.querySelector("#personBNameSummary"),
  totalAmount: document.querySelector("#totalAmount"),
  personATotal: document.querySelector("#personATotal"),
  personBTotal: document.querySelector("#personBTotal"),
  settlementText: document.querySelector("#settlementText"),
  settlementBlockLabel: document.querySelector("#settlementBlockLabel"),
  settlementMeta: document.querySelector("#settlementMeta"),
  unsettleWeekButton: document.querySelector("#unsettleWeekButton"),
  settlementDetailBadge: document.querySelector("#settlementDetailBadge"),
  settlementDetailIntro: document.querySelector("#settlementDetailIntro"),
  settlementBreakdown: document.querySelector("#settlementBreakdown"),
  monthRangeLabel: document.querySelector("#monthRangeLabel"),
  monthlyTitle: document.querySelector("#monthlyTitle"),
  monthlySummary: document.querySelector("#monthlySummary"),
  commonCategoryImpact: document.querySelector("#commonCategoryImpact"),
  privateIncomeCard: document.querySelector("#privateIncomeCard"),
  privateIncomeOwner: document.querySelector("#privateIncomeOwner"),
  privateIncomeInput: document.querySelector("#privateIncomeInput"),
  privateIncomeMetrics: document.querySelector("#privateIncomeMetrics"),
  privateCategoryImpact: document.querySelector("#privateCategoryImpact"),
  expenseForm: document.querySelector("#expenseForm"),
  expenseDate: document.querySelector("#expenseDate"),
  expensePayer: document.querySelector("#expensePayer"),
  expenseCategory: document.querySelector("#expenseCategory"),
  expenseAmount: document.querySelector("#expenseAmount"),
  expensePaymentMethod: document.querySelector("#expensePaymentMethod"),
  expenseNote: document.querySelector("#expenseNote"),
  commonTabButton: document.querySelector("#commonTabButton"),
  personalTabButton: document.querySelector("#personalTabButton"),
  modePrivacyNote: document.querySelector("#modePrivacyNote"),
  commonSubmitButton: document.querySelector("#commonSubmitButton"),
  personalSubmitButton: document.querySelector("#personalSubmitButton"),
  expensePanelTitle: document.querySelector("#expensePanelTitle"),
  expensePanelSubtitle: document.querySelector("#expensePanelSubtitle"),
  cancelEditButton: document.querySelector("#cancelEditButton"),
  commonExpenseSection: document.querySelector("#commonExpenseSection"),
  personalExpenseSection: document.querySelector("#personalExpenseSection"),
  commonRecordsSection: document.querySelector("#commonRecordsSection"),
  personalRecordsSection: document.querySelector("#personalRecordsSection"),
  personalExpenseForm: document.querySelector("#personalExpenseForm"),
  personalExpenseDate: document.querySelector("#personalExpenseDate"),
  personalExpenseOwner: document.querySelector("#personalExpenseOwner"),
  personalExpenseCategory: document.querySelector("#personalExpenseCategory"),
  personalExpenseAmount: document.querySelector("#personalExpenseAmount"),
  personalExpensePaymentMethod: document.querySelector("#personalExpensePaymentMethod"),
  commonUsdHelper: document.querySelector("#commonUsdHelper"),
  commonUsdRate: document.querySelector("#commonUsdRate"),
  commonUsdStatus: document.querySelector("#commonUsdStatus"),
  commonUsdPreview: document.querySelector("#commonUsdPreview"),
  personalUsdHelper: document.querySelector("#personalUsdHelper"),
  personalUsdRate: document.querySelector("#personalUsdRate"),
  personalUsdStatus: document.querySelector("#personalUsdStatus"),
  personalUsdPreview: document.querySelector("#personalUsdPreview"),
  currencyToggleButtons: document.querySelectorAll(".currency-toggle button"),
  currencySymbols: document.querySelectorAll(".amount-hero .currency-symbol"),
  personalExpenseNote: document.querySelector("#personalExpenseNote"),
  personATotalCard: document.querySelector("#personATotalCard"),
  personBTotalCard: document.querySelector("#personBTotalCard"),
  settlementCard: document.querySelector("#settlementCard"),
  settlementDetailCard: document.querySelector("#settlementDetailCard"),
  personalCardFields: document.querySelector("#personalCardFields"),
  personalExpenseCard: document.querySelector("#personalExpenseCard"),
  personalExpenseInstallments: document.querySelector("#personalExpenseInstallments"),
  personalExpenseFirstInstallment: document.querySelector("#personalExpenseFirstInstallment"),
  personalInstallmentsToggle: document.querySelector("#personalInstallmentsToggle"),
  installmentChips: document.querySelector("#installmentChips"),
  installmentPreview: document.querySelector("#installmentPreview"),
  installmentsViewButton: document.querySelector("#installmentsViewButton"),
  installmentsTabBadge: document.querySelector("#installmentsTabBadge"),
  installmentsReminder: document.querySelector("#installmentsReminder"),
  installmentsReminderAmount: document.querySelector("#installmentsReminderAmount"),
  installmentsReminderMeta: document.querySelector("#installmentsReminderMeta"),
  installmentsEmptyState: document.querySelector("#installmentsEmptyState"),
  installmentsContent: document.querySelector("#installmentsContent"),
  installmentsMonthTotal: document.querySelector("#installmentsMonthTotal"),
  installmentsMonthMeta: document.querySelector("#installmentsMonthMeta"),
  installmentsMonthLabel: document.querySelector("#installmentsMonthLabel"),
  installmentsDebtTotal: document.querySelector("#installmentsDebtTotal"),
  installmentsDebtMeta: document.querySelector("#installmentsDebtMeta"),
  installmentsByCard: document.querySelector("#installmentsByCard"),
  installmentsProjection: document.querySelector("#installmentsProjection"),
  installmentsActiveCount: document.querySelector("#installmentsActiveCount"),
  installmentsActiveList: document.querySelector("#installmentsActiveList"),
  installmentsFinishedPanel: document.querySelector("#installmentsFinishedPanel"),
  installmentsFinishedList: document.querySelector("#installmentsFinishedList"),
  budgetForm: document.querySelector("#budgetForm"),
  budgetCategory: document.querySelector("#budgetCategory"),
  budgetAmount: document.querySelector("#budgetAmount"),
  budgetList: document.querySelector("#budgetList"),
  budgetPanelNote: document.querySelector("#budgetPanelNote"),
  recurringForm: document.querySelector("#recurringForm"),
  recurringNote: document.querySelector("#recurringNote"),
  recurringPayer: document.querySelector("#recurringPayer"),
  recurringCategory: document.querySelector("#recurringCategory"),
  recurringAmount: document.querySelector("#recurringAmount"),
  recurringFrequency: document.querySelector("#recurringFrequency"),
  recurringList: document.querySelector("#recurringList"),
  applyRecurringButton: document.querySelector("#applyRecurringButton"),
  cameraFile: document.querySelector("#cameraFile"),
  documentFile: document.querySelector("#documentFile"),
  receiptPreviewWrap: document.querySelector("#receiptPreviewWrap"),
  receiptPreview: document.querySelector("#receiptPreview"),
  receiptStatus: document.querySelector("#receiptStatus"),
  statementReview: document.querySelector("#statementReview"),
  voiceExpenseButton: document.querySelector("#voiceExpenseButton"),
  voiceStatus: document.querySelector("#voiceStatus"),
  categoryList: document.querySelector("#categoryList"),
  categoryPanelNote: document.querySelector("#categoryPanelNote"),
  commonExpenseColumns: document.querySelector("#commonExpenseColumns"),
  emptyState: document.querySelector("#emptyState"),
  weekRangeLabel: document.querySelector("#weekRangeLabel"),
  exportButton: document.querySelector("#exportButton"),
  exportMonthButton: document.querySelector("#exportMonthButton"),
  exportMonthPersonalButton: document.querySelector("#exportMonthPersonalButton"),
  movementDetailView: document.querySelector("#movementDetailView"),
  movementDetailKicker: document.querySelector("#movementDetailKicker"),
  movementDetailTitle: document.querySelector("#movementDetailTitle"),
  movementDetailAmount: document.querySelector("#movementDetailAmount"),
  movementDetailFields: document.querySelector("#movementDetailFields"),
  movementDetailCloseButton: document.querySelector("#movementDetailCloseButton"),
  movementDetailEditButton: document.querySelector("#movementDetailEditButton"),
  movementDetailDeleteButton: document.querySelector("#movementDetailDeleteButton"),
  settleWeekButton: document.querySelector("#settleWeekButton"),
  usePendingPeriodButton: document.querySelector("#usePendingPeriodButton"),
  clearWeekButton: document.querySelector("#clearWeekButton"),
  filterForm: document.querySelector("#filterForm"),
  searchInput: document.querySelector("#searchInput"),
  searchScope: document.querySelector("#searchScope"),
  searchResultsStatus: document.querySelector("#searchResultsStatus"),
  filterPayer: document.querySelector("#filterPayer"),
  filterCategory: document.querySelector("#filterCategory"),
  filterPaymentMethod: document.querySelector("#filterPaymentMethod"),
  clearFiltersButton: document.querySelector("#clearFiltersButton"),
  personalWeekLabel: document.querySelector("#personalWeekLabel"),
  personalWeekTotal: document.querySelector("#personalWeekTotal"),
  personalExpensesTable: document.querySelector("#personalExpensesTable"),
  personalEmptyState: document.querySelector("#personalEmptyState"),
  settlementHistory: document.querySelector("#settlementHistory"),
  categoryChart: document.querySelector("#categoryChart"),
  chartLegend: document.querySelector("#chartLegend"),
  barChartButton: document.querySelector("#barChartButton"),
  pieChartButton: document.querySelector("#pieChartButton"),
  chartWeekButton: document.querySelector("#chartWeekButton"),
  chartMonthButton: document.querySelector("#chartMonthButton"),
  chartPeriodNote: document.querySelector("#chartPeriodNote"),
  filterGroupBy: document.querySelector("#filterGroupBy"),
  commonMovementSummary: document.querySelector("#commonMovementSummary"),
  personalFilterGroupBy: document.querySelector("#personalFilterGroupBy"),
  personalFilterCategory: document.querySelector("#personalFilterCategory"),
  personalMovementSummary: document.querySelector("#personalMovementSummary"),
  appShell: document.querySelector("#appShell"),
  loadViewSections: document.querySelectorAll(".load-view-section"),
  summaryViewSections: document.querySelectorAll(".summary-view-section"),
  movementsViewSections: document.querySelectorAll(".movements-view-section"),
  historyViewSections: document.querySelectorAll(".history-view-section"),
  installmentsViewSections: document.querySelectorAll(".installments-view-section"),
  notesViewSections: document.querySelectorAll(".notes-view-section"),
};

let storageLoadError = null;
let state = loadState();
let privateFinance = loadPrivateFinance();
let chartType = "bar";
let chartPeriod = "week"; // "week" | "month"
let movementGroupBy = "day"; // "day" | "person" | "amount-desc" | "amount-asc"
let currentAppView = "load";
let currentEntryMode = "common";
let personalMovementCategory = "";
let editingExpense = null;
let editingNoteId = null;
let firstInstallmentTouched = false;
let openedMovement = null;
let entryCurrency = "ARS"; // "ARS" | "USD" — moneda del formulario de carga (compartida entre pestañas)
let isFetchingMepRate = false;
let voiceRecognition = null;
let isListeningForExpense = false;
let selectedDocumentFile = null;
let statementCandidates = [];
let supabaseClient = null;
let cloudSaveTimer = null;
let cloudPullTimer = null;
let cloudBusy = false;
let cloudDirty = false;
let cloudRetryAttempt = 0;
window.APP_FINANZAS_VERSION = APP_VERSION;
const filters = {
  search: "",
  payer: "",
  category: "",
  paymentMethod: "",
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return structuredClone(defaultState);
    return normalizeState(prepareLegacyStateData(JSON.parse(raw)));
  } catch (error) {
    // No escribir ni sincronizar una copia vacía sobre un archivo local ilegible.
    storageLoadError = error;
    return structuredClone(defaultState);
  }
}

function normalizeState(value) {
  return {
    people: Array.isArray(value.people) && value.people.length === 2 ? value.people : [...defaultState.people],
    peopleUpdatedAt: Number(value.peopleUpdatedAt) || 0,
    deviceOwner:
      Array.isArray(value.people) && value.people.includes(value.deviceOwner) ? value.deviceOwner : value.people?.[0] || defaultState.deviceOwner,
    expenses: Array.isArray(value.expenses) ? value.expenses.map(normalizeExpense).filter(Boolean) : [],
    personalExpenses: Array.isArray(value.personalExpenses)
      ? value.personalExpenses.map(normalizePersonalExpense).filter(Boolean)
      : [],
    settlements: Array.isArray(value.settlements) ? value.settlements.map(normalizeSettlement).filter(Boolean) : [],
    recurringExpenses: Array.isArray(value.recurringExpenses)
      ? value.recurringExpenses.map(normalizeRecurringExpense).filter(Boolean)
      : [],
    notes: Array.isArray(value.notes) ? value.notes.map(normalizeNote).filter(Boolean) : [],
    budgets: value.budgets && typeof value.budgets === "object" ? sanitizeBudgets(value.budgets) : {},
    budgetsUpdatedAt: Number(value.budgetsUpdatedAt) || 0,
    personalBudgets:
      value.personalBudgets && typeof value.personalBudgets === "object" ? sanitizeBudgets(value.personalBudgets) : {},
    personalBudgetsUpdatedAt: Number(value.personalBudgetsUpdatedAt) || 0,
  };
}

function normalizePersonalExpense(expense) {
  if (!expense || !expense.date || !expense.owner || !expense.category) return null;
  const amount = Number(expense.amount);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const createdAt = Number(expense.createdAt) || Date.now();
  return {
    id: expense.id || createId(),
    date: expense.date,
    owner: expense.owner,
    category: expense.category,
    paymentMethod: expense.paymentMethod || "",
    amount,
    note: expense.note || "",
    card: expense.card || "",
    usdAmount: Number(expense.usdAmount) > 0 ? Number(expense.usdAmount) : null,
    usdRate: Number(expense.usdRate) > 0 ? Number(expense.usdRate) : null,
    installments: Number(expense.installments) > 1 ? Math.floor(Number(expense.installments)) : 1,
    // Mes del primer vencimiento ("YYYY-MM"). Si falta (datos viejos), se asume el mes de la compra.
    firstInstallmentMonth: /^\d{4}-\d{2}$/.test(expense.firstInstallmentMonth || "")
      ? expense.firstInstallmentMonth
      : expense.date.slice(0, 7),
    createdAt,
    updatedAt: Number(expense.updatedAt) || createdAt,
    deletedAt: expense.deletedAt ? Number(expense.deletedAt) : null,
  };
}

function normalizeExpense(expense) {
  if (!expense || !expense.date || !expense.payer || !expense.category) return null;
  const amount = Number(expense.amount);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const createdAt = Number(expense.createdAt) || Date.now();
  return {
    id: expense.id || createId(),
    date: expense.date,
    payer: expense.payer,
    category: expense.category,
    paymentMethod: expense.paymentMethod || "",
    amount,
    note: expense.note || "",
    usdAmount: Number(expense.usdAmount) > 0 ? Number(expense.usdAmount) : null,
    usdRate: Number(expense.usdRate) > 0 ? Number(expense.usdRate) : null,
    recurringId: expense.recurringId || "",
    createdAt,
    updatedAt: Number(expense.updatedAt) || createdAt,
    deletedAt: expense.deletedAt ? Number(expense.deletedAt) : null,
  };
}

function normalizeRecurringExpense(expense) {
  if (!expense || !expense.payer || !expense.category || !expense.note) return null;
  const amount = Number(expense.amount);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const createdAt = Number(expense.createdAt) || Date.now();
  return {
    id: expense.id || createId(),
    payer: expense.payer,
    category: expense.category,
    paymentMethod: expense.paymentMethod || "",
    amount,
    note: expense.note,
    frequency: expense.frequency === "monthly" ? "monthly" : "weekly",
    createdAt,
    updatedAt: Number(expense.updatedAt) || createdAt,
    deletedAt: expense.deletedAt ? Number(expense.deletedAt) : null,
  };
}

function normalizeNote(note) {
  if (!note || typeof note.text !== "string" || !note.text.trim()) return null;
  const createdAt = Number(note.createdAt) || Date.now();
  return {
    id: note.id || createId(),
    text: note.text.trim(),
    dueDate: note.dueDate || "",
    done: note.done === true,
    createdAt,
    updatedAt: Number(note.updatedAt) || createdAt,
    deletedAt: note.deletedAt ? Number(note.deletedAt) : null,
  };
}

function normalizeSettlement(settlement) {
  if (!settlement || !settlement.weekKey || !Array.isArray(settlement.people)) return null;

  const fallbackTime = settlement.settledAt ? parseISODate(settlement.settledAt).getTime() : Date.now();
  return {
    ...settlement,
    id: settlement.id || createId(),
    updatedAt: Number(settlement.updatedAt) || fallbackTime,
  };
}

function sanitizeBudgets(budgets) {
  return Object.fromEntries(
    Object.entries(budgets)
      .map(([category, amount]) => [category, Number(amount)])
      .filter(([, amount]) => Number.isFinite(amount) && amount > 0),
  );
}

function stableJson(value) {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  if (value && typeof value === "object") return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(",")}}`;
  return JSON.stringify(value);
}

function pickLatest(local, remote, timestamp, field) {
  if ((local[timestamp] || 0) !== (remote[timestamp] || 0)) return (local[timestamp] || 0) > (remote[timestamp] || 0) ? local : remote;
  return stableJson(field ? local[field] : local) >= stableJson(field ? remote[field] : remote) ? local : remote;
}

function mergeRecordLists(localList, remoteList) {
  const merged = new Map();
  for (const record of remoteList) merged.set(record.id, record);
  for (const record of localList) {
    const existing = merged.get(record.id);
    if (!existing) {
      merged.set(record.id, record);
      continue;
    }
    const winner = pickLatest(record, existing, "updatedAt");
    const deletedAt = Math.max(record.deletedAt || 0, existing.deletedAt || 0) || null;
    merged.set(record.id, deletedAt === winner.deletedAt ? winner : { ...winner, deletedAt });
  }
  return [...merged.values()];
}

function saveState() {
  if (storageLoadError) throw storageLoadError;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  queueCloudSave();
}

function getSupabaseConfig() {
  const config = window.SUPABASE_CONFIG || {};
  const url = typeof config.url === "string" ? config.url.trim() : "";
  const anonKey = typeof config.anonKey === "string" ? config.anonKey.trim() : "";
  const stateId = typeof config.stateId === "string" && config.stateId.trim() ? config.stateId.trim() : DEFAULT_SUPABASE_STATE_ID;

  if (!url || !anonKey || url.includes("TU-PROYECTO") || anonKey.includes("TU-ANON-KEY")) {
    return { isConfigured: false, url, anonKey, stateId };
  }

  return { isConfigured: true, url, anonKey, stateId };
}

function getCloudStatePayload() {
  const { deviceOwner, ...sharedState } = normalizeState(state);
  return sharedState;
}

function mergeCloudState(remoteData) {
  const remote = normalizeState(remoteData || {});
  const peopleWinner = pickLatest(state, remote, "peopleUpdatedAt", "people");
  const budgetsWinner = pickLatest(state, remote, "budgetsUpdatedAt", "budgets");
  const personalBudgetsWinner =
    pickLatest(state, remote, "personalBudgetsUpdatedAt", "personalBudgets");

  return normalizeState({
    people: peopleWinner.people,
    peopleUpdatedAt: peopleWinner.peopleUpdatedAt,
    deviceOwner: peopleWinner.people[Math.max(0, state.people.indexOf(state.deviceOwner))],
    expenses: mergeRecordLists(state.expenses, remote.expenses),
    personalExpenses: mergeRecordLists(state.personalExpenses, remote.personalExpenses),
    recurringExpenses: mergeRecordLists(state.recurringExpenses, remote.recurringExpenses),
    notes: mergeRecordLists(state.notes, remote.notes),
    settlements: mergeRecordLists(state.settlements, remote.settlements),
    budgets: budgetsWinner.budgets,
    budgetsUpdatedAt: budgetsWinner.budgetsUpdatedAt,
    personalBudgets: personalBudgetsWinner.personalBudgets,
    personalBudgetsUpdatedAt: personalBudgetsWinner.personalBudgetsUpdatedAt,
  });
}

function applyCloudState(remoteData) {
  const merged = mergeCloudState(remoteData);
  // La sincronización corre cada 15 s: si no llegó nada nuevo no se redibuja, para no cerrar
  // un cierre abierto en Historial ni borrar lo que se está escribiendo.
  if (stableJson(merged) === stableJson(state)) return;
  state = merged;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  render();
}

function setSyncStatus(message, tone = "") {
  elements.syncStatus.textContent = message;
  elements.syncStatus.className = `inline-status ${tone}`.trim();
}

function setSyncButtonsEnabled(isEnabled) {
  elements.syncPullButton.disabled = !isEnabled;
  elements.syncPushButton.disabled = !isEnabled;
}

function queueCloudSave() {
  cloudDirty = true;
  if (!supabaseClient) return;

  clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(() => {
    pushStateToSupabase({ silent: true });
  }, 900);
}

function startCloudAutoPull() {
  clearInterval(cloudPullTimer);
  cloudPullTimer = setInterval(() => {
    if (document.visibilityState === "visible") {
      pullStateFromSupabase({ silent: true });
    }
  }, CLOUD_PULL_INTERVAL_MS);
}

async function initSupabaseSync() {
  const config = getSupabaseConfig();
  if (!config.isConfigured) {
    setSyncButtonsEnabled(false);
    setSyncStatus("Supabase todavía no está configurado en la app.", "");
    return;
  }

  if (!window.supabase?.createClient) {
    setSyncButtonsEnabled(false);
    setSyncStatus("No pude cargar Supabase. Revisá la conexión a internet.", "error");
    return;
  }

  supabaseClient = window.supabase.createClient(config.url, config.anonKey);
  setSyncButtonsEnabled(true);
  setSyncStatus("Conectando con Supabase...", "");

  await pullStateFromSupabase({ createIfMissing: true });
  startCloudAutoPull();
}

async function pullStateFromSupabase({ createIfMissing = false, silent = false } = {}) {
  // Todas las entradas usan la misma cola; también reenvía cambios locales tras reiniciar.
  return pushStateToSupabase({ silent });
}

function loadPrivateFinance() {
  try {
    const value = JSON.parse(localStorage.getItem(PRIVATE_FINANCE_KEY) || "{}");
    return value && typeof value === "object" ? value : {};
  } catch (_) {
    return {};
  }
}

function savePrivateFinance() {
  localStorage.setItem(PRIVATE_FINANCE_KEY, JSON.stringify(privateFinance));
}

function stableHash(value, seed = 2166136261) {
  let hash = seed >>> 0;
  for (const character of value) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function prepareLegacyStateData(data) {
  validateStateData(data, { allowLegacyIds: true });
  const prepared = structuredClone(data);
  for (const key of ["expenses", "personalExpenses", "recurringExpenses", "settlements", "notes"]) {
    const occurrences = new Map();
    prepared[key] = (prepared[key] || []).map((record) => {
      if (record.id) return record;
      const fingerprint = stableJson(record);
      const occurrence = occurrences.get(fingerprint) || 0;
      occurrences.set(fingerprint, occurrence + 1);
      const fallbackTime = isValidDateKey(record.date)
        ? parseISODate(record.date).getTime()
        : isValidDateKey(record.settledAt)
          ? parseISODate(record.settledAt).getTime()
          : occurrence + 1;
      return {
        ...record,
        id: `legacy:${key}:${stableHash(fingerprint)}${stableHash(fingerprint, 3339675911)}:${occurrence}`,
        ...(key === "settlements" ? {} : { createdAt: Number(record.createdAt) || fallbackTime }),
        updatedAt: Number(record.updatedAt) || Number(record.createdAt) || fallbackTime,
      };
    });
  }
  return validateStateData(prepared);
}

async function cloudRequest(request) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    return await request(controller.signal);
  } finally {
    clearTimeout(timeout);
  }
}

async function pushStateToSupabase({ silent = false } = {}) {
  const config = getSupabaseConfig();
  if (storageLoadError || !supabaseClient || !config.isConfigured) return;
  if (cloudBusy) { cloudDirty = true; return; }
  cloudBusy = true;
  clearTimeout(cloudSaveTimer);
  let failed = false;
  try {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      cloudDirty = false;
      const { data: existing, error: readError } = await cloudRequest((signal) => supabaseClient.from("app_state")
        .select("data, updated_at").eq("id", config.stateId).abortSignal(signal).maybeSingle());
      if (readError) throw readError;
      if (existing) {
        applyCloudState(prepareLegacyStateData(existing.data));
      }
      const payload = getCloudStatePayload();
      if (existing && stableJson(payload) === stableJson(existing.data)) break;
      // Compare-and-swap: solo reemplaza la versión que acabamos de leer.
      const updatedAt = new Date(Math.max(Date.now(), (existing ? Date.parse(existing.updated_at) + 1 : 0))).toISOString();
      const row = { id: config.stateId, data: payload, updated_at: updatedAt };
      const query = existing
        ? supabaseClient.from("app_state").update(row).eq("id", config.stateId).eq("updated_at", existing.updated_at)
        : supabaseClient.from("app_state").insert(row);
      const { data, error } = await cloudRequest((signal) => query.abortSignal(signal).select("updated_at"));
      if (error && error.code !== "23505") throw error;
      if (error || !data?.length) {
        cloudDirty = true;
        continue; // Otro dispositivo ganó: releer y combinar antes de intentar otra vez.
      }
      if (!cloudDirty) break; // Un alta durante el await exige otra vuelta.
    }
    cloudRetryAttempt = 0;
    setSyncStatus(cloudDirty ? "Cambios pendientes de sincronizar." : "Sincronizado con Supabase.", cloudDirty ? "" : "success");
  } catch (error) {
    console.error(error);
    failed = true;
    cloudDirty = true;
    setSyncStatus("Datos conservados en este dispositivo. Reintentando sincronización...", "error");
  } finally {
    cloudBusy = false;
    if (cloudDirty) {
      const delay = failed ? Math.min(60000, 1000 * 2 ** Math.min(cloudRetryAttempt++, 6)) : 900;
      cloudSaveTimer = setTimeout(() => pushStateToSupabase({ silent: true }), delay);
    }
  }
}

function toISODate(date) {
  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);
  const year = normalized.getFullYear();
  const month = String(normalized.getMonth() + 1).padStart(2, "0");
  const day = String(normalized.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseISODate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getWeekStart(date = new Date()) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const day = start.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  start.setDate(start.getDate() + mondayOffset);
  return start;
}

function getWeekEnd(weekStart) {
  const end = new Date(weekStart);
  end.setDate(end.getDate() + 6);
  return end;
}

function getMonthStart(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function getMonthEnd(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

// El período es un rango libre de fechas: los "Desde/Hasta" del encabezado son la única
// fuente de verdad. Antes era una semana fija de lunes a domingo, pero las semanas no
// siempre se cierran el domingo (pedido del usuario del 2026-08-25).
function getSelectedPeriodRange() {
  const startValue = elements.periodStart.value || toISODate(getWeekStart());
  const endValue = elements.periodEnd.value || startValue;
  let start = parseISODate(startValue);
  let end = parseISODate(endValue);
  // Si se invierten, se toma el rango igual en vez de mostrar la lista vacía sin explicación.
  if (end < start) [start, end] = [end, start];
  return { start, end };
}

function setSelectedPeriod(start, end) {
  elements.periodStart.value = toISODate(start);
  elements.periodEnd.value = toISODate(end);
}

// Al guardar un gasto conviene que quede a la vista. Antes se saltaba siempre a su semana;
// ahora solo se mueve el período si el gasto cae afuera, para no pisar un rango elegido a mano.
function ensurePeriodIncludes(dateISO) {
  if (isExpenseInSelectedPeriod({ date: dateISO })) return;
  const weekStart = getWeekStart(parseISODate(dateISO));
  setSelectedPeriod(weekStart, getWeekEnd(weekStart));
}

function isWholeWeekPeriod({ start, end }) {
  return toISODate(getWeekStart(start)) === toISODate(start) && toISODate(getWeekEnd(start)) === toISODate(end);
}

function isWholeMonthPeriod({ start, end }) {
  return toISODate(getMonthStart(start)) === toISODate(start) && toISODate(getMonthEnd(start)) === toISODate(end);
}

// Mueve el período una unidad hacia atrás o adelante. Si es una semana o un mes exacto salta
// a la semana/mes vecino; si es un rango libre lo corre por su propia cantidad de días.
function shiftSelectedPeriod(direction) {
  const range = getSelectedPeriodRange();

  if (isWholeMonthPeriod(range)) {
    const target = new Date(range.start.getFullYear(), range.start.getMonth() + direction, 1);
    setSelectedPeriod(getMonthStart(target), getMonthEnd(target));
    return;
  }

  const days = Math.round((range.end - range.start) / 86400000) + 1;
  const start = new Date(range.start);
  start.setDate(start.getDate() + direction * days);
  const end = new Date(start);
  end.setDate(end.getDate() + days - 1);
  setSelectedPeriod(start, end);
}

// Clave de los cierres saldados. Para una semana lunes-domingo devuelve solo la fecha de
// inicio, que es exactamente lo que se venía guardando: así los cierres viejos del historial
// siguen coincidiendo sin migrar nada. Para cualquier otro rango se usa "inicio_fin".
function getSelectedPeriodKey() {
  const range = getSelectedPeriodRange();
  const startKey = toISODate(range.start);
  return isWholeWeekPeriod(range) ? startKey : `${startKey}_${toISODate(range.end)}`;
}

// Fecha de inicio del período en ISO. Es lo que se usa para prellenar los campos de fecha
// de los formularios; ojo de no confundirla con getSelectedPeriodKey(), que para un rango
// libre devuelve una clave compuesta y no es una fecha válida.
function getSelectedPeriodStartKey() {
  return toISODate(getSelectedPeriodRange().start);
}

function getSelectedPeriodLabel() {
  const { start, end } = getSelectedPeriodRange();
  return `${dateFormatter.format(start)} al ${dateFormatter.format(end)}`;
}

function isExpenseInSelectedPeriod(expense) {
  const { start, end } = getSelectedPeriodRange();
  const expenseDate = parseISODate(expense.date);
  return expenseDate >= start && expenseDate <= end;
}

function getPeriodExpenses() {
  return state.expenses
    .filter((expense) => !expense.deletedAt && isExpenseInSelectedPeriod(expense))
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
}

// Los gastos personales son de cada uno: cada celular muestra solo los del dueño del
// dispositivo ("Este dispositivo es de", en Configuración). Los datos igual se sincronizan
// completos entre dispositivos — es un filtro de vista, no un borrado (así el backup y el
// merge siguen viendo todo, y si Tami mira su celular ve los suyos).
function isOwnPersonalExpense(expense) {
  const ownerKey = normalizeText(expense.owner || "");
  if (ownerKey === normalizeText(getDeviceOwner())) return true;
  // Huérfano: el dueño no coincide con ninguna persona conocida (ej. un typo al cargar).
  // Se muestra en todos los dispositivos para que no quede invisible en los dos.
  return !state.people.some((person) => normalizeText(person) === ownerKey);
}

function getOwnPersonalExpenses() {
  return state.personalExpenses.filter((expense) => !expense.deletedAt && isOwnPersonalExpense(expense));
}

function getPeriodPersonalExpenses() {
  return getOwnPersonalExpenses()
    .filter((expense) => isExpenseInSelectedPeriod(expense))
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
}

function matchesExpenseSearch(expense, query) {
  const tokens = (value) => normalizeText(value).match(/[a-z0-9]+/g) || [];
  const ignored = new Set(["de", "del", "la", "el", "los", "las", "y", "en", "servicio"]);
  const gasNames = new Set(["gas", "metrogas", "naturgy", "camuzzi", "gasnor", "gasnea", "ecogas", "litoral"]);
  const words = tokens(`${expense.note || ""} ${expense.category} ${expense.payer} ${expense.paymentMethod || ""}`);
  const requested = tokens(query).filter(word => !ignored.has(word));
  const gasQuery = requested.some(word => gasNames.has(word));
  return requested.every(word => {
    if (gasQuery && word === "natural") return true;
    if (gasNames.has(word)) return words.some(candidate => gasNames.has(candidate));
    return words.some(candidate => candidate.startsWith(word));
  });
}

function getFilteredExpenses(expenses) {

  return expenses.filter((expense) => {
    const paymentMethod = expense.paymentMethod || "Sin especificar";

    return (
      (!filters.search || matchesExpenseSearch(expense, filters.search)) &&
      (!filters.payer || expense.payer === filters.payer) &&
      (!filters.category || expense.category === filters.category) &&
      (!filters.paymentMethod || paymentMethod === filters.paymentMethod)
    );
  });
}

function getMonthExpensesFrom(list) {
  const selected = getSelectedPeriodRange().start;
  const year = selected.getFullYear();
  const month = selected.getMonth();

  return list.filter((expense) => {
    if (expense.deletedAt) return false;
    const expenseDate = parseISODate(expense.date);
    return expenseDate.getFullYear() === year && expenseDate.getMonth() === month;
  });
}

function getCurrentMonthExpenses() {
  return getMonthExpensesFrom(state.expenses);
}

function formatMoney(amount) {
  return moneyFormatter.format(amount || 0);
}

function getDeviceOwner() {
  return state.people.includes(state.deviceOwner) ? state.deviceOwner : state.people[0];
}

function formatUsd(amount) {
  return `USD ${Number(amount || 0).toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// --- Gastos en dólares (conversión a pesos con dólar MEP) ---------------------
// El gasto siempre se guarda en pesos (`amount`), que es la moneda de toda la app;
// `usdAmount`/`usdRate` quedan como referencia de origen. La cotización se trae de
// dolarapi.com (venta MEP), se cachea en localStorage (no en el estado sincronizado,
// es una conveniencia por dispositivo) y siempre queda editable a mano.

const MEP_RATE_STORAGE_KEY = "usd-mep-rate-v1";
const MEP_RATE_MAX_AGE_MS = 30 * 60 * 1000;

function getUsdFormElements(isPersonal) {
  return isPersonal
    ? { rate: elements.personalUsdRate, status: elements.personalUsdStatus, preview: elements.personalUsdPreview, helper: elements.personalUsdHelper, amount: elements.personalExpenseAmount }
    : { rate: elements.commonUsdRate, status: elements.commonUsdStatus, preview: elements.commonUsdPreview, helper: elements.commonUsdHelper, amount: elements.expenseAmount };
}

function loadCachedMepRate() {
  try {
    const cached = JSON.parse(localStorage.getItem(MEP_RATE_STORAGE_KEY));
    if (cached && Number(cached.rate) > 0) return { rate: Number(cached.rate), fetchedAt: Number(cached.fetchedAt) || 0 };
  } catch {
    // caché ilegible: se ignora y se vuelve a buscar
  }
  return null;
}

function setUsdStatus(message) {
  elements.commonUsdStatus.textContent = message;
  elements.personalUsdStatus.textContent = message;
}

// Escribe la cotización en los inputs que el usuario no haya pisado a mano.
function fillUsdRateInputs(rate, { force = false } = {}) {
  for (const input of [elements.commonUsdRate, elements.personalUsdRate]) {
    if (force || !input.value.trim()) input.value = String(rate).replace(".", ",");
  }
}

async function fetchMepRate() {
  if (isFetchingMepRate) return;
  isFetchingMepRate = true;
  setUsdStatus("Buscando el dólar MEP...");
  try {
    const response = await fetch("https://dolarapi.com/v1/dolares/bolsa");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const rate = Number(data?.venta);
    if (!Number.isFinite(rate) || rate <= 0) throw new Error("cotización inválida");
    localStorage.setItem(MEP_RATE_STORAGE_KEY, JSON.stringify({ rate, fetchedAt: Date.now() }));
    fillUsdRateInputs(rate);
    setUsdStatus(`MEP hoy: ${formatMoney(rate)} · podés corregirlo a mano`);
  } catch {
    const cached = loadCachedMepRate();
    setUsdStatus(
      cached
        ? `Sin conexión a la cotización. Última conocida: ${formatMoney(cached.rate)} (${dateFormatter.format(new Date(cached.fetchedAt))})`
        : "No pude traer el dólar MEP. Cargá la cotización a mano.",
    );
  } finally {
    isFetchingMepRate = false;
    updateUsdPreviews();
  }
}

function setEntryCurrency(currency) {
  entryCurrency = currency === "USD" ? "USD" : "ARS";
  const isUsd = entryCurrency === "USD";
  elements.currencyToggleButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.currency === entryCurrency);
  });
  elements.currencySymbols.forEach((symbol) => {
    symbol.textContent = isUsd ? "US$" : "$";
  });
  elements.commonUsdHelper.classList.toggle("is-hidden", !isUsd);
  elements.personalUsdHelper.classList.toggle("is-hidden", !isUsd);

  if (isUsd) {
    const cached = loadCachedMepRate();
    if (cached) {
      fillUsdRateInputs(cached.rate);
      setUsdStatus(`MEP: ${formatMoney(cached.rate)} (${dateFormatter.format(new Date(cached.fetchedAt))}) · podés corregirlo a mano`);
    }
    if (!cached || Date.now() - cached.fetchedAt > MEP_RATE_MAX_AGE_MS) fetchMepRate();
  }
  updateUsdPreviews();
  updateInstallmentPreview();
}

function getEntryUsdRate(isPersonal) {
  const rate = parseAmountInput(getUsdFormElements(isPersonal).rate.value);
  return Number.isFinite(rate) && rate > 0 ? rate : null;
}

// Monto final en pesos del formulario, más los datos USD de origen si corresponde.
// Devuelve null si falta la cotización (el caller avisa y corta).
function resolveEntryAmount(amount, isPersonal) {
  if (entryCurrency !== "USD") return { amount, usdAmount: null, usdRate: null };
  const rate = getEntryUsdRate(isPersonal);
  if (!rate) return null;
  return { amount: amount * rate, usdAmount: amount, usdRate: rate };
}

function updateUsdPreviews() {
  for (const isPersonal of [false, true]) {
    const { rate, preview, amount } = getUsdFormElements(isPersonal);
    const usdAmount = parseAmountInput(amount.value);
    const usdRate = parseAmountInput(rate.value);
    const isValid =
      entryCurrency === "USD" && Number.isFinite(usdAmount) && usdAmount > 0 && Number.isFinite(usdRate) && usdRate > 0;
    preview.classList.toggle("is-hidden", !isValid);
    if (isValid) {
      preview.innerHTML = `<strong>${formatUsd(usdAmount)} × ${formatMoney(usdRate)} = ${formatMoney(usdAmount * usdRate)}</strong> — se guarda en pesos`;
    }
  }
}

function parseAmountInput(value) {
  const cleanValue = String(value || "").trim();
  if (!cleanValue) return NaN;

  const normalizedValue = cleanValue
    .replace(/[^\d,.-]/g, "")
    .replace(/\.(?=\d{3}(?:\D|$))/g, "")
    .replace(/,(?=\d{3}(?:\D|$))/g, "")
    .replace(",", ".");

  return Number(normalizedValue);
}

function renderPeople() {
  const [personA, personB] = state.people;
  const deviceOwner = getDeviceOwner();
  const payer = elements.expensePayer.value;
  const recurringPayer = elements.recurringPayer.value;
  elements.commonPayerLabel.textContent = deviceOwner;
  elements.personalOwnerLabel.textContent = deviceOwner;
  elements.personANameSummary.textContent = `${personA} pagó`;
  elements.personBNameSummary.textContent = `${personB} pagó`;

  const peopleOptions = state.people
    .map((person) => `<option value="${escapeHtml(person)}">${escapeHtml(person)}</option>`)
    .join("");
  elements.expensePayer.innerHTML = peopleOptions;

  elements.recurringPayer.innerHTML = elements.expensePayer.innerHTML;
  elements.expensePayer.value = state.people.includes(payer) ? payer : deviceOwner;
  elements.recurringPayer.value = state.people.includes(recurringPayer) ? recurringPayer : deviceOwner;
  if (!elements.personalExpenseOwner.value) {
    elements.personalExpenseOwner.value = deviceOwner;
  }
  elements.filterPayer.innerHTML = [
    `<option value="">Todas</option>`,
    ...state.people.map((person) => `<option value="${escapeHtml(person)}">${escapeHtml(person)}</option>`),
  ].join("");
  elements.filterPayer.value = filters.payer;
}

function populateSettingsForm() {
  const [personA, personB] = state.people;
  const deviceOwner = getDeviceOwner();
  const peopleOptions = state.people
    .map((person) => `<option value="${escapeHtml(person)}">${escapeHtml(person)}</option>`)
    .join("");

  elements.personAInput.value = personA;
  elements.personBInput.value = personB;
  elements.deviceOwnerSelect.innerHTML = peopleOptions;
  elements.deviceOwnerSelect.value = deviceOwner;
}

function getSettlementRange(record) {
  if (typeof record.weekKey !== "string") return null;
  const parts = record.weekKey.split("_");
  if (parts.length > 2 || !parts.every(isValidDateKey)) return null;
  const start = parseISODate(parts[0]);
  const end = parts.length === 2 ? parseISODate(parts[1]) : getWeekEnd(start);
  return start <= end ? { start, end } : null;
}

function getActiveSettlements() {
  const superseded = new Set(state.settlements.map((record) => record.supersedes).filter(Boolean));
  return state.settlements.filter((record) => !record.deletedAt && !superseded.has(record.id));
}

function getOverlappingSettlements(range, exceptId = "") {
  if (!range) return [];
  return getActiveSettlements().filter((record) => {
    const other = getSettlementRange(record);
    return record.id !== exceptId && other && other.start <= range.end && range.start <= other.end;
  });
}

// Período que falta cerrar: desde el día siguiente al último cierre activo hasta hoy.
// Sin cierres previos, o con el último cierre llegando hasta hoy, no hay nada pendiente.
function getPendingSettlementRange() {
  const ends = getActiveSettlements().map((record) => getSettlementRange(record)?.end).filter(Boolean);
  if (!ends.length) return null;
  const start = new Date(Math.max(...ends.map((date) => date.getTime())));
  start.setDate(start.getDate() + 1);
  const end = parseISODate(toISODate(new Date()));
  return start <= end ? { start, end } : null;
}

function handleUsePendingPeriod() {
  const pending = getPendingSettlementRange();
  if (!pending) return;
  setSelectedPeriod(pending.start, pending.end);
  render();
}

function getWeekSettlement(weekKey = getSelectedPeriodKey()) {
  return getActiveSettlements().find((settlement) => settlement.weekKey === weekKey) || null;
}

function signedSettlement(record) {
  return record.debtor === record.people[0] ? record.amount : -record.amount;
}

function getSettlementAdjustment(current, previous) {
  const signed = signedSettlement({ ...current, people: state.people }) - (previous ? signedSettlement(previous) : 0);
  return { amount: Math.abs(signed), debtor: state.people[signed >= 0 ? 0 : 1], creditor: state.people[signed >= 0 ? 1 : 0] };
}

// Estado de cierre de la semana seleccionada. `isStale` marca el caso de haber saldado
// y después agregado/borrado/editado gastos: el registro guardado ya no refleja la semana.
function getSettlementStatus(expenses) {
  const record = getWeekSettlement();
  const current = calculateSettlement(expenses);
  if (!record) return { record: null, current, isSettled: false, isStale: false };

  const isStale =
    Math.abs((record.total || 0) - current.total) >= 0.01 ||
    Math.abs((record.amount || 0) - current.amount) >= 0.01 ||
    (record.debtor || "") !== (current.debtor || "");

  return { record, current, isSettled: true, isStale };
}

function renderSummary(expenses, isPersonal) {
  elements.personATotalCard.classList.toggle("is-hidden", isPersonal);
  elements.personBTotalCard.classList.toggle("is-hidden", isPersonal);
  elements.settlementCard.classList.toggle("is-hidden", isPersonal);

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  elements.totalAmount.textContent = formatMoney(total);

  if (isPersonal) return;

  const settlement = calculateSettlement(expenses);
  const [personA, personB] = state.people;
  elements.personATotal.textContent = formatMoney(settlement.totals[personA] || 0);
  elements.personBTotal.textContent = formatMoney(settlement.totals[personB] || 0);

  renderSettlementBlock(expenses, settlement);
}

function describeSettlementMovement(settlement) {
  if (settlement.total === 0) return "Sin gastos en el período";
  if (settlement.amount < 0.01) return "Ya están parejos";
  return `${settlement.debtor} le pasa ${formatMoney(settlement.amount)} a ${settlement.creditor}`;
}

function renderSettlementBlock(expenses, settlement) {
  const status = getSettlementStatus(expenses);
  const { record, isSettled, isStale } = status;

  const pending = getPendingSettlementRange();
  const selected = getSelectedPeriodRange();
  const isPendingSelected = pending && toISODate(pending.start) === toISODate(selected.start) && toISODate(pending.end) === toISODate(selected.end);
  elements.usePendingPeriodButton.classList.toggle("is-hidden", !pending || isPendingSelected);
  if (pending && !isPendingSelected) {
    elements.usePendingPeriodButton.textContent = `Pendiente de cerrar: ${dateFormatter.format(pending.start)} al ${dateFormatter.format(pending.end)} · Usar estas fechas`;
  }

  elements.settlementCard.classList.toggle("is-settled", isSettled && !isStale);
  elements.settlementCard.classList.toggle("is-stale", isSettled && isStale);
  elements.unsettleWeekButton.classList.toggle("is-hidden", !isSettled);
  elements.settlementMeta.classList.toggle("is-hidden", !isSettled);

  if (getOverlappingSettlements(getSelectedPeriodRange(), record?.id).length) {
    elements.settlementCard.classList.remove("is-settled");
    elements.settlementCard.classList.add("is-stale");
    elements.settlementBlockLabel.textContent = "Detalle del cierre · revisar cierres";
    elements.settlementText.textContent = describeSettlementMovement(settlement);
    elements.settlementMeta.classList.remove("is-hidden");
    elements.settlementMeta.textContent = "Hay cierres superpuestos. El importe de arriba es el reparto actual; revisá lo ya transferido antes de saldar.";
    elements.settleWeekButton.textContent = "Revisar superposición";
    return;
  }

  if (!isSettled) {
    elements.settlementBlockLabel.textContent = "Detalle del cierre · para emparejar";
    elements.settlementText.textContent = describeSettlementMovement(settlement);
    elements.settleWeekButton.textContent = "Marcar período saldado";
    return;
  }

  const settledOn = dateFormatter.format(parseISODate(record.settledAt));
  const closedMovement = record.amount
    ? `${record.debtor} le pasó ${formatMoney(record.amount)} a ${record.creditor}`
    : "No hizo falta compensación";

  if (isStale) {
    elements.settlementBlockLabel.textContent = "Detalle del cierre · ajuste pendiente";
    elements.settlementText.textContent = describeSettlementMovement(getSettlementAdjustment(settlement, record));
    elements.settlementMeta.textContent = `El ajuste descuenta la transferencia guardada. Cerraste este período el ${settledOn} por ${formatMoney(record.total)}, pero desde entonces cambió a ${formatMoney(settlement.total)}.`;
    elements.settleWeekButton.textContent = "Actualizar cierre";
    return;
  }

  elements.settlementBlockLabel.textContent = "Detalle del cierre · período saldado ✓";
  elements.settlementText.textContent = closedMovement;
  elements.settlementMeta.textContent = `Cerrada el ${settledOn} · total ${formatMoney(record.total)}`;
  elements.settleWeekButton.textContent = "Ver en Historial";
}

function renderSettlementDetail(expenses, isPersonal) {
  elements.settlementDetailCard.classList.toggle("is-hidden", isPersonal);
  if (isPersonal) return;

  const settlement = calculateSettlement(expenses);
  const [personA, personB] = state.people;
  const half = settlement.total / 2;
  const personATotal = settlement.totals[personA] || 0;
  const personBTotal = settlement.totals[personB] || 0;
  const { record, isSettled, isStale } = getSettlementStatus(expenses);

  // El desglose se sigue viendo después de saldar (pedido del usuario), pero con un sello
  // que aclara que ya no es una cuenta pendiente.
  elements.settlementDetailBadge.classList.toggle("is-hidden", !isSettled);
  elements.settlementDetailBadge.classList.toggle("is-stale", isStale);
  elements.settlementDetailBadge.textContent = isStale ? "Cierre desactualizado" : "Saldada";

  elements.settlementDetailIntro.textContent = !settlement.total
    ? "Todavía no hay gastos para calcular el cierre semanal."
    : isSettled && !isStale
      ? "Esta semana ya está saldada. El desglose queda como referencia."
      : "Así queda la cuenta si dividen el total en partes iguales.";

  const pending = isStale ? getSettlementAdjustment(settlement, record) : settlement;
  const movement = pending.amount
    ? `${escapeHtml(pending.debtor)} le pasa ${formatMoney(pending.amount)} a ${escapeHtml(pending.creditor)}${isStale ? " (solo la diferencia del cierre anterior)" : ""}`
    : settlement.total
      ? "No hace falta transferencia"
      : "Sin movimiento";

  elements.settlementBreakdown.innerHTML = `
    <div class="breakdown-item">
      <span>Total</span>
      <strong>${formatMoney(settlement.total)}</strong>
    </div>
    <div class="breakdown-item">
      <span>Mitad para cada uno</span>
      <strong>${formatMoney(half)}</strong>
    </div>
    <div class="breakdown-item">
      <span>${escapeHtml(personA)} pagó</span>
      <strong>${formatMoney(personATotal)}</strong>
    </div>
    <div class="breakdown-item">
      <span>${escapeHtml(personB)} pagó</span>
      <strong>${formatMoney(personBTotal)}</strong>
    </div>
    <div class="breakdown-item wide">
      <span>${isStale ? "Ajuste pendiente" : "Resultado"}</span>
      <strong>${movement}</strong>
    </div>
  `;
}

function renderMonthlySummary(isPersonal) {
  const monthExpenses = getMonthExpensesFrom(isPersonal ? getOwnPersonalExpenses() : state.expenses);
  const selected = getSelectedPeriodRange().start;
  const monthLabel = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric" }).format(selected);
  const monthlyTotal = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const categoryTotals = Object.entries(getCategoryTotals(monthExpenses)).sort((a, b) => b[1] - a[1]);
  const topCategory = categoryTotals[0];

  elements.monthRangeLabel.textContent = monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1);
  elements.monthlyTitle.textContent = isPersonal ? "En qué se va tu dinero" : "Qué consume el hogar";
  elements.monthlySummary.innerHTML = `
    <div class="metric-row">
      <span>Total mensual</span>
      <strong>${formatMoney(monthlyTotal)}</strong>
    </div>
    <div class="metric-row">
      <span>Categoría principal</span>
      <strong>${topCategory ? `${escapeHtml(topCategory[0])} · ${formatMoney(topCategory[1])}` : "Sin datos"}</strong>
    </div>
  `;

  elements.commonCategoryImpact.classList.toggle("is-hidden", isPersonal);
  elements.commonCategoryImpact.innerHTML = !isPersonal && categoryTotals.length
    ? `<div class="compact-category-layout">
         <div class="compact-category-bars">
           ${categoryTotals.map(([category, amount]) => {
             const percentage = monthlyTotal ? (amount / monthlyTotal) * 100 : 0;
             return `<div class="compact-bar-line"><div><strong>${escapeHtml(category)}</strong><span>${percentage.toLocaleString("es-AR", { maximumFractionDigits: 1 })}%</span></div><i><b style="width:${Math.max(percentage, 1)}%"></b></i></div>`;
           }).join("")}
         </div>
         <div class="compact-category-table" role="table" aria-label="Desglose común por categoría">
           <div class="compact-category-row compact-category-head" role="row"><strong>Categoría</strong><span>Total</span><span>% del hogar</span><span>Parte por persona</span></div>
           ${categoryTotals.map(([category, amount]) => {
             const percentage = monthlyTotal ? (amount / monthlyTotal) * 100 : 0;
             return `<div class="compact-category-row" role="row"><strong>${escapeHtml(category)}</strong><span>${formatMoney(amount)}</span><span>${percentage.toLocaleString("es-AR", { maximumFractionDigits: 1 })}%</span><span>${formatMoney(amount / state.people.length)}</span></div>`;
           }).join("")}
         </div>
       </div>`
    : "";
}

function getSelectedMonthInfo() {
  const selected = getSelectedPeriodRange().start;
  const index = monthIndex(selected.getFullYear(), selected.getMonth());
  return { index, key: monthKeyFromIndex(index) };
}

function getPersonalCashFlowForMonth(owner, monthIdx) {
  return state.personalExpenses
    .filter((expense) => !expense.deletedAt && normalizeText(expense.owner) === normalizeText(owner))
    .reduce((total, expense) => {
      if (expense.installments > 1) {
        const firstMonth = monthIndexFromKey(expense.firstInstallmentMonth) ?? monthIndexFromKey(expense.date.slice(0, 7));
        return total + (monthIdx >= firstMonth && monthIdx < firstMonth + expense.installments ? expense.amount / expense.installments : 0);
      }
      return total + (monthIndexFromKey(expense.date.slice(0, 7)) === monthIdx ? expense.amount : 0);
    }, 0);
}

function renderPrivateIncomeAnalysis(isPersonal) {
  elements.privateIncomeCard.classList.toggle("is-hidden", !isPersonal);
  if (!isPersonal) return;

  const owner = getDeviceOwner();
  const { index: monthIdx, key: monthKey } = getSelectedMonthInfo();
  const income = Number(privateFinance[owner]?.[monthKey]) || 0;
  const commonExpenses = getMonthExpensesFrom(state.expenses);
  const commonTotal = commonExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const commonShare = commonTotal / state.people.length;
  const personalCash = getPersonalCashFlowForMonth(owner, monthIdx);
  const committed = commonShare + personalCash;
  const remaining = income - committed;
  const ratio = (amount) => income ? `${((amount / income) * 100).toLocaleString("es-AR", { maximumFractionDigits: 1 })}%` : "Sin ingreso";

  elements.privateIncomeOwner.textContent = owner;
  elements.privateIncomeInput.value = income || "";
  elements.privateIncomeMetrics.innerHTML = `
    <div><span>Parte de gastos comunes</span><strong>${formatMoney(commonShare)}</strong><small>${income ? `${ratio(commonShare)} del ingreso` : "Cargá tu ingreso neto"}</small></div>
    <div><span>Gastos personales del mes</span><strong>${formatMoney(personalCash)}</strong><small>Incluye cuotas activas · ${ratio(personalCash)}</small></div>
    <div class="${income && remaining < 0 ? "is-negative" : ""}"><span>Resto estimado</span><strong>${income ? formatMoney(remaining) : "Sin calcular"}</strong><small>${income ? `${ratio(remaining)} del ingreso` : "Cargá tu ingreso neto"}</small></div>
  `;

  const categoryTotals = Object.entries(getCategoryTotals(commonExpenses)).sort((a, b) => b[1] - a[1]);
  elements.privateCategoryImpact.innerHTML = categoryTotals.length
    ? categoryTotals.map(([category, total]) => {
        const share = total / state.people.length;
        return `<div class="private-impact-row"><strong>${escapeHtml(category)}</strong><span>${formatMoney(share)}</span><span>${ratio(share)}</span></div>`;
      }).join("")
    : `<p class="empty-state">No hay gastos comunes para analizar en este mes.</p>`;
}

function calculateSettlement(expenses) {
  const [personA, personB] = state.people;
  const totals = Object.fromEntries(state.people.map((person) => [person, 0]));

  for (const expense of expenses) {
    totals[expense.payer] = (totals[expense.payer] || 0) + expense.amount;
  }

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const half = total / 2;
  const difference = Math.abs((totals[personA] || 0) - half);

  if (total === 0 || difference < 0.01) {
    return { total, totals, amount: 0, debtor: "", creditor: "" };
  }

  const debtor = (totals[personA] || 0) < half ? personA : personB;
  const creditor = debtor === personA ? personB : personA;
  return { total, totals, amount: difference, debtor, creditor };
}

function renderCategories(expenses, isPersonal) {
  const categories = getCategoryTotals(expenses);

  elements.categoryPanelNote.textContent = isPersonal
    ? "Resumen de tus gastos personales del período."
    : "Resumen de los gastos comunes del período.";

  const rows = Object.entries(categories)
    .sort((a, b) => b[1] - a[1])
    .map(
      ([category, amount]) => `
        <div class="category-row">
          <span>${escapeHtml(category)}</span>
          <strong>${formatMoney(amount)}</strong>
        </div>
      `,
    );

  elements.categoryList.innerHTML = rows.length
    ? rows.join("")
    : `<p class="empty-state">Sin categorías todavía.</p>`;
}

function getActiveBudgets(isPersonal = currentEntryMode === "personal") {
  return isPersonal ? state.personalBudgets : state.budgets;
}

function getPeriodDayCount() {
  const { start, end } = getSelectedPeriodRange();
  const utc = (date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((utc(end) - utc(start)) / 86400000) + 1;
}

function renderBudgets(expenses, isPersonal) {
  const weeklyTotals = getCategoryTotals(expenses, { groupFood: false });
  const activeBudgets = getActiveBudgets(isPersonal);
  const budgetEntries = categories.filter((category) => activeBudgets[category]);

  elements.budgetPanelNote.textContent = isPersonal
    ? "Límites semanales personales, prorrateados por los días del período."
    : "Límites semanales comunes, prorrateados por los días del período.";

  if (!budgetEntries.length) {
    elements.budgetList.innerHTML = `<p class="empty-state">${
      isPersonal ? "Sin presupuestos personales cargados." : "Sin presupuestos comunes cargados."
    }</p>`;
    return;
  }

  elements.budgetList.innerHTML = budgetEntries
    .map((category) => {
      const budget = activeBudgets[category] * getPeriodDayCount() / 7;
      const spent = weeklyTotals[category] || 0;
      const percent = Math.min(100, Math.round((spent / budget) * 100));
      const isOver = spent > budget;

      return `
        <div class="budget-row ${isOver ? "is-over" : ""}">
          <div>
            <strong>${escapeHtml(category)}</strong>
            <span>${formatMoney(spent)} de ${formatMoney(budget)}</span>
          </div>
          <div class="budget-progress" aria-label="${percent}% usado">
            <span style="width:${percent}%"></span>
          </div>
          <button class="delete-row" type="button" data-budget-category="${escapeHtml(category)}">Borrar</button>
        </div>
      `;
    })
    .join("");
}

function renderRecurringExpenses() {
  const activeRecurring = state.recurringExpenses.filter((expense) => !expense.deletedAt);

  if (!activeRecurring.length) {
    elements.recurringList.innerHTML = `<p class="empty-state">Sin gastos recurrentes guardados.</p>`;
    return;
  }

  elements.recurringList.innerHTML = activeRecurring
    .map(
      (expense) => `
        <div class="recurring-item">
          <div>
            <strong>${escapeHtml(expense.note)}</strong>
            <span>${escapeHtml(expense.category)} · ${escapeHtml(expense.payer)} · ${expense.frequency === "monthly" ? "Mensual" : "Semanal"}</span>
          </div>
          <strong>${formatMoney(expense.amount)}</strong>
          <button class="delete-row" type="button" data-recurring-id="${expense.id}">Borrar</button>
        </div>
      `,
    )
    .join("");
}

function getCategoryForStats(category) {
  return foodCategories.has(category) ? "Comida" : category;
}

function getCategoryTotals(expenses, { groupFood = true } = {}) {
  return expenses.reduce((acc, expense) => {
    const category = groupFood ? getCategoryForStats(expense.category) : expense.category;
    acc[category] = (acc[category] || 0) + expense.amount;
    return acc;
  }, {});
}

function getCategoryChartData(expenses) {
  return Object.entries(getCategoryTotals(expenses))
    .sort((a, b) => b[1] - a[1])
    .map(([category, amount], index) => ({
      category,
      amount,
      color: chartColors[index % chartColors.length],
    }));
}

function renderChartPeriodNote(isPersonal) {
  elements.chartWeekButton.classList.toggle("is-active", chartPeriod === "week");
  elements.chartMonthButton.classList.toggle("is-active", chartPeriod === "month");
  const scope = isPersonal ? "personales" : "comunes";
  elements.chartPeriodNote.textContent =
    chartPeriod === "month"
      ? `Visualizá cómo se reparten los gastos ${scope} del mes.`
      : `Visualizá cómo se reparten los gastos ${scope} de la semana.`;
}

function renderChart(expenses) {
  const chartData = getCategoryChartData(expenses);
  renderChartLegend(chartData);
  elements.barChartButton.classList.toggle("is-active", chartType === "bar");
  elements.pieChartButton.classList.toggle("is-active", chartType === "pie");

  const canvas = elements.categoryChart;
  const context = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.max(1, Math.floor(width * ratio));
  canvas.height = Math.max(1, Math.floor(height * ratio));
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  if (!chartData.length) {
    drawEmptyChart(context, width, height, chartPeriod === "month" ? "este mes" : "este período");
    return;
  }

  if (chartType === "pie") {
    drawPieChart(context, chartData, width, height);
  } else {
    drawBarChart(context, chartData, width, height);
  }
}

function renderChartLegend(chartData) {
  if (!chartData.length) {
    elements.chartLegend.innerHTML = `<p class="empty-state">Cargá gastos para ver el gráfico.</p>`;
    return;
  }

  const total = chartData.reduce((sum, item) => sum + item.amount, 0);
  elements.chartLegend.innerHTML = chartData
    .map((item) => {
      const percent = Math.round((item.amount / total) * 100);
      return `
        <div class="legend-row">
          <span class="legend-swatch" style="background:${item.color}"></span>
          <span>${escapeHtml(item.category)} · ${percent}%</span>
          <strong>${formatMoney(item.amount)}</strong>
        </div>
      `;
    })
    .join("");
}

function drawEmptyChart(context, width, height, periodLabel = "este período") {
  context.fillStyle = getThemeColor("--muted", "#9aa1ac");
  context.font = "700 16px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(`Sin datos para graficar ${periodLabel}`, width / 2, height / 2);
}

function drawBarChart(context, chartData, width, height) {
  const padding = { top: 24, right: 24, bottom: 58, left: 54 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const maxAmount = Math.max(...chartData.map((item) => item.amount));
  const gap = 14;
  const barWidth = Math.min(120, Math.max(20, (plotWidth - gap * (chartData.length - 1)) / chartData.length));
  const totalBarsWidth = barWidth * chartData.length + gap * (chartData.length - 1);
  const startX = padding.left + Math.max(0, (plotWidth - totalBarsWidth) / 2);

  context.strokeStyle = getThemeColor("--muted", "#9aa1ac");
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(padding.left, padding.top);
  context.lineTo(padding.left, padding.top + plotHeight);
  context.lineTo(width - padding.right, padding.top + plotHeight);
  context.stroke();

  chartData.forEach((item, index) => {
    const barHeight = (item.amount / maxAmount) * plotHeight;
    const x = startX + index * (barWidth + gap);
    const y = padding.top + plotHeight - barHeight;

    context.fillStyle = item.color;
    roundRect(context, x, y, barWidth, barHeight, 7);
    context.fill();

    context.fillStyle = getThemeColor("--muted", "#9aa1ac");
    context.font = "700 12px Inter, system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "bottom";
    context.fillText(shortenLabel(item.category, 12), x + barWidth / 2, height - 18);
  });
}

function drawPieChart(context, chartData, width, height) {
  const total = chartData.reduce((sum, item) => sum + item.amount, 0);
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.34;
  let startAngle = -Math.PI / 2;

  chartData.forEach((item) => {
    const sliceAngle = (item.amount / total) * Math.PI * 2;
    context.beginPath();
    context.moveTo(centerX, centerY);
    context.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
    context.closePath();
    context.fillStyle = item.color;
    context.fill();
    startAngle += sliceAngle;
  });

  context.beginPath();
  context.arc(centerX, centerY, radius * 0.48, 0, Math.PI * 2);
  context.fillStyle = getThemeColor("--surface-tint", "#121417");
  context.fill();

  context.fillStyle = getThemeColor("--ink", "#f2f4f6");
  context.font = "800 18px Manrope, Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(formatMoney(total), centerX, centerY);
}

function getThemeColor(variableName, fallback) {
  return getComputedStyle(document.documentElement).getPropertyValue(variableName).trim() || fallback;
}

function roundRect(context, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + safeRadius, y);
  context.lineTo(x + width - safeRadius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  context.lineTo(x + width, y + height);
  context.lineTo(x, y + height);
  context.lineTo(x, y + safeRadius);
  context.quadraticCurveTo(x, y, x + safeRadius, y);
  context.closePath();
}

function shortenLabel(label, maxLength) {
  return label.length > maxLength ? `${label.slice(0, maxLength - 1)}…` : label;
}

function renderTable(expenses) {
  elements.commonExpenseColumns.innerHTML = renderMovementGroups(expenses, (expense) => expense.payer, "data-id", "data-edit-id");
  elements.emptyState.classList.toggle("is-hidden", expenses.length > 0);
}

function groupExpensesByDay(expenses) {
  const groups = [];
  let currentGroup = null;
  for (const expense of expenses) {
    if (!currentGroup || currentGroup.date !== expense.date) {
      currentGroup = { date: expense.date, expenses: [] };
      groups.push(currentGroup);
    }
    currentGroup.expenses.push(expense);
  }
  return groups;
}

function formatDayHeading(isoDate) {
  const label = dayHeadingFormatter.format(parseISODate(isoDate));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function renderMovementGroups(expenses, getTag, idAttribute, editAttribute) {
  if (!expenses.length) return "";

  if (movementGroupBy === "date-desc" || movementGroupBy === "date-asc") {
    const direction = movementGroupBy === "date-desc" ? -1 : 1;
    const sorted = [...expenses].sort((a, b) => a.date.localeCompare(b.date) * direction || (a.amount - b.amount) * direction);
    return `<div class="person-expense-list">${sorted.map((expense) => renderMovementRow(expense, getTag(expense), idAttribute, editAttribute, { showTag: true, showDate: true })).join("")}</div>`;
  }

  if (movementGroupBy === "person") {
    // Agrupado por persona: la fecha ya no se ve en el encabezado del grupo, así que
    // cada fila la muestra, y el tag de persona ya no hace falta (está en el encabezado).
    return groupExpensesByTag(expenses, getTag)
      .map(
        (group) => `
          <div class="movement-day-group">
            <div class="movement-day-heading movement-group-heading">
              <span>${escapeHtml(group.tag)}</span>
              <strong>${formatMoney(group.total)}</strong>
            </div>
            <div class="person-expense-list">
              ${group.expenses.map((expense) => renderMovementRow(expense, getTag(expense), idAttribute, editAttribute, { showTag: false, showDate: true })).join("")}
            </div>
          </div>
        `,
      )
      .join("");
  }

  if (movementGroupBy === "week" || movementGroupBy === "month") {
    const isWeek = movementGroupBy === "week";
    const groups = groupExpensesByTag(expenses, (expense) => {
      const date = parseISODate(expense.date);
      if (!isWeek) return monthLabelFromIndex(monthIndex(date.getFullYear(), date.getMonth()), { long: true });
      const weekStart = getWeekStart(date);
      return `${dateFormatter.format(weekStart)} al ${dateFormatter.format(getWeekEnd(weekStart))}`;
    });
    // Cronológico descendente, no por monto: agrupar por tiempo pide orden de tiempo.
    groups.sort((a, b) => b.expenses[0].date.localeCompare(a.expenses[0].date));
    return groups
      .map(
        (group) => `
          <div class="movement-day-group">
            <div class="movement-day-heading movement-group-heading">
              <span>${escapeHtml(group.tag)}</span>
              <strong>${formatMoney(group.total)}</strong>
            </div>
            <div class="person-expense-list">
              ${group.expenses.map((expense) => renderMovementRow(expense, getTag(expense), idAttribute, editAttribute, { showTag: true, showDate: true })).join("")}
            </div>
          </div>
        `,
      )
      .join("");
  }

  if (movementGroupBy === "amount-desc" || movementGroupBy === "amount-asc") {
    // Ordenado por monto: no hay agrupación (ni por día ni por persona tendría sentido
    // acá), así que la fila necesita mostrar tag y fecha, que normalmente vienen del grupo.
    const direction = movementGroupBy === "amount-desc" ? -1 : 1;
    const sorted = [...expenses].sort((a, b) => (a.amount - b.amount) * direction);
    return `
      <div class="person-expense-list">
        ${sorted.map((expense) => renderMovementRow(expense, getTag(expense), idAttribute, editAttribute, { showTag: true, showDate: true })).join("")}
      </div>
    `;
  }

  return groupExpensesByDay(expenses)
    .map(
      (group) => `
        <div class="movement-day-group">
          <div class="movement-day-heading">${formatDayHeading(group.date)}</div>
          <div class="person-expense-list">
            ${group.expenses.map((expense) => renderMovementRow(expense, getTag(expense), idAttribute, editAttribute)).join("")}
          </div>
        </div>
      `,
    )
    .join("");
}

function groupExpensesByTag(expenses, getTag) {
  const groups = new Map();
  for (const expense of expenses) {
    const tag = getTag(expense) || "Sin especificar";
    if (!groups.has(tag)) groups.set(tag, { tag, expenses: [], total: 0 });
    const group = groups.get(tag);
    group.expenses.push(expense);
    group.total += expense.amount;
  }
  // Ya vienen ordenados por fecha desc desde getPeriodExpenses/getFilteredExpenses,
  // así que cada grupo conserva ese orden; solo hace falta ordenar los grupos entre sí.
  return [...groups.values()].sort((a, b) => b.total - a.total);
}

function renderMovementRow(expense, tag, idAttribute, editAttribute, { showTag = true, showDate = false } = {}) {
  const dateLabel = showDate ? ` · ${dateFormatter.format(parseISODate(expense.date))}` : "";
  // El texto es un <button> para que abra el detalle con teclado y lector de pantalla también:
  // en la fila la descripción se trunca con ellipsis, así que el detalle es la única forma de leerla entera.
  const detailAttribute = idAttribute === "data-personal-id" ? "data-detail-personal-id" : "data-detail-id";
  return `
    <div class="person-expense-row">
      <button class="person-expense-main" type="button" ${detailAttribute}="${expense.id}" aria-label="Ver detalle del gasto">
        ${showTag ? `<span class="movement-tag">${escapeHtml(tag)}</span>` : ""}
        <div class="person-expense-info">
          <strong>${escapeHtml(expense.note || expense.category)}</strong>
          <small>${escapeHtml(expense.category)} · ${escapeHtml(expense.paymentMethod || "Sin especificar")}${dateLabel}${expense.usdAmount ? ` · ${escapeHtml(formatUsd(expense.usdAmount))}` : ""}</small>
        </div>
      </button>
      <div class="person-expense-actions">
        <span class="person-expense-amount">${formatMoney(expense.amount)}</span>
        <button class="edit-row" type="button" ${editAttribute}="${expense.id}" aria-label="Editar gasto">✎</button>
        <button class="delete-row" type="button" ${idAttribute}="${expense.id}" aria-label="Borrar gasto">×</button>
      </div>
    </div>
  `;
}

function renderMovementGroupToggles() {
  elements.filterGroupBy.value = movementGroupBy;
  elements.personalFilterGroupBy.value = movementGroupBy;
}

// --- Detalle de un movimiento -----------------------------------------------
// En la lista la descripción se trunca con ellipsis para que las filas no crezcan;
// este panel es donde se lee completa junto con el resto de los datos del gasto.

function openMovementDetail(expense, type) {
  const isPersonal = type === "personal";
  openedMovement = { id: expense.id, type };

  elements.movementDetailKicker.textContent = isPersonal ? "Gasto personal" : "Gasto común";
  elements.movementDetailTitle.textContent = expense.note || expense.category;
  elements.movementDetailAmount.textContent = formatMoney(expense.amount);

  const fields = [
    ["Fecha", dateFormatter.format(parseISODate(expense.date))],
    [isPersonal ? "Persona" : "Pagó", isPersonal ? expense.owner : expense.payer],
    ["Categoría", expense.category],
    ["Forma de pago", expense.paymentMethod || "Sin especificar"],
  ];

  if (isPersonal && expense.installments > 1) {
    const firstMonth = monthIndexFromKey(expense.firstInstallmentMonth || expense.date.slice(0, 7));
    fields.push(["Tarjeta", expense.card || "Sin especificar"]);
    fields.push([
      "Cuotas",
      `${expense.installments} de ${formatMoney(expense.amount / expense.installments)} · ${monthLabelFromIndex(firstMonth)} a ${monthLabelFromIndex(firstMonth + expense.installments - 1)}`,
    ]);
  } else if (isPersonal && expense.card) {
    fields.push(["Tarjeta", expense.card]);
  }

  if (expense.usdAmount) {
    fields.push(["Cargado en dólares", `${formatUsd(expense.usdAmount)} × ${formatMoney(expense.usdRate)} (MEP)`]);
  }

  if (expense.note) fields.push(["Descripción", expense.note]);

  elements.movementDetailFields.innerHTML = fields
    .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`)
    .join("");

  elements.movementDetailView.classList.remove("is-hidden");
}

function closeMovementDetail() {
  openedMovement = null;
  elements.movementDetailView.classList.add("is-hidden");
}

function findOpenedMovement() {
  if (!openedMovement) return null;
  const list = openedMovement.type === "personal" ? state.personalExpenses : state.expenses;
  return list.find((expense) => expense.id === openedMovement.id) || null;
}

function handleMovementDetailEdit() {
  const expense = findOpenedMovement();
  const type = openedMovement?.type;
  closeMovementDetail();
  if (expense) startEditingExpense(expense, type);
}

// Un borrado se sincroniza al otro celular y no se puede deshacer (tombstone permanente).
function confirmExpenseDeletion(expense) {
  return confirm(`Borrar "${expense.note || expense.category}" por ${formatMoney(expense.amount)}. ¿Confirmás?`);
}

function handleMovementDetailDelete() {
  const expense = findOpenedMovement();
  if (!expense) return;
  if (!confirmExpenseDeletion(expense)) return;

  if (openedMovement.type === "personal") {
    state.personalExpenses = tombstoneRecords(state.personalExpenses, new Set([expense.id]));
  } else {
    state.expenses = tombstoneRecords(state.expenses, new Set([expense.id]));
  }
  closeMovementDetail();
  saveState();
  showExpenseToast("Gasto borrado");
  render();
}

function setMovementGroupBy(value) {
  movementGroupBy = value;
  render();
}

// Sumatoria de lo que se está viendo (después de filtros), por persona y por categoría.
function renderMovementSummary(container, expenses, getTag, tagLabel) {
  if (!expenses.length) {
    container.classList.add("is-hidden");
    container.innerHTML = "";
    return;
  }
  container.classList.remove("is-hidden");

  const byTag = new Map();
  const byCategory = new Map();
  let total = 0;
  for (const expense of expenses) {
    total += expense.amount;
    const tag = getTag(expense) || "Sin especificar";
    byTag.set(tag, (byTag.get(tag) || 0) + expense.amount);
    byCategory.set(expense.category, (byCategory.get(expense.category) || 0) + expense.amount);
  }
  const sortDesc = (map) => [...map.entries()].sort((a, b) => b[1] - a[1]);
  const renderChips = (entries) =>
    entries
      .map(([label, amount]) => `<span class="summary-chip"><span>${escapeHtml(label)}</span><strong>${formatMoney(amount)}</strong></span>`)
      .join("");

  container.innerHTML = `
    <div class="movement-summary-total">
      <span>${expenses.length} ${expenses.length === 1 ? "gasto" : "gastos"}</span>
      <strong>${formatMoney(total)}</strong>
    </div>
    <div class="movement-summary-row">
      <span class="movement-summary-label">${escapeHtml(tagLabel)}</span>
      <div class="summary-chip-list">${renderChips(sortDesc(byTag))}</div>
    </div>
    <div class="movement-summary-row">
      <span class="movement-summary-label">Categoría</span>
      <div class="summary-chip-list">${renderChips(sortDesc(byCategory))}</div>
    </div>
  `;
}

function renderPersonalExpenses(expenses) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  elements.personalWeekLabel.textContent = elements.weekRangeLabel.textContent;
  elements.personalWeekTotal.textContent = formatMoney(total);
  elements.personalExpensesTable.innerHTML = renderMovementGroups(expenses, (expense) => expense.owner, "data-personal-id", "data-edit-personal-id");
  elements.personalEmptyState.classList.toggle("is-hidden", expenses.length > 0);
}

function updatePersonalCardFieldsVisibility() {
  const isCard = elements.personalExpensePaymentMethod.value === "Tarjeta de crédito";
  elements.personalCardFields.classList.toggle("is-hidden", !isCard);
  elements.personalInstallmentsToggle.setAttribute("aria-pressed", String(isCard));
  elements.personalInstallmentsToggle.classList.toggle("is-on", isCard);
  if (isCard && !elements.personalExpenseFirstInstallment.value) {
    syncFirstInstallmentWithDate();
  }
  updateInstallmentChips();
  updateInstallmentPreview();
}

function togglePersonalInstallments() {
  const isCard = elements.personalExpensePaymentMethod.value === "Tarjeta de crédito";
  elements.personalExpensePaymentMethod.value = isCard ? "" : "Tarjeta de crédito";
  if (!isCard) {
    // Al activarlo, lo más común es una compra en cuotas: arrancar en 3 evita el paso extra.
    if (Number(elements.personalExpenseInstallments.value) <= 1) elements.personalExpenseInstallments.value = "3";
    syncFirstInstallmentWithDate();
  }
  updatePersonalCardFieldsVisibility();
}

// El primer resumen suele ser el del mes de la compra; queda editable por si cerró antes.
function syncFirstInstallmentWithDate() {
  const date = elements.personalExpenseDate.value;
  if (date) elements.personalExpenseFirstInstallment.value = date.slice(0, 7);
}

function getInstallmentsFieldValue() {
  return Math.min(60, Math.max(1, parseInt(elements.personalExpenseInstallments.value, 10) || 1));
}

function updateInstallmentChips() {
  const current = getInstallmentsFieldValue();
  elements.installmentChips.querySelectorAll("button").forEach((chip) => {
    chip.classList.toggle("is-active", Number(chip.dataset.installments) === current);
  });
}

function updateInstallmentPreview() {
  const isCard = elements.personalExpensePaymentMethod.value === "Tarjeta de crédito";
  const installments = getInstallmentsFieldValue();
  let amount = parseAmountInput(elements.personalExpenseAmount.value);
  // Con moneda en dólares, la cuota se previsualiza ya convertida a pesos.
  if (entryCurrency === "USD") {
    const rate = getEntryUsdRate(true);
    amount = rate ? amount * rate : NaN;
  }
  const firstMonth = monthIndexFromKey(elements.personalExpenseFirstInstallment.value || elements.personalExpenseDate.value.slice(0, 7));

  if (!isCard || installments <= 1 || !Number.isFinite(amount) || amount <= 0 || firstMonth === null) {
    elements.installmentPreview.classList.add("is-hidden");
    return;
  }

  const lastMonth = firstMonth + installments - 1;
  elements.installmentPreview.classList.remove("is-hidden");
  elements.installmentPreview.innerHTML = `<strong>${installments} cuotas de ${formatMoney(amount / installments)}</strong> · de ${escapeHtml(monthLabelFromIndex(firstMonth))} a ${escapeHtml(monthLabelFromIndex(lastMonth))}`;
}

// --- Compras en cuotas -------------------------------------------------------
// Nada de esto se guarda en el estado: los planes se derivan de `personalExpenses`
// cada vez que se rendereza. El único dato nuevo persistido es `firstInstallmentMonth`.

function monthIndex(year, month) {
  return year * 12 + month;
}

function monthIndexFromKey(key) {
  const [year, month] = String(key).split("-").map(Number);
  if (!year || !month) return null;
  return monthIndex(year, month - 1);
}

function monthKeyFromIndex(index) {
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  return `${year}-${String(month).padStart(2, "0")}`;
}

function monthLabelFromIndex(index, { long = false } = {}) {
  const date = new Date(Math.floor(index / 12), index % 12, 1);
  const label = new Intl.DateTimeFormat("es-AR", { month: long ? "long" : "short", year: "numeric" }).format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function currentMonthIndex(referenceDate = new Date()) {
  return monthIndex(referenceDate.getFullYear(), referenceDate.getMonth());
}

function getInstallmentPlans() {
  // Igual que Movimientos → Personales: la vista Cuotas es de cada uno, no del hogar.
  return getOwnPersonalExpenses()
    .filter((expense) => expense.installments > 1)
    .map((expense) => {
      const firstMonth =
        monthIndexFromKey(expense.firstInstallmentMonth) ?? monthIndexFromKey(expense.date.slice(0, 7));
      const lastMonth = firstMonth + expense.installments - 1;
      return {
        expense,
        card: expense.card || "Tarjeta sin especificar",
        title: expense.note || expense.category,
        total: expense.amount,
        installments: expense.installments,
        monthlyAmount: expense.amount / expense.installments,
        firstMonth,
        lastMonth,
      };
    })
    .sort((a, b) => a.lastMonth - b.lastMonth || b.monthlyAmount - a.monthlyAmount);
}

// Cuota que corresponde pagar en `monthIdx` (1..N), o 0 si la compra no está activa ese mes.
function installmentNumberAt(plan, monthIdx) {
  const number = monthIdx - plan.firstMonth + 1;
  return number >= 1 && number <= plan.installments ? number : 0;
}

function getInstallmentsSnapshot(referenceDate = new Date()) {
  const plans = getInstallmentPlans();
  const thisMonth = currentMonthIndex(referenceDate);

  const active = [];
  const finished = [];
  for (const plan of plans) {
    const number = installmentNumberAt(plan, thisMonth);
    if (number) {
      // "Restante" incluye la cuota de este mes: es lo que todavía no pagaste.
      const remainingInstallments = plan.installments - number + 1;
      active.push({
        ...plan,
        currentInstallment: number,
        remainingInstallments,
        remainingAmount: plan.monthlyAmount * remainingInstallments,
      });
    } else if (plan.lastMonth < thisMonth) {
      finished.push(plan);
    }
  }

  const monthTotal = active.reduce((sum, plan) => sum + plan.monthlyAmount, 0);
  const future = plans.filter((plan) => plan.firstMonth > thisMonth);
  const debtTotal = active.reduce((sum, plan) => sum + plan.remainingAmount, 0) + future.reduce((sum, plan) => sum + plan.total, 0);

  const byCard = new Map();
  for (const plan of active) {
    const entry = byCard.get(plan.card) || { card: plan.card, amount: 0, count: 0 };
    entry.amount += plan.monthlyAmount;
    entry.count += 1;
    byCard.set(plan.card, entry);
  }

  const projection = [];
  for (let offset = 0; offset < 12; offset += 1) {
    const monthIdx = thisMonth + offset;
    const amount = plans.reduce((sum, plan) => (installmentNumberAt(plan, monthIdx) ? sum + plan.monthlyAmount : sum), 0);
    const count = plans.reduce((sum, plan) => (installmentNumberAt(plan, monthIdx) ? sum + 1 : sum), 0);
    projection.push({ monthIdx, amount, count, isCurrent: offset === 0 });
  }

  return {
    plans,
    thisMonth,
    active: active.sort((a, b) => b.monthlyAmount - a.monthlyAmount),
    // Solo las que terminaron en los últimos 3 meses: sirve para ver qué plata se liberó.
    finished: finished.filter((plan) => plan.lastMonth >= thisMonth - 3).sort((a, b) => b.lastMonth - a.lastMonth),
    monthTotal,
    debtTotal,
    byCard: [...byCard.values()].sort((a, b) => b.amount - a.amount),
    projection,
    lastMonthWithDebt: [...active, ...future].reduce((last, plan) => Math.max(last, plan.lastMonth), 0),
  };
}

function renderInstallmentsView(snapshot) {
  const hasPlans = snapshot.plans.length > 0;
  elements.installmentsEmptyState.classList.toggle("is-hidden", hasPlans);
  elements.installmentsContent.classList.toggle("is-hidden", !hasPlans);
  if (!hasPlans) return;

  elements.installmentsMonthTotal.textContent = formatMoney(snapshot.monthTotal);
  elements.installmentsMonthMeta.textContent = snapshot.active.length
    ? `${snapshot.active.length} ${snapshot.active.length === 1 ? "compra activa" : "compras activas"} en ${monthLabelFromIndex(snapshot.thisMonth, { long: true })}`
    : "Este mes no te vence ninguna cuota";
  elements.installmentsMonthLabel.textContent = `Lo que te va a venir en cada resumen de ${monthLabelFromIndex(snapshot.thisMonth, { long: true })}.`;

  elements.installmentsDebtTotal.textContent = formatMoney(snapshot.debtTotal);
  elements.installmentsDebtMeta.textContent = snapshot.debtTotal
    ? `Terminás de pagar todo en ${monthLabelFromIndex(snapshot.lastMonthWithDebt, { long: true })}`
    : "No te queda nada pendiente";

  elements.installmentsByCard.innerHTML = snapshot.byCard.length
    ? snapshot.byCard
        .map(
          (entry) => `
            <div class="installments-card-row">
              <div>
                <strong>${escapeHtml(entry.card)}</strong>
                <span>${entry.count} ${entry.count === 1 ? "compra" : "compras"}</span>
              </div>
              <span class="installments-card-amount">${formatMoney(entry.amount)}</span>
            </div>
          `,
        )
        .join("")
    : `<p class="empty-state">Este mes no te vence ninguna cuota.</p>`;

  const maxProjection = Math.max(...snapshot.projection.map((month) => month.amount), 1);
  elements.installmentsProjection.innerHTML = snapshot.projection
    .map(
      (month) => `
        <div class="projection-row${month.isCurrent ? " is-current" : ""}${month.amount ? "" : " is-empty"}">
          <span class="projection-month">${escapeHtml(monthLabelFromIndex(month.monthIdx))}</span>
          <span class="projection-bar" aria-hidden="true">
            <span class="projection-bar-fill" style="width: ${((month.amount / maxProjection) * 100).toFixed(1)}%"></span>
          </span>
          <span class="projection-amount">${month.amount ? formatMoney(month.amount) : "libre"}</span>
        </div>
      `,
    )
    .join("");

  elements.installmentsActiveCount.textContent = snapshot.active.length
    ? `${snapshot.active.length} ${snapshot.active.length === 1 ? "compra en curso" : "compras en curso"}.`
    : "Ninguna compra en curso.";
  elements.installmentsActiveList.innerHTML = snapshot.active.length
    ? snapshot.active.map(renderInstallmentPlanRow).join("")
    : `<p class="empty-state">No tenés compras en cuotas activas este mes.</p>`;

  elements.installmentsFinishedPanel.classList.toggle("is-hidden", snapshot.finished.length === 0);
  elements.installmentsFinishedList.innerHTML = snapshot.finished
    .map(
      (plan) => `
        <article class="installment-plan is-finished">
          <div class="installment-plan-head">
            <div>
              <strong>${escapeHtml(plan.title)}</strong>
              <span class="installment-plan-meta">${escapeHtml(plan.card)} · terminó en ${escapeHtml(monthLabelFromIndex(plan.lastMonth, { long: true }))}</span>
            </div>
            <span class="installment-plan-amount">${formatMoney(plan.monthlyAmount)}<small>/mes liberados</small></span>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderInstallmentPlanRow(plan) {
  const progress = (plan.currentInstallment / plan.installments) * 100;
  const paid = plan.total - plan.remainingAmount;
  return `
    <article class="installment-plan">
      <div class="installment-plan-head">
        <div>
          <strong>${escapeHtml(plan.title)}</strong>
          <span class="installment-plan-meta">${escapeHtml(plan.card)} · total ${formatMoney(plan.total)}</span>
        </div>
        <span class="installment-plan-amount">${formatMoney(plan.monthlyAmount)}<small>/mes</small></span>
      </div>
      <div class="installment-plan-progress">
        <span class="installment-plan-progress-bar" aria-hidden="true">
          <span style="width: ${progress.toFixed(1)}%"></span>
        </span>
        <span class="installment-plan-progress-label">Cuota ${plan.currentInstallment} de ${plan.installments}</span>
      </div>
      <div class="installment-plan-footer">
        <span>Pagaste ${formatMoney(paid)}</span>
        <span><strong>Te falta ${formatMoney(plan.remainingAmount)}</strong> · hasta ${escapeHtml(monthLabelFromIndex(plan.lastMonth, { long: true }))}</span>
        <button class="edit-row" type="button" data-edit-personal-id="${plan.expense.id}" aria-label="Editar compra en cuotas">✎</button>
      </div>
    </article>
  `;
}

function renderInstallmentsReminder(snapshot) {
  const hasActive = snapshot.active.length > 0;
  const showReminder =
    hasActive && currentEntryMode === "personal" && (currentAppView === "load" || currentAppView === "summary");
  elements.installmentsReminder.classList.toggle("is-hidden", !showReminder);
  elements.installmentsTabBadge.classList.toggle("is-hidden", !hasActive);
  elements.installmentsTabBadge.textContent = String(snapshot.active.length);
  if (!hasActive) return;

  elements.installmentsReminderAmount.textContent = formatMoney(snapshot.monthTotal);
  elements.installmentsReminderMeta.textContent = `${snapshot.active.length} ${snapshot.active.length === 1 ? "compra activa" : "compras activas"} · te falta pagar ${formatMoney(snapshot.debtTotal)}`;
}

function renderInstallments() {
  const snapshot = getInstallmentsSnapshot();
  renderInstallmentsView(snapshot);
  renderInstallmentsReminder(snapshot);
}

function renderFilterValues() {
  elements.searchInput.value = filters.search;
  elements.filterPayer.value = filters.payer;
  elements.filterCategory.value = filters.category;
  elements.filterPaymentMethod.value = filters.paymentMethod;
}

function renderPeriodLabel() {
  const range = getSelectedPeriodRange();
  const days = Math.round((range.end - range.start) / 86400000) + 1;
  elements.weekRangeLabel.textContent = `${getSelectedPeriodLabel()} · ${days} ${days === 1 ? "día" : "días"}`;
  elements.periodWeekButton.classList.toggle("is-active", isWholeWeekPeriod(range));
  elements.periodMonthButton.classList.toggle("is-active", isWholeMonthPeriod(range));
}

function getSettlementHistoryBreakdown(settlement) {
  if (settlement.breakdown?.payerTotals && settlement.breakdown?.categoryTotals) {
    return {
      payerTotals: settlement.breakdown.payerTotals,
      categoryTotals: settlement.breakdown.categoryTotals,
      isSnapshot: true,
      currentTotal: settlement.total,
    };
  }

  const range = getSettlementRange(settlement);
  const expenses = range
    ? state.expenses.filter((expense) => {
        if (expense.deletedAt) return false;
        const date = parseISODate(expense.date);
        return date >= range.start && date <= range.end;
      })
    : [];
  const current = calculateSettlement(expenses);
  return {
    payerTotals: current.totals,
    categoryTotals: getCategoryTotals(expenses),
    isSnapshot: false,
    currentTotal: current.total,
  };
}

function renderSettlementHistory() {
  const activeIds = new Set(getActiveSettlements().map((record) => record.id));
  const settlements = [...state.settlements]
    .sort((a, b) => b.settledAt.localeCompare(a.settledAt));

  if (!settlements.length) {
    elements.settlementHistory.innerHTML = `<p class="empty-state">Todavía no hay semanas saldadas.</p>`;
    return;
  }

  elements.settlementHistory.innerHTML = settlements
    .map((settlement) => {
      const conflict = activeIds.has(settlement.id) && getOverlappingSettlements(getSettlementRange(settlement), settlement.id).length > 0;
      const label = settlement.deletedAt ? "Reabierta" : !activeIds.has(settlement.id) ? "Cierre anterior" : settlement.supersedes ? "Ajuste" : "Cierre";
      const transfer = settlement.adjustment || settlement;
      const movement = transfer.amount
        ? `${transfer.debtor} le pasó ${formatMoney(transfer.amount)} a ${transfer.creditor}`
        : "No hizo falta compensación";
      const breakdown = getSettlementHistoryBreakdown(settlement);
      const payerRows = settlement.people
        .map((person) => `<div><span>${escapeHtml(person)} pagó</span><strong>${formatMoney(Number(breakdown.payerTotals[person]) || 0)}</strong></div>`)
        .join("");
      const categoryRows = Object.entries(breakdown.categoryTotals)
        .sort((a, b) => b[1] - a[1])
        .map(([category, amount]) => `<div><span>${escapeHtml(category)}</span><strong>${formatMoney(amount)}</strong></div>`)
        .join("");
      const changedSinceClose = !breakdown.isSnapshot && Math.abs(breakdown.currentTotal - settlement.total) >= 0.01;
      const range = getSettlementRange(settlement);
      const canFixDates = activeIds.has(settlement.id) && range;
      const dateFix = canFixDates
        ? `<div class="history-date-fix" data-settlement-id="${escapeHtml(settlement.id)}">
              <h3>Corregir fechas del cierre</h3>
              <p>Para cuando el cierre quedó con una fecha equivocada. La transferencia registrada no cambia.</p>
              <div class="history-date-fields">
                <label>Desde<input type="date" data-fix-start value="${toISODate(range.start)}"></label>
                <label>Hasta<input type="date" data-fix-end value="${toISODate(range.end)}"></label>
              </div>
              <button type="button" class="secondary-button" data-fix-dates>Guardar fechas</button>
            </div>`
        : "";
      const correctedNote = settlement.originalWeekLabel ? ` · Fechas corregidas (antes ${escapeHtml(settlement.originalWeekLabel)})` : "";

      return `
        <details class="history-item">
          <summary class="history-summary">
            <div>
            <span class="history-kicker">${escapeHtml(settlement.weekLabel)}</span>
            <strong>${escapeHtml(movement)}</strong>
            <span>${label} · ${conflict ? "Revisar superposición · " : ""}Saldada el ${dateFormatter.format(parseISODate(settlement.settledAt))}${correctedNote}</span>
            </div>
            <div class="history-summary-side"><span class="history-total">${formatMoney(settlement.total)}</span><span class="history-chevron" aria-hidden="true">⌄</span></div>
          </summary>
          <div class="history-detail">
            <div class="history-detail-heading"><strong>${breakdown.isSnapshot ? "Composición guardada al cerrar" : "Composición reconstruida"}</strong><span>${breakdown.isSnapshot ? "Estos importes no cambian aunque después se editen movimientos." : "Este cierre es anterior al desglose guardado; se muestran los movimientos que hoy existen en ese período."}</span></div>
            ${changedSinceClose ? `<p class="history-detail-warning">Los movimientos actuales suman ${formatMoney(breakdown.currentTotal)}, distinto del total cerrado de ${formatMoney(settlement.total)}.</p>` : ""}
            <div class="history-detail-metrics"><div><span>Total cerrado</span><strong>${formatMoney(settlement.total)}</strong></div>${payerRows}</div>
            <div class="history-detail-transfer"><span>Transferencia registrada</span><strong>${escapeHtml(movement)}</strong></div>
            <div class="history-detail-categories"><h3>Por categoría</h3>${categoryRows || `<p class="empty-state">No hay movimientos disponibles para desglosar.</p>`}</div>
            ${dateFix}
          </div>
        </details>
      `;
    })
    .join("");
}

function render() {
  const isPersonal = currentEntryMode === "personal";
  const expenses = getPeriodExpenses();
  const personalExpenses = getPeriodPersonalExpenses();
  const personalMovementExpenses = personalExpenses.filter((expense) => !personalMovementCategory || expense.category === personalMovementCategory);
  const searchAll = Boolean(filters.search.trim()) && elements.searchScope.value === "all";
  const searchBase = searchAll ? state.expenses.filter(expense => !expense.deletedAt).sort((a, b) => b.date.localeCompare(a.date)) : expenses;
  const filteredExpenses = getFilteredExpenses(searchBase);
  const latestMatch = [...filteredExpenses].sort((a, b) => b.date.localeCompare(a.date))[0];
  elements.searchResultsStatus.textContent = filters.search.trim()
    ? `${searchAll ? "Buscando en todo el historial" : "Buscando en el período elegido"} · ${filteredExpenses.length} resultados · Total: ${formatMoney(filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0))}${latestMatch ? ` · Último: ${formatMoney(latestMatch.amount)} (${dateFormatter.format(parseISODate(latestMatch.date))})` : " · Probá otra palabra o limpiá los filtros de persona, categoría y pago."}`
    : "";
  const summaryExpenses = isPersonal ? personalExpenses : expenses;
  renderPeople();
  renderFilterValues();
  renderPeriodLabel();
  renderSummary(summaryExpenses, isPersonal);
  renderSettlementDetail(expenses, isPersonal);
  renderMonthlySummary(isPersonal);
  renderPrivateIncomeAnalysis(isPersonal);
  renderCategories(summaryExpenses, isPersonal);
  renderBudgets(summaryExpenses, isPersonal);
  renderRecurringExpenses();
  renderChartPeriodNote(isPersonal);
  const chartBaseList = isPersonal ? getOwnPersonalExpenses() : state.expenses;
  const chartExpenses = chartPeriod === "month" ? getMonthExpensesFrom(chartBaseList) : summaryExpenses;
  renderChart(chartExpenses);
  renderMovementGroupToggles();
  renderMovementSummary(elements.commonMovementSummary, filteredExpenses, (expense) => expense.payer, "Persona");
  renderTable(filteredExpenses);
  const personalCategories = [...new Set(personalExpenses.map((expense) => expense.category))].sort((a, b) => a.localeCompare(b, "es"));
  if (personalMovementCategory && !personalCategories.includes(personalMovementCategory)) personalMovementCategory = "";
  elements.personalFilterCategory.innerHTML = `<option value="">Todas</option>${personalCategories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}`;
  elements.personalFilterCategory.value = personalMovementCategory;
  renderMovementSummary(elements.personalMovementSummary, personalMovementExpenses, (expense) => expense.owner, "Persona");
  renderPersonalExpenses(personalMovementExpenses);
  renderInstallments();
  renderSettlementHistory();
  renderNotes();
}

function renderNotes() {
  const today = toISODate(new Date());
  const notes = state.notes.filter((note) => !note.deletedAt).sort((a, b) =>
    Number(a.done) - Number(b.done) ||
    (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31") ||
    b.createdAt - a.createdAt,
  );
  const dueCount = notes.filter((note) => !note.done && note.dueDate && note.dueDate <= today).length;
  elements.notesTabBadge.textContent = String(dueCount);
  elements.notesTabBadge.classList.toggle("is-hidden", dueCount === 0);
  elements.notesEmptyState.classList.toggle("is-hidden", notes.length > 0);
  elements.notesList.innerHTML = notes.map((note) => {
    const dueLabel = note.dueDate
      ? `${note.dueDate < today && !note.done ? "Vencido · " : note.dueDate === today && !note.done ? "Hoy · " : ""}${dateFormatter.format(parseISODate(note.dueDate))}`
      : "Sin fecha";
    return `<article class="note-item${note.done ? " is-done" : ""}${note.dueDate && note.dueDate <= today && !note.done ? " is-due" : ""}">
      <div class="note-item-main"><p>${escapeHtml(note.text)}</p><span>${escapeHtml(dueLabel)}</span></div>
      <div class="note-item-actions">
        <button type="button" data-note-action="toggle" data-note-id="${escapeHtml(note.id)}">${note.done ? "Reabrir" : "Completar"}</button>
        <button type="button" data-note-action="edit" data-note-id="${escapeHtml(note.id)}">Editar</button>
        <button type="button" data-note-action="delete" data-note-id="${escapeHtml(note.id)}" class="danger">Borrar</button>
      </div>
    </article>`;
  }).join("");
}

function resetNoteForm() {
  editingNoteId = null;
  elements.noteForm.reset();
  elements.noteSubmitButton.textContent = "Guardar anotación";
  elements.noteCancelEditButton.classList.add("is-hidden");
}

function handleNoteSubmit(event) {
  event.preventDefault();
  const noteText = elements.noteText.value.trim();
  const dueDate = elements.noteDueDate.value;
  if (!noteText || (dueDate && !isValidDateKey(dueDate))) return;
  const now = Date.now();
  if (editingNoteId) {
    state.notes = state.notes.map((note) => note.id === editingNoteId && !note.deletedAt
      ? { ...note, text: noteText, dueDate, updatedAt: now }
      : note);
  } else {
    state.notes.push({ id: createId(), text: noteText, dueDate, done: false, createdAt: now, updatedAt: now, deletedAt: null });
  }
  saveState();
  resetNoteForm();
  renderNotes();
  showExpenseToast("Anotación guardada");
}

function handleNotesListClick(event) {
  const button = event.target.closest("button[data-note-action]");
  if (!button) return;
  const note = state.notes.find((item) => item.id === button.dataset.noteId && !item.deletedAt);
  if (!note) return;
  if (button.dataset.noteAction === "edit") {
    editingNoteId = note.id;
    elements.noteText.value = note.text;
    elements.noteDueDate.value = note.dueDate;
    elements.noteSubmitButton.textContent = "Guardar cambios";
    elements.noteCancelEditButton.classList.remove("is-hidden");
    elements.noteText.focus();
    return;
  }
  if (button.dataset.noteAction === "delete" && !confirm("¿Borrar esta anotación?")) return;
  const now = Date.now();
  state.notes = state.notes.map((item) => item.id !== note.id ? item : button.dataset.noteAction === "delete"
    ? { ...item, deletedAt: now, updatedAt: now }
    : { ...item, done: !item.done, updatedAt: now });
  if (editingNoteId === note.id) resetNoteForm();
  saveState();
  renderNotes();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showExpenseToast(message) {
  elements.expenseToastText.textContent = message;
  elements.expenseToast.classList.remove("is-visible");
  void elements.expenseToast.offsetWidth;
  elements.expenseToast.classList.add("is-visible");
}

function setReceiptStatus(message, tone = "") {
  elements.receiptStatus.textContent = message;
  elements.receiptStatus.className = `receipt-status ${tone}`.trim();
}

function setVoiceStatus(message, tone = "") {
  elements.voiceStatus.textContent = message;
  elements.voiceStatus.className = `voice-status ${tone}`.trim();
}

async function handleDocumentFileChange(event) {
  const [file] = event.target.files;
  selectedDocumentFile = file || null;
  clearStatementReview();

  if (!selectedDocumentFile) {
    elements.receiptPreviewWrap.classList.add("is-hidden");
    elements.receiptPreview.removeAttribute("src");
    setReceiptStatus("");
    return;
  }

  if (selectedDocumentFile.type.startsWith("image/")) {
    elements.receiptPreview.src = URL.createObjectURL(selectedDocumentFile);
    elements.receiptPreviewWrap.classList.remove("is-hidden");
  } else {
    elements.receiptPreviewWrap.classList.add("is-hidden");
    elements.receiptPreview.removeAttribute("src");
  }

  await processDocumentFile(selectedDocumentFile);
}

async function processDocumentFile(file) {
  setReceiptStatus("Leyendo archivo... puede tardar unos segundos.");

  try {
    const text = await extractTextFromDocument(file);
    const documentType = detectDocumentType(text);

    if (documentType === "statement") {
      const candidates = extractStatementCandidates(text);
      renderStatementReview(candidates);
      return;
    }

    const extracted = extractExpenseFromReceiptText(text);
    fillExpenseFromReceipt(extracted);
  } catch (error) {
    console.error(error);
    setReceiptStatus("No pude leer bien ese archivo. Probá con una imagen más nítida, un PDF con texto o cargá los datos manualmente.", "error");
  }
}

// Tesseract pesa varios MB: se descarga recién la primera vez que se lee una imagen,
// no en cada apertura de la app.
let tesseractLoading = null;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve();
  tesseractLoading ||= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
    script.onload = () => (window.Tesseract ? resolve() : reject(new Error("Tesseract no disponible")));
    script.onerror = () => {
      tesseractLoading = null; // Permite reintentar si falló la conexión.
      script.remove();
      reject(new Error("Tesseract no disponible"));
    };
    document.head.append(script);
  });
  return tesseractLoading;
}

async function extractTextFromDocument(file) {
  if (file.type.startsWith("image/")) {
    setReceiptStatus("Preparando el lector de imágenes...");
    await loadTesseract();

    const preparedImage = await prepareImageForOcr(file);
    const result = await Tesseract.recognize(preparedImage, "spa+eng", {
      logger: (progress) => {
        if (progress.status === "recognizing text") {
          const percent = Math.round((progress.progress || 0) * 100);
          setReceiptStatus(`Leyendo imagen... ${percent}%`);
        }
      },
    });
    return result.data.text;
  }

  if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
    return extractTextFromPdf(file);
  }

  return file.text();
}

async function prepareImageForOcr(file) {
  try {
    // Las fotos de cámara (sobre todo con capture="environment") vienen con
    // resolución muy alta, orientación EXIF sin aplicar a los píxeles, y
    // contraste disparejo por la luz ambiente — todo eso degrada mucho la
    // precisión de Tesseract. Normalizamos acá antes de pasarle la imagen.
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const maxDimension = 2000;
    const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const imageData = context.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    const contrastFactor = 1.4;
    for (let i = 0; i < pixels.length; i += 4) {
      const gray = pixels[i] * 0.299 + pixels[i + 1] * 0.587 + pixels[i + 2] * 0.114;
      const contrasted = Math.min(255, Math.max(0, (gray - 128) * contrastFactor + 128));
      pixels[i] = pixels[i + 1] = pixels[i + 2] = contrasted;
    }
    context.putImageData(imageData, 0, 0);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob || file;
  } catch (error) {
    console.error(error);
    return file;
  }
}

async function extractTextFromPdf(file) {
  if (!window.pdfjsLib) {
    throw new Error("PDF.js no disponible");
  }

  const buffer = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
  const pages = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    setReceiptStatus(`Leyendo PDF... página ${pageNumber} de ${pdf.numPages}`);
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    pages.push(groupPdfTextItemsByLine(content.items));
  }

  return pages.join("\n");
}

function groupPdfTextItemsByLine(items) {
  const lineMap = new Map();

  for (const item of items) {
    const text = String(item.str || "").trim();
    if (!text) continue;

    const x = item.transform?.[4] || 0;
    const y = Math.round(item.transform?.[5] || 0);
    const key = String(y);
    const line = lineMap.get(key) || [];
    line.push({ x, text });
    lineMap.set(key, line);
  }

  return [...lineMap.entries()]
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([, line]) =>
      line
        .sort((a, b) => a.x - b.x)
        .map((item) => item.text)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .join("\n");
}

function detectDocumentType(text) {
  const normalizedText = normalizeText(text);
  const currentYear = new Date().getFullYear();
  const lines = text.split(/\r?\n/);
  const datedLines = lines.filter((line) => resolveStatementDate(line.trim(), currentYear)).length;
  const statementWords = [
    "resumen de cuenta",
    "resumen consolidado",
    "consumos del mes",
    "cuotas del mes",
    "compras del mes",
    "detalle del mes",
    "saldo actual",
    "pago minimo",
    "n cupon",
    "nro cupon",
    "vencimiento actual",
  ];
  const hasStatementWord = statementWords.some((word) => normalizedText.includes(word));

  return hasStatementWord || datedLines >= 3 ? "statement" : "receipt";
}

function extractExpenseFromReceiptText(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  return {
    amount: extractReceiptAmount(lines),
    date: extractReceiptDate(lines),
    note: extractReceiptNote(lines),
  };
}

function extractReceiptAmount(lines) {
  const amountPattern = /(?:\$|\bARS\b)?\s*([0-9]{1,3}(?:[.,][0-9]{3})*(?:[.,][0-9]{2})|[0-9]+[.,][0-9]{2})/gi;
  const priorityWords = ["total", "importe", "monto", "pagar", "pagado", "venta"];
  const candidates = [];

  lines.forEach((line, lineIndex) => {
    const normalizedLine = normalizeText(line);
    const priority = priorityWords.some((word) => normalizedLine.includes(word)) ? 2 : 0;
    const matches = [...line.matchAll(amountPattern)];

    matches.forEach((match) => {
      const amount = parseReceiptAmount(match[1]);
      if (amount > 0) {
        candidates.push({ amount, priority, lineIndex });
      }
    });
  });

  if (!candidates.length) return null;

  candidates.sort((a, b) => b.priority - a.priority || b.amount - a.amount || b.lineIndex - a.lineIndex);
  return candidates[0].amount;
}

function parseReceiptAmount(value) {
  const cleanValue = value.replace(/[^\d.,]/g, "");
  const lastComma = cleanValue.lastIndexOf(",");
  const lastDot = cleanValue.lastIndexOf(".");
  const decimalIndex = Math.max(lastComma, lastDot);

  if (decimalIndex === -1) return Number(cleanValue);

  const integerPart = cleanValue.slice(0, decimalIndex).replace(/[.,]/g, "");
  const decimalPart = cleanValue.slice(decimalIndex + 1);
  return Number(`${integerPart}.${decimalPart}`);
}

function extractReceiptDate(lines) {
  const datePatterns = [
    /\b(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})\b/,
    /\b(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})\b/,
  ];
  const deprioritizedWords = ["inicio", "actividad", "vencimiento", "nacimiento"];
  const candidates = [];

  lines.forEach((line, lineIndex) => {
    const normalizedLine = normalizeText(line);
    if (deprioritizedWords.some((word) => normalizedLine.includes(word))) return;

    const priority = normalizedLine.includes("fecha") ? 2 : 0;

    for (const pattern of datePatterns) {
      const match = line.match(pattern);
      if (!match) continue;

      const isYearFirst = match[1].length === 4;
      const year = normalizeReceiptYear(isYearFirst ? match[1] : match[3]);
      const month = Number(match[2]);
      const day = Number(isYearFirst ? match[3] : match[1]);
      const date = new Date(year, month - 1, day);

      if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
        candidates.push({ date, priority, lineIndex });
      }
      break;
    }
  });

  if (!candidates.length) return null;

  candidates.sort((a, b) => b.priority - a.priority || a.lineIndex - b.lineIndex);
  return toISODate(candidates[0].date);
}

function normalizeReceiptYear(value) {
  const year = Number(value);
  return year < 100 ? 2000 + year : year;
}

function extractReceiptNote(lines) {
  const ignoredWords = ["factura", "ticket", "consumidor", "cuit", "iva", "inicio", "total"];
  const noteLine = lines.find((line) => {
    const normalizedLine = normalizeText(line);
    return (
      line.length >= 4 &&
      /[a-zA-Z]/.test(line) &&
      !ignoredWords.some((word) => normalizedLine.includes(word)) &&
      !/[0-9]{1,2}[\/.-][0-9]{1,2}[\/.-][0-9]{2,4}/.test(line)
    );
  });

  return noteLine ? noteLine.slice(0, 80) : "Ticket o factura";
}

function extractStatementCandidates(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const owner = detectStatementOwner(text);
  const common = [];
  const personal = [];

  for (const line of lines) {
    const candidate = extractStatementLine(line);
    if (!candidate) continue;
    if (candidate.isCommon) {
      common.push(candidate);
    } else {
      personal.push(candidate);
    }
  }

  return { owner, common, personal };
}

function matchStatementDate(line) {
  const numericMatch = line.match(/^(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?\b/);
  if (numericMatch) {
    return { day: Number(numericMatch[1]), month: Number(numericMatch[2]), yearRaw: numericMatch[3], matchedText: numericMatch[0] };
  }

  const monthNameMatch = line.match(/^(\d{1,2})[\/.-]([a-zA-Z]{3,4})[\/.-](\d{2,4})\b/);
  if (monthNameMatch) {
    const month = spanishMonthAbbreviations[normalizeText(monthNameMatch[2]).slice(0, 3)];
    if (month) {
      return { day: Number(monthNameMatch[1]), month, yearRaw: monthNameMatch[3], matchedText: monthNameMatch[0] };
    }
  }

  return null;
}

function resolveStatementDate(line, fallbackYear) {
  const dateInfo = matchStatementDate(line);
  if (!dateInfo) return null;

  const year = dateInfo.yearRaw ? normalizeReceiptYear(dateInfo.yearRaw) : fallbackYear;
  const date = new Date(year, dateInfo.month - 1, dateInfo.day);
  if (date.getFullYear() !== year || date.getMonth() !== dateInfo.month - 1 || date.getDate() !== dateInfo.day) return null;

  return { date, matchedText: dateInfo.matchedText };
}

function extractStatementLine(line) {
  const selected = getSelectedPeriodRange().start;
  const resolvedDate = resolveStatementDate(line, selected.getFullYear());
  if (!resolvedDate) return null;

  const amountMatches = [...line.matchAll(/(?:\$|\bARS\b)?\s*(-?[0-9]{1,3}(?:[.,][0-9]{3})*(?:[.,][0-9]{2})|-?[0-9]+[.,][0-9]{2})/gi)];
  if (!amountMatches.length) return null;

  const amount = parseReceiptAmount(amountMatches.at(-1)[1]);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const normalizedLine = normalizeText(line);
  if (ignoredStatementKeywords.some((keyword) => normalizedLine.includes(normalizeText(keyword)))) return null;

  const matchedKeyword = sharedExpenseKeywords.find((keyword) => normalizedLine.includes(normalizeText(keyword)));

  const date = resolvedDate.date;

  const rawDescription = line
    .replace(resolvedDate.matchedText, "")
    .replace(amountMatches.at(-1)[0], "")
    .replace(/\s{2,}/g, " ")
    .trim();

  const category = matchedKeyword
    ? inferCategoryFromStatementLine(normalizedLine, matchedKeyword)
    : inferPersonalCategoryFromStatementLine(normalizedLine);

  return {
    id: createId(),
    date: toISODate(date),
    note: cleanStatementDescription(rawDescription || line),
    amount,
    currency: normalizedLine.includes("usd") ? "USD" : "ARS",
    category,
    keyword: matchedKeyword || "personal",
    isCommon: Boolean(matchedKeyword) || householdCommonCategories.has(category),
  };
}

function detectStatementOwner(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const patterns = [
    /(?:titular|socio|cliente|se(?:ñ|n)or(?:a)?|nombre)\s*:?\s+([A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ\s,'.-]{5,})/i,
    /\b([A-ZÁÉÍÓÚÑ]{2,}(?:\s+[A-ZÁÉÍÓÚÑ]{2,}){1,4})\b/,
  ];
  const ignored = ["RESUMEN", "TARJETA", "VISA", "MASTERCARD", "GALICIA", "FECHA", "REFERENCIA", "PESOS", "DOLARES"];

  for (const line of lines.slice(0, 40)) {
    const normalizedLine = normalizeText(line);
    if (ignored.some((word) => normalizedLine.includes(normalizeText(word)))) continue;

    for (const pattern of patterns) {
      const match = line.match(pattern);
      const name = match?.[1]?.replace(/[,.;]+$/g, "").trim();
      if (name && name.length >= 6 && /[A-ZÁÉÍÓÚÑ]/i.test(name)) {
        return titleCaseName(name);
      }
    }
  }

  return getDeviceOwner();
}

function titleCaseName(value) {
  return value
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function cleanStatementDescription(value) {
  return value
    .replace(/\b\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?\b/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

function inferCategoryFromStatementLine(normalizedLine, keyword) {
  if (["integrity", "cia seg la mer"].some((word) => normalizedLine.includes(word))) {
    return "Combustible";
  }

  if (["galicia seguro", "galicia seguros"].some((word) => normalizedLine.includes(word))) {
    return "Servicios";
  }

  if (["netflix", "spotify", "disney", "prime", "amazon", "max", "hbo", "paramount", "youtube"].some((word) => normalizedLine.includes(word))) {
    return "Servicios";
  }

  if (["auto", "moto"].some((word) => normalizedLine.includes(word))) {
    return "Combustible";
  }

  if (["internet", "movistar", "personal", "telecentro", "claro", "edenor", "edesur", "aysa", "metrogas"].some((word) => normalizedLine.includes(word))) {
    return "Servicios";
  }

  if (normalizeText(keyword).includes("seguro")) {
    return normalizedLine.includes("hogar") ? "Servicios" : "Combustible";
  }

  return "Otros";
}

function inferPersonalCategoryFromStatementLine(normalizedLine) {
  if (["farmacia", "medic", "salud"].some((word) => normalizedLine.includes(word))) return "Farmacia";
  if (["super", "mercado", "kiosco"].some((word) => normalizedLine.includes(word))) return "Supermercado";
  if (["verduleria", "verdura", "fruta"].some((word) => normalizedLine.includes(word))) return "Verduleria";
  if (["carniceria", "carne"].some((word) => normalizedLine.includes(word))) return "Carniceria";
  if (["polleria", "pescaderia", "pollo", "pescado"].some((word) => normalizedLine.includes(word))) return "Polleria/Pescaderia";
  if (["nafta", "combustible", "ypf", "shell", "axion"].some((word) => normalizedLine.includes(word))) return "Combustible";
  if (["tarjeta", "visa", "mastercard", "amex"].some((word) => normalizedLine.includes(word))) return "Tarjeta de credito";
  if (["servicio", "luz", "gas", "agua", "internet"].some((word) => normalizedLine.includes(word))) return "Servicios";
  return "Otros";
}

function renderStatementReview(result) {
  const commonCandidates = result.common || [];
  const personalCandidates = result.personal || [];
  const allCandidates = [...commonCandidates, ...personalCandidates];
  statementCandidates = allCandidates;

  if (!allCandidates.length) {
    clearStatementReview();
    setReceiptStatus("Detecté un resumen, pero no encontré consumos claros para importar. Podés cargar el gasto manualmente.", "error");
    return;
  }

  elements.statementReview.classList.remove("is-hidden");
  const hasUsd = allCandidates.some((candidate) => candidate.currency === "USD");
  elements.statementReview.innerHTML = `
    <div class="statement-heading">
      <strong>Resumen detectado</strong>
      <span>${allCandidates.length} movimiento${allCandidates.length === 1 ? "" : "s"} para revisar</span>
    </div>
    <p class="statement-note">Se van a cargar en el período seleccionado: ${escapeHtml(getSelectedPeriodLabel())}. La fecha original queda guardada en la descripción.</p>
    <label class="statement-rate">
      Titular detectado
      <input id="statementOwnerInput" type="text" maxlength="50" value="${escapeHtml(result.owner || getDeviceOwner())}" />
    </label>
    ${
      hasUsd
        ? `
          <label class="statement-rate">
            Cotización USD
            <input id="statementUsdRate" type="text" inputmode="decimal" placeholder="Ej: 1250,00" />
          </label>
        `
        : ""
    }
    ${renderStatementCandidateGroup("Comunes para repartir", commonCandidates, "common")}
    ${renderStatementCandidateGroup("Personales", personalCandidates, "personal")}
    <div id="statementImportTotal" class="statement-import-total"></div>
    <button id="addStatementExpensesButton" type="button">Agregar seleccionados</button>
  `;
  updateStatementImportTotal();
  setReceiptStatus(
    `Detecté un resumen de tarjeta. Revisá los movimientos antes de agregarlos.${
      hasUsd ? " Si querés incluir dólares, marcá esos consumos e indicá la cotización." : ""
    }`,
    "success",
  );
}

function renderStatementCandidateGroup(title, candidates, kind) {
  if (!candidates.length) return "";

  return `
    <div class="statement-group">
      <div class="statement-group-title">
        <strong>${title}</strong>
        <span>${candidates.length}</span>
      </div>
      <div class="statement-list">
        ${candidates
          .map(
            (candidate) => `
              <label class="statement-item ${kind === "personal" ? "is-personal" : ""}">
                <input type="checkbox" data-statement-id="${candidate.id}" checked />
                <span>
                  <strong>${escapeHtml(candidate.note)}</strong>
                  <small>${dateFormatter.format(parseISODate(candidate.date))} · ${escapeHtml(candidate.category)}${candidate.currency === "USD" ? " · importe en USD" : ""}</small>
                </span>
                <b>${candidate.currency === "USD" ? formatUsd(candidate.amount) : formatMoney(candidate.amount)}</b>
              </label>
            `,
          )
          .join("")}
      </div>
    </div>
  `;
}

function clearStatementReview() {
  statementCandidates = [];
  elements.statementReview.classList.add("is-hidden");
  elements.statementReview.innerHTML = "";
}

function handleStatementReviewClick(event) {
  const button = event.target.closest("#addStatementExpensesButton");
  if (!button) return;

  const selectedIds = [...elements.statementReview.querySelectorAll("input[data-statement-id]:checked")].map(
    (input) => input.dataset.statementId,
  );
  const selectedItems = statementCandidates.filter((candidate) => selectedIds.includes(candidate.id));

  if (!selectedItems.length) {
    alert("Seleccioná al menos un gasto para agregar.");
    return;
  }

  const usdRate = getStatementUsdRate();
  if (selectedItems.some((item) => item.currency === "USD") && !usdRate) {
    alert("Indicá la cotización USD para convertir esos consumos a pesos.");
    return;
  }

  const payer = elements.expensePayer.value || getDeviceOwner();
  const owner = elements.statementReview.querySelector("#statementOwnerInput")?.value.trim() || payer;
  const now = Date.now();
  const importDate = getSelectedPeriodStartKey();
  const importedCommonExpenses = selectedItems.filter((candidate) => candidate.isCommon).map((candidate, index) => {
    const convertedAmount = getStatementCandidateAmount(candidate, usdRate);
    const originalDateLabel = dateFormatter.format(parseISODate(candidate.date));
    const sourceNote = `${candidate.note} (consumo ${originalDateLabel})`;
    return {
      id: createId(),
      date: importDate,
      payer,
      category: candidate.category,
      paymentMethod: "Tarjeta de crédito",
      amount: convertedAmount,
      note:
        candidate.currency === "USD"
          ? `${sourceNote} · ${formatUsd(candidate.amount)} x ${formatMoney(usdRate)}`
          : sourceNote,
      createdAt: now + index,
    };
  });
  const importedPersonalExpenses = selectedItems.filter((candidate) => !candidate.isCommon).map((candidate, index) => {
    const convertedAmount = getStatementCandidateAmount(candidate, usdRate);
    const originalDateLabel = dateFormatter.format(parseISODate(candidate.date));
    const sourceNote = `${candidate.note} (consumo ${originalDateLabel})`;
    return {
      id: createId(),
      date: importDate,
      owner,
      category: candidate.category,
      paymentMethod: "Tarjeta de crédito",
      amount: convertedAmount,
      note:
        candidate.currency === "USD"
          ? `${sourceNote} · ${formatUsd(candidate.amount)} x ${formatMoney(usdRate)}`
          : sourceNote,
      createdAt: now + importedCommonExpenses.length + index,
    };
  });
  state.expenses.push(...importedCommonExpenses);
  state.personalExpenses.push(...importedPersonalExpenses);

  const importedTotal = [...importedCommonExpenses, ...importedPersonalExpenses].reduce((sum, expense) => sum + expense.amount, 0);
  saveState();
  clearStatementReview();
  setReceiptStatus(
    `Agregué ${importedCommonExpenses.length} común${importedCommonExpenses.length === 1 ? "" : "es"} y ${importedPersonalExpenses.length} personal${importedPersonalExpenses.length === 1 ? "" : "es"} por ${formatMoney(importedTotal)} en el período seleccionado.`,
    "success",
  );
  render();
}

function handleStatementReviewInput(event) {
  if (
    event.target.matches("#statementUsdRate") ||
    event.target.matches("input[data-statement-id]")
  ) {
    updateStatementImportTotal();
  }
}

function getStatementUsdRate() {
  const input = elements.statementReview.querySelector("#statementUsdRate");
  if (!input) return null;
  const value = parseAmountInput(input.value);
  return Number.isFinite(value) && value > 0 ? value : null;
}

function getStatementCandidateAmount(candidate, usdRate = getStatementUsdRate()) {
  if (candidate.currency !== "USD") return candidate.amount;
  return usdRate ? candidate.amount * usdRate : 0;
}

function updateStatementImportTotal() {
  const totalElement = elements.statementReview.querySelector("#statementImportTotal");
  if (!totalElement) return;

  const selectedIds = [...elements.statementReview.querySelectorAll("input[data-statement-id]:checked")].map(
    (input) => input.dataset.statementId,
  );
  const usdRate = getStatementUsdRate();
  const selectedItems = statementCandidates.filter((candidate) => selectedIds.includes(candidate.id));
  const hasSelectedUsd = selectedItems.some((candidate) => candidate.currency === "USD");
  const commonTotal = selectedItems
    .filter((candidate) => candidate.isCommon)
    .reduce((sum, candidate) => sum + getStatementCandidateAmount(candidate, usdRate), 0);
  const personalTotal = selectedItems
    .filter((candidate) => !candidate.isCommon)
    .reduce((sum, candidate) => sum + getStatementCandidateAmount(candidate, usdRate), 0);
  const total = commonTotal + personalTotal;

  totalElement.innerHTML = `
    <span>Total a importar</span>
    <strong>${formatMoney(total)}</strong>
    <small>Comunes: ${formatMoney(commonTotal)} · Personales: ${formatMoney(personalTotal)}</small>
    ${hasSelectedUsd && !usdRate ? `<small>Falta cotización para convertir los importes en USD.</small>` : ""}
  `;
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getSpeechRecognition() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function setupVoiceExpenseCapture() {
  const SpeechRecognition = getSpeechRecognition();
  if (!SpeechRecognition) {
    elements.voiceExpenseButton.disabled = true;
    setVoiceStatus("Tu navegador no permite dictado desde esta app. Cargá el gasto manualmente.", "error");
    return;
  }

  voiceRecognition = new SpeechRecognition();
  voiceRecognition.lang = "es-AR";
  voiceRecognition.interimResults = false;
  voiceRecognition.maxAlternatives = 1;

  voiceRecognition.addEventListener("result", (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript || "";
    fillExpenseFromVoice(transcript);
  });

  voiceRecognition.addEventListener("error", () => {
    isListeningForExpense = false;
    elements.voiceExpenseButton.textContent = "Dictar gasto";
    setVoiceStatus("No pude escuchar el audio. Revisá el permiso del micrófono e intentá de nuevo.", "error");
  });

  voiceRecognition.addEventListener("end", () => {
    isListeningForExpense = false;
    elements.voiceExpenseButton.textContent = "Dictar gasto";
  });
}

function handleVoiceExpenseClick() {
  if (!voiceRecognition) {
    setVoiceStatus("El dictado no está disponible en este navegador.", "error");
    return;
  }

  if (isListeningForExpense) {
    voiceRecognition.stop();
    return;
  }

  try {
    isListeningForExpense = true;
    elements.voiceExpenseButton.textContent = "Escuchando...";
    setVoiceStatus("Te escucho. Decí el monto, la categoría y, si querés, quién pagó.", "");
    voiceRecognition.start();
  } catch {
    isListeningForExpense = false;
    elements.voiceExpenseButton.textContent = "Dictar gasto";
    setVoiceStatus("No pude iniciar el dictado. Probá de nuevo en unos segundos.", "error");
  }
}

function fillExpenseFromVoice(transcript) {
  const parsed = parseVoiceExpense(transcript);
  const amountStatus = parsed.amount ? "" : " No encontré el monto, completalo manualmente.";

  if (parsed.isPersonal) {
    setEntryMode("personal");
    elements.personalExpenseDate.value ||= toISODate(new Date());
    elements.personalExpenseOwner.value = parsed.person || elements.personalExpenseOwner.value || getDeviceOwner();
    if (parsed.category) setSelectValueIfAvailable(elements.personalExpenseCategory, parsed.category);
    if (parsed.paymentMethod) setSelectValueIfAvailable(elements.personalExpensePaymentMethod, parsed.paymentMethod);
    if (parsed.amount) elements.personalExpenseAmount.value = parsed.amount.toFixed(2);
    if (parsed.note) elements.personalExpenseNote.value = parsed.note;
    updatePersonalCardFieldsVisibility();
    setVoiceStatus(
      `Escuché: "${transcript}". Completé el gasto personal para revisar antes de agregarlo.${amountStatus}`,
      parsed.amount ? "success" : "error",
    );
    elements.personalExpenseAmount.focus();
    return;
  }

  setEntryMode("common");
  elements.expenseDate.value ||= toISODate(new Date());
  if (parsed.person && state.people.includes(parsed.person)) elements.expensePayer.value = parsed.person;
  if (parsed.category) setSelectValueIfAvailable(elements.expenseCategory, parsed.category);
  if (parsed.paymentMethod) setSelectValueIfAvailable(elements.expensePaymentMethod, parsed.paymentMethod);
  if (parsed.amount) elements.expenseAmount.value = parsed.amount.toFixed(2);
  if (parsed.note) elements.expenseNote.value = parsed.note;
  setVoiceStatus(
    `Escuché: "${transcript}". Completé el gasto común para revisar antes de agregarlo.${amountStatus}`,
    parsed.amount ? "success" : "error",
  );
  elements.expenseAmount.focus();
}

function parseVoiceExpense(transcript) {
  const normalized = normalizeText(transcript);
  const amount = extractVoiceAmount(normalized);
  const category = detectVoiceCategory(normalized);
  const paymentMethod = detectVoicePaymentMethod(normalized);
  const person = detectVoicePerson(normalized);
  const isPersonal = /\b(personal|mio|mia|propio|propia|para mi)\b/.test(normalized);
  const note = cleanVoiceNote(transcript, { amount, category, person, isPersonal, paymentMethod });

  return { amount, category, paymentMethod, person, isPersonal, note };
}

function extractVoiceAmount(text) {
  const textWithoutPeople = state.people.reduce(
    (currentText, person) => currentText.replaceAll(normalizeText(person), " "),
    text,
  );
  const thousandsMatch = textWithoutPeople.match(/\b(\d+(?:[.,]\d+)?)\s*(mil|lucas?|k)\b/);
  if (thousandsMatch) {
    const baseAmount = parseAmountInput(thousandsMatch[1]);
    if (Number.isFinite(baseAmount) && baseAmount > 0) return baseAmount * 1000;
  }
  const spokenThousands = parseSpokenThousands(textWithoutPeople);
  if (spokenThousands) return spokenThousands;

  const digitMatch = textWithoutPeople.match(/\b\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,2})?\b|\b\d+(?:[.,]\d{1,2})?\b/);
  if (digitMatch) {
    const parsedAmount = parseAmountInput(digitMatch[0]);
    if (Number.isFinite(parsedAmount) && parsedAmount > 0) return parsedAmount;
  }

  return parseSpanishNumberWords(textWithoutPeople);
}

function parseSpokenThousands(text) {
  const numberWords = {
    un: 1,
    uno: 1,
    una: 1,
    dos: 2,
    tres: 3,
    cuatro: 4,
    cinco: 5,
    seis: 6,
    siete: 7,
    ocho: 8,
    nueve: 9,
    diez: 10,
    once: 11,
    doce: 12,
    trece: 13,
    catorce: 14,
    quince: 15,
    dieciseis: 16,
    diecisiete: 17,
    dieciocho: 18,
    diecinueve: 19,
    veinte: 20,
    veintiuno: 21,
    veintidos: 22,
    veintitres: 23,
    veinticuatro: 24,
    veinticinco: 25,
    veintiseis: 26,
    veintisiete: 27,
    veintiocho: 28,
    veintinueve: 29,
    treinta: 30,
    cuarenta: 40,
    cincuenta: 50,
    sesenta: 60,
    setenta: 70,
    ochenta: 80,
    noventa: 90,
  };
  const pattern = new RegExp(`\\b(${Object.keys(numberWords).join("|")})\\s*mil\\b`);
  const match = text.match(pattern);
  return match ? numberWords[match[1]] * 1000 : null;
}

function parseSpanishNumberWords(text) {
  const units = {
    un: 1,
    uno: 1,
    una: 1,
    dos: 2,
    tres: 3,
    cuatro: 4,
    cinco: 5,
    seis: 6,
    siete: 7,
    ocho: 8,
    nueve: 9,
  };
  const specials = {
    diez: 10,
    once: 11,
    doce: 12,
    trece: 13,
    catorce: 14,
    quince: 15,
    dieciseis: 16,
    diecisiete: 17,
    dieciocho: 18,
    diecinueve: 19,
    veinte: 20,
    veintiuno: 21,
    veintidos: 22,
    veintitres: 23,
    veinticuatro: 24,
    veinticinco: 25,
    veintiseis: 26,
    veintisiete: 27,
    veintiocho: 28,
    veintinueve: 29,
  };
  const tens = {
    treinta: 30,
    cuarenta: 40,
    cincuenta: 50,
    sesenta: 60,
    setenta: 70,
    ochenta: 80,
    noventa: 90,
  };
  const hundreds = {
    cien: 100,
    ciento: 100,
    doscientos: 200,
    trescientos: 300,
    cuatrocientos: 400,
    quinientos: 500,
    seiscientos: 600,
    setecientos: 700,
    ochocientos: 800,
    novecientos: 900,
  };
  const stopWords = new Set([
    "pesos",
    "peso",
    "en",
    "de",
    "por",
    "gasto",
    "gaste",
    "pague",
    "pago",
    "comun",
    "personal",
  ]);
  const tokens = text
    .replace(/-/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  let total = 0;
  let current = 0;
  let found = false;

  for (const token of tokens) {
    if (units[token]) {
      current += units[token];
      found = true;
    } else if (specials[token]) {
      current += specials[token];
      found = true;
    } else if (tens[token]) {
      current += tens[token];
      found = true;
    } else if (hundreds[token]) {
      current += hundreds[token];
      found = true;
    } else if (token === "mil") {
      total += (current || 1) * 1000;
      current = 0;
      found = true;
    } else if (token === "millon" || token === "millones") {
      total += (current || 1) * 1000000;
      current = 0;
      found = true;
    } else if (token === "y" || stopWords.has(token)) {
      continue;
    } else if (found) {
      break;
    }
  }

  const amount = total + current;
  return found && amount > 0 ? amount : null;
}

function detectVoiceCategory(text) {
  const categoryRules = [
    ["Farmacia", ["farmacia", "medicamento", "medicamentos", "remedio", "remedios", "salud"]],
    [
      "Supermercado",
      [
        "supermercado",
        "almacen",
        "kiosco",
        "delivery",
        "restaurante",
        "dulce de leche",
        "dulce",
        "leche",
        "pan",
        "facturas",
        "yerba",
        "gaseosa",
        "galletitas",
        "queso",
      ],
    ],
    ["Verduleria", ["verduleria", "verdura", "verduras", "fruta", "frutas"]],
    ["Carniceria", ["carniceria", "carne", "asado", "milanesa"]],
    ["Polleria/Pescaderia", ["polleria", "pescaderia", "pollo", "pescado"]],
    [
      "Servicios",
      [
        "servicio",
        "servicios",
        "luz",
        "gas",
        "agua",
        "internet",
        "seguro",
        "telefono",
        "streaming",
        "netflix",
        "spotify",
        "disney",
        "prime",
        "flow",
      ],
    ],
    ["Combustible", ["combustible", "nafta", "gasoil", "ypf", "shell", "axion", "peaje"]],
    ["Otros", ["otro", "otros", "varios", "ropa", "zapatillas", "cine", "bar"]],
  ];
  const match = categoryRules.find(([, words]) => words.some((word) => containsVoiceWord(text, word)));
  return match ? match[0] : "";
}

// Chequeo por palabra completa, no substring: sin esto "gas" matchea dentro de "gaste"
// y "pan" dentro de "pantalla", clasificando mal la categoría.
function containsVoiceWord(text, word) {
  return new RegExp(`\\b${escapeRegExp(word)}\\b`, "i").test(text);
}

function setSelectValueIfAvailable(select, value) {
  const hasOption = [...select.options].some((option) => option.value === value);
  if (hasOption) select.value = value;
}

function detectVoicePerson(text) {
  return state.people.find((person) => text.includes(normalizeText(person))) || "";
}

// El orden importa: "tarjeta de debito" contiene la palabra "tarjeta", así que débito
// se revisa antes que la regla genérica de crédito para no perderlo.
function detectVoicePaymentMethod(text) {
  const paymentMethodRules = [
    ["Efectivo", ["efectivo", "cash"]],
    ["Transferencia", ["transferencia"]],
    ["Tarjeta de débito", ["debito"]],
    ["Tarjeta de crédito", ["credito", "tarjeta", "visa", "mastercard"]],
  ];
  const match = paymentMethodRules.find(([, words]) => words.some((word) => containsVoiceWord(text, word)));
  return match ? match[0] : "";
}

function cleanVoiceNote(transcript, { amount, category, person, isPersonal, paymentMethod }) {
  let note = transcript.trim();
  const normalizedPerson = person ? normalizeText(person) : "";
  const numberWords = new Set([
    "un",
    "uno",
    "una",
    "dos",
    "tres",
    "cuatro",
    "cinco",
    "seis",
    "siete",
    "ocho",
    "nueve",
    "diez",
    "once",
    "doce",
    "trece",
    "catorce",
    "quince",
    "dieciseis",
    "diecisiete",
    "dieciocho",
    "diecinueve",
    "veinte",
    "veintiuno",
    "veintidos",
    "veintitres",
    "veinticuatro",
    "veinticinco",
    "veintiseis",
    "veintisiete",
    "veintiocho",
    "veintinueve",
    "treinta",
    "cuarenta",
    "cincuenta",
    "sesenta",
    "setenta",
    "ochenta",
    "noventa",
    "cien",
    "ciento",
    "doscientos",
    "trescientos",
    "cuatrocientos",
    "quinientos",
    "seiscientos",
    "setecientos",
    "ochocientos",
    "novecientos",
    "mil",
    "unmil",
    "unomil",
    "unamil",
    "dosmil",
    "tresmil",
    "cuatromil",
    "cincomil",
    "seismil",
    "sietemil",
    "ochomil",
    "nuevemil",
    "diezmil",
    "oncemil",
    "docemil",
    "trecemil",
    "catorcemil",
    "quincemil",
    "dieciseismil",
    "diecisietemil",
    "dieciochomil",
    "diecinuevemil",
    "veintemil",
    "veintiunomil",
    "veintidosmil",
    "veintitresmil",
    "veinticuatromil",
    "veinticincomil",
    "veintiseismil",
    "veintisietemil",
    "veintiochomil",
    "veintinuevemil",
    "millon",
    "millones",
    "y",
  ]);

  note = note.replace(/\b(comun|común|personal|gasto|gast[eé]|pagu[eé]|pag[oó]|monto|pesos?)\b/gi, " ");
  if (amount) {
    note = note.replace(new RegExp(String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, "[.,]?"), "g"), " ");
    note = note.replace(/\b\d+(?:[.,]\d+)?\s*(mil|lucas?|k)\b/gi, " ");
  }
  if (category) {
    note = note.replace(new RegExp(category, "gi"), " ");
  }
  // La forma de pago ya se va a mostrar en su propio campo: no tiene que quedar duplicada
  // en la descripción ("Netflix tarjeta de crédito" → "Netflix").
  if (paymentMethod) {
    note = note.replace(/\b(tarjeta de credito|tarjeta de débito|tarjeta de debito|tarjeta|visa|mastercard|efectivo|transferencia|credito|débito|debito)\b/gi, " ");
  }
  if (person && normalizedPerson) note = note.replace(new RegExp(escapeRegExp(person), "gi"), " ");
  if (isPersonal) note = note.replace(/\b(m[ií]o|m[ií]a|propio|propia|para m[ií]|para)\b/gi, " ");
  note = note
    .split(/\s+/)
    .filter((word) => !numberWords.has(normalizeText(word)))
    .join(" ");
  note = note.replace(/^\s*(en|por)\s+/i, " ");

  return note.replace(/\s+/g, " ").trim().slice(0, 100) || "Gasto dictado por voz";
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function fillExpenseFromReceipt({ amount, date, note }) {
  const isPersonal = currentEntryMode === "personal";
  const targetFields = isPersonal
    ? {
        date: elements.personalExpenseDate,
        amount: elements.personalExpenseAmount,
        note: elements.personalExpenseNote,
      }
    : {
        date: elements.expenseDate,
        amount: elements.expenseAmount,
        note: elements.expenseNote,
      };
  const filledFields = [];

  if (date) {
    targetFields.date.value = date;
    filledFields.push("fecha");
  }

  if (amount) {
    targetFields.amount.value = amount.toFixed(2);
    filledFields.push("monto");
  }

  if (note) {
    targetFields.note.value = note;
    filledFields.push("descripción");
  }

  if (isPersonal && !elements.personalExpenseOwner.value.trim()) {
    elements.personalExpenseOwner.value = getDeviceOwner();
  }

  if (!filledFields.length) {
    setReceiptStatus("Leí el ticket, pero no encontré datos claros. Podés completar el gasto manualmente.", "error");
    return;
  }

  const expenseLabel = isPersonal ? "el gasto personal" : "el gasto";
  setReceiptStatus(`Completé ${filledFields.join(", ")}. Revisá los datos antes de agregar ${expenseLabel}.`, "success");
  targetFields.amount.focus();
}

function handlePeopleSubmit(event) {
  event.preventDefault();
  const personA = elements.personAInput.value.trim();
  const personB = elements.personBInput.value.trim();
  const selectedDeviceOwner = elements.deviceOwnerSelect.value;

  if (!personA || !personB || personA === personB) {
    alert("Cargá dos nombres distintos.");
    return;
  }

  const previousPeople = state.people;
  const namesChanged = personA !== previousPeople[0] || personB !== previousPeople[1];
  state.people = [personA, personB];
  state.deviceOwner =
    selectedDeviceOwner === previousPeople[1] ? personB : personA;

  if (namesChanged) {
    const renamedAt = Date.now();
    state.peopleUpdatedAt = renamedAt;
    state.expenses = state.expenses.map((expense) => {
      if (expense.payer === previousPeople[0]) return { ...expense, payer: personA, updatedAt: renamedAt };
      if (expense.payer === previousPeople[1]) return { ...expense, payer: personB, updatedAt: renamedAt };
      return expense;
    });
    state.personalExpenses = state.personalExpenses.map((expense) => {
      if (expense.owner === previousPeople[0]) return { ...expense, owner: personA, updatedAt: renamedAt };
      if (expense.owner === previousPeople[1]) return { ...expense, owner: personB, updatedAt: renamedAt };
      return expense;
    });
    state.recurringExpenses = state.recurringExpenses.map((expense) => {
      if (expense.payer === previousPeople[0]) return { ...expense, payer: personA, updatedAt: renamedAt };
      if (expense.payer === previousPeople[1]) return { ...expense, payer: personB, updatedAt: renamedAt };
      return expense;
    });
  }

  saveState();
  elements.expensePayer.value = getDeviceOwner();
  elements.personalExpenseOwner.value = getDeviceOwner();
  render();
  closeSettings();
}

function handleExpenseSubmit(event) {
  event.preventDefault();
  const amount = parseAmountInput(elements.expenseAmount.value);
  const expenseDate = elements.expenseDate.value || toISODate(new Date());
  const payer = elements.expensePayer.value || getDeviceOwner();

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("El monto tiene que ser mayor que cero.");
    return;
  }

  const resolved = resolveEntryAmount(amount, false);
  if (!resolved) {
    alert("Cargá la cotización del dólar MEP para convertir el gasto a pesos.");
    return;
  }

  const isEditing = editingExpense && editingExpense.type === "common";

  if (isEditing) {
    const editedId = editingExpense.id;
    state.expenses = state.expenses.map((expense) =>
      expense.id === editedId
        ? {
            ...expense,
            date: expenseDate,
            payer,
            category: elements.expenseCategory.value,
            paymentMethod: elements.expensePaymentMethod.value,
            amount: resolved.amount,
            usdAmount: resolved.usdAmount,
            usdRate: resolved.usdRate,
            note: elements.expenseNote.value.trim(),
            updatedAt: Date.now(),
          }
        : expense,
    );
    editingExpense = null;
  } else {
    state.expenses.push({
      id: createId(),
      date: expenseDate,
      payer,
      category: elements.expenseCategory.value,
      paymentMethod: elements.expensePaymentMethod.value,
      amount: resolved.amount,
      usdAmount: resolved.usdAmount,
      usdRate: resolved.usdRate,
      note: elements.expenseNote.value.trim(),
      createdAt: Date.now(),
    });
  }

  const usdSummary = resolved.usdAmount ? `${formatUsd(resolved.usdAmount)} = ${formatMoney(resolved.amount)}` : "";

  saveState();
  elements.expenseForm.reset();
  elements.expenseDate.value = toISODate(new Date());
  elements.expensePayer.value = getDeviceOwner();
  setEntryCurrency("ARS");
  ensurePeriodIncludes(expenseDate);
  updateEditingUi();

  if (isEditing) {
    setReceiptStatus("");
    showExpenseToast(usdSummary ? `Actualizado: ${usdSummary}` : "Gasto actualizado");
    setRecordsMode("common");
    setAppView("movements");
  } else {
    setReceiptStatus("Gasto agregado. Te llevé a la semana correspondiente para que lo veas en el resumen.", "success");
    showExpenseToast(usdSummary ? `Cargado: ${usdSummary}` : "Gasto agregado");
    setRecordsMode("common");
  }

  render();
  elements.expenseAmount.focus();
}

function handlePersonalExpenseSubmit(event) {
  event.preventDefault();
  const amount = parseAmountInput(elements.personalExpenseAmount.value);
  const expenseDate = elements.personalExpenseDate.value || toISODate(new Date());
  const owner = elements.personalExpenseOwner.value.trim() || getDeviceOwner();

  if (!owner) {
    alert("Indicá para quién es el gasto personal.");
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("El monto tiene que ser mayor que cero.");
    return;
  }

  const paymentMethod = elements.personalExpensePaymentMethod.value;
  const isCard = paymentMethod === "Tarjeta de crédito";
  const installments = isCard ? getInstallmentsFieldValue() : 1;
  const card = isCard ? elements.personalExpenseCard.value : "";
  const firstInstallmentMonth =
    isCard && installments > 1
      ? elements.personalExpenseFirstInstallment.value || expenseDate.slice(0, 7)
      : expenseDate.slice(0, 7);
  const resolved = resolveEntryAmount(amount, true);
  if (!resolved) {
    alert("Cargá la cotización del dólar MEP para convertir el gasto a pesos.");
    return;
  }

  const isEditing = editingExpense && editingExpense.type === "personal";

  if (isEditing) {
    const editedId = editingExpense.id;
    state.personalExpenses = state.personalExpenses.map((expense) =>
      expense.id === editedId
        ? {
            ...expense,
            date: expenseDate,
            owner,
            category: elements.personalExpenseCategory.value,
            paymentMethod,
            amount: resolved.amount,
            usdAmount: resolved.usdAmount,
            usdRate: resolved.usdRate,
            note: elements.personalExpenseNote.value.trim(),
            card,
            installments,
            firstInstallmentMonth,
            updatedAt: Date.now(),
          }
        : expense,
    );
    editingExpense = null;
  } else {
    state.personalExpenses.push({
      id: createId(),
      date: expenseDate,
      owner,
      category: elements.personalExpenseCategory.value,
      paymentMethod,
      amount: resolved.amount,
      usdAmount: resolved.usdAmount,
      usdRate: resolved.usdRate,
      note: elements.personalExpenseNote.value.trim(),
      card,
      installments,
      firstInstallmentMonth,
      createdAt: Date.now(),
    });
  }

  saveState();
  elements.personalExpenseForm.reset();
  firstInstallmentTouched = false;
  elements.personalExpenseDate.value = toISODate(new Date());
  elements.personalExpenseOwner.value = getDeviceOwner();
  setEntryCurrency("ARS");
  ensurePeriodIncludes(expenseDate);
  updatePersonalCardFieldsVisibility();
  updateEditingUi();

  const usdSummary = resolved.usdAmount ? `${formatUsd(resolved.usdAmount)} = ${formatMoney(resolved.amount)}` : "";
  const installmentsSummary =
    installments > 1
      ? `${installments} cuotas de ${formatMoney(resolved.amount / installments)} · hasta ${monthLabelFromIndex(monthIndexFromKey(firstInstallmentMonth) + installments - 1)}`
      : usdSummary;

  if (isEditing) {
    showExpenseToast(installmentsSummary ? `Actualizado: ${installmentsSummary}` : "Gasto actualizado");
    setRecordsMode("personal");
    setAppView(installments > 1 ? "installments" : "movements");
  } else {
    // Si el gasto es de otra persona, desaparece de este celular al guardarlo (los
    // personales solo se ven en el dispositivo de su dueño) — avisarlo evita que parezca un bug.
    const isForSomeoneElse = normalizeText(owner) !== normalizeText(getDeviceOwner());
    showExpenseToast(
      isForSomeoneElse
        ? `Cargado para ${owner} — se va a ver en su celular`
        : installmentsSummary
          ? `Cargado: ${installmentsSummary}`
          : "Gasto agregado",
    );
    setRecordsMode("personal");
  }

  render();
  elements.personalExpenseAmount.focus();
}

function getExpenseDraftFields(isPersonal) {
  return isPersonal
    ? {
        amount: elements.personalExpenseAmount,
        date: elements.personalExpenseDate,
        category: elements.personalExpenseCategory,
        paymentMethod: elements.personalExpensePaymentMethod,
        note: elements.personalExpenseNote,
        person: elements.personalExpenseOwner,
      }
    : {
        amount: elements.expenseAmount,
        date: elements.expenseDate,
        category: elements.expenseCategory,
        paymentMethod: elements.expensePaymentMethod,
        note: elements.expenseNote,
        person: elements.expensePayer,
      };
}

function setFieldValue(field, value) {
  if (!value) return;
  if (field.tagName === "SELECT") {
    setSelectValueIfAvailable(field, value);
    return;
  }
  field.value = value;
}

function carryOverExpenseDraft(toPersonal) {
  const source = getExpenseDraftFields(!toPersonal);
  const target = getExpenseDraftFields(toPersonal);

  // Solo hay algo que trasladar si el usuario (o el OCR/voz) ya cargó un monto.
  if (!source.amount.value.trim()) return;

  target.amount.value = source.amount.value;
  setFieldValue(target.date, source.date.value);
  setFieldValue(target.category, source.category.value);
  setFieldValue(target.paymentMethod, source.paymentMethod.value);
  setFieldValue(target.note, source.note.value);
  setFieldValue(target.person, source.person.value);

  source.amount.value = "";
  source.note.value = "";

  // La moneda es estado compartido (entryCurrency); la cotización viaja con el borrador.
  getUsdFormElements(toPersonal).rate.value = getUsdFormElements(!toPersonal).rate.value;
  updateUsdPreviews();

  if (toPersonal) updatePersonalCardFieldsVisibility();
}

function updateEditingUi() {
  const isEditing = Boolean(editingExpense);
  elements.cancelEditButton.classList.toggle("is-hidden", !isEditing);
  elements.expensePanelTitle.textContent = isEditing ? "Editar gasto" : "Agregar gasto";
  elements.expensePanelSubtitle.textContent = isEditing
    ? "Cambiá lo que haga falta y guardá para reemplazar el gasto original."
    : "Cargá gastos comunes para el reparto o personales para tu control.";
  elements.commonSubmitButton.textContent = isEditing ? "Guardar cambios" : "Agregar gasto";
  elements.personalSubmitButton.textContent = isEditing ? "Guardar cambios" : "Agregar personal";
}

function startEditingExpense(expense, type) {
  const isPersonal = type === "personal";
  editingExpense = { id: expense.id, type };
  setAppView("load");
  setEntryMode(isPersonal ? "personal" : "common");

  const target = getExpenseDraftFields(isPersonal);
  // Un gasto cargado en dólares se edita en dólares (monto y cotización originales),
  // así el round-trip guarda lo mismo si no se toca nada.
  if (expense.usdAmount) {
    setEntryCurrency("USD");
    getUsdFormElements(isPersonal).rate.value = String(expense.usdRate).replace(".", ",");
    target.amount.value = expense.usdAmount.toFixed(2);
  } else {
    setEntryCurrency("ARS");
    target.amount.value = expense.amount.toFixed(2);
  }
  setFieldValue(target.date, expense.date);
  setFieldValue(target.category, expense.category);
  setFieldValue(target.paymentMethod, expense.paymentMethod || "");
  setFieldValue(target.note, expense.note || "");
  setFieldValue(target.person, isPersonal ? expense.owner : expense.payer);

  if (isPersonal) {
    elements.personalExpenseCard.value = expense.card || "";
    elements.personalExpenseInstallments.value = expense.installments || 1;
    elements.personalExpenseFirstInstallment.value = expense.firstInstallmentMonth || expense.date.slice(0, 7);
    firstInstallmentTouched = true;
    updatePersonalCardFieldsVisibility();
  }

  updateEditingUi();
  target.amount.focus();
}

function cancelEditingExpense() {
  if (!editingExpense) return;
  const wasPersonal = editingExpense.type === "personal";
  editingExpense = null;

  if (wasPersonal) {
    elements.personalExpenseForm.reset();
    firstInstallmentTouched = false;
    elements.personalExpenseDate.value = toISODate(new Date());
    elements.personalExpenseOwner.value = getDeviceOwner();
    updatePersonalCardFieldsVisibility();
  } else {
    elements.expenseForm.reset();
    elements.expenseDate.value = toISODate(new Date());
    elements.expensePayer.value = getDeviceOwner();
  }

  setEntryCurrency("ARS");
  updateEditingUi();
}

function setEntryMode(mode, { carryOverDraft = false } = {}) {
  const isPersonal = mode === "personal";
  const modeChanged = isPersonal !== (currentEntryMode === "personal");
  elements.commonTabButton.classList.toggle("is-active", !isPersonal);
  elements.personalTabButton.classList.toggle("is-active", isPersonal);
  elements.commonExpenseSection.classList.toggle("is-hidden", isPersonal);
  elements.personalExpenseSection.classList.toggle("is-hidden", !isPersonal);
  elements.commonSubmitButton.classList.toggle("is-hidden", isPersonal);
  elements.personalSubmitButton.classList.toggle("is-hidden", !isPersonal);
  // Historial es solo de gastos comunes y Cuotas solo de personales: se turnan en la misma ranura.
  elements.historyViewButton.classList.toggle("is-hidden", isPersonal);
  elements.installmentsViewButton.classList.toggle("is-hidden", !isPersonal);
  elements.modePrivacyNote.textContent = isPersonal
    ? `Vista privada de ${getDeviceOwner()}: ingresos, cuotas y resto quedan sólo en este dispositivo.`
    : "Gastos del hogar: se reparten entre ambos y forman parte de los cierres.";
  if (isPersonal && currentAppView === "history") {
    setAppView("load");
  }
  if (!isPersonal && currentAppView === "installments") {
    setAppView("load");
  }
  setRecordsMode(isPersonal ? "personal" : "common");
  render();

  // Después de render(): renderPeople() resetea el pagador al dueño del dispositivo y
  // renderPeriodLabel() puede reescribir la fecha, así que el traslado tiene que ir al final
  // para que no le pisen los datos.
  if (carryOverDraft && modeChanged) {
    carryOverExpenseDraft(isPersonal);
  }
}

function setRecordsMode(mode) {
  const isPersonal = mode === "personal";
  currentEntryMode = isPersonal ? "personal" : "common";
  elements.modePrivacyNote.textContent = isPersonal
    ? `Vista privada de ${getDeviceOwner()}: ingresos, cuotas y resto quedan sólo en este dispositivo.`
    : "Gastos del hogar: se reparten entre ambos y forman parte de los cierres.";
  document.documentElement.classList.toggle("personal-mode", isPersonal);
  document.body.classList.toggle("personal-mode", isPersonal);
  elements.appShell.classList.toggle("personal-mode", isPersonal);
  elements.commonRecordsSection.classList.toggle("is-hidden", isPersonal);
  elements.personalRecordsSection.classList.toggle("is-hidden", !isPersonal);
}

function setAppView(view) {
  currentAppView = ["load", "summary", "movements", "history", "installments", "notes"].includes(view) ? view : "load";
  const isLoad = currentAppView === "load";
  const isSummary = currentAppView === "summary";
  const isMovements = currentAppView === "movements";
  const isHistory = currentAppView === "history";
  const isInstallments = currentAppView === "installments";
  const isNotes = currentAppView === "notes";

  elements.loadViewButton.classList.toggle("is-active", isLoad);
  elements.summaryViewButton.classList.toggle("is-active", isSummary);
  elements.movementsViewButton.classList.toggle("is-active", isMovements);
  elements.historyViewButton.classList.toggle("is-active", isHistory);
  elements.installmentsViewButton.classList.toggle("is-active", isInstallments);
  elements.notesViewButton.classList.toggle("is-active", isNotes);
  elements.appShell.classList.toggle("notes-mode", isNotes);
  elements.loadViewSections.forEach((section) => section.classList.toggle("app-view-hidden", !isLoad));
  elements.summaryViewSections.forEach((section) => section.classList.toggle("app-view-hidden", !isSummary));
  elements.movementsViewSections.forEach((section) => section.classList.toggle("app-view-hidden", !isMovements));
  elements.historyViewSections.forEach((section) => section.classList.toggle("app-view-hidden", !isHistory));
  elements.installmentsViewSections.forEach((section) => section.classList.toggle("app-view-hidden", !isInstallments));
  elements.notesViewSections.forEach((section) => section.classList.toggle("app-view-hidden", !isNotes));
  if (isNotes) renderNotes();

  if (isSummary || isInstallments) {
    render();
  } else {
    // La tira recordatoria solo se muestra en Cargar y Resumen, así que hay que refrescarla al navegar.
    renderInstallments();
  }
}

function openSettings() {
  populateSettingsForm();
  elements.settingsView.classList.remove("is-hidden");
  elements.settingsOpenButton.setAttribute("aria-expanded", "true");
}

function closeSettings() {
  elements.settingsView.classList.add("is-hidden");
  elements.settingsOpenButton.setAttribute("aria-expanded", "false");
}

function handleSettingsOverlayClick(event) {
  if (event.target === elements.settingsView) closeSettings();
}

function handleGlobalKeydown(event) {
  if (event.key !== "Escape") return;
  if (!elements.movementDetailView.classList.contains("is-hidden")) {
    closeMovementDetail();
    return;
  }
  if (!elements.settingsView.classList.contains("is-hidden")) {
    closeSettings();
  }
}

function handleWindowResize() {
  if (!elements.settingsView.classList.contains("is-hidden")) return;
  render();
}

function handleBudgetSubmit(event) {
  event.preventDefault();
  const amount = parseAmountInput(elements.budgetAmount.value);

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("El presupuesto tiene que ser mayor que cero.");
    return;
  }

  if (currentEntryMode === "personal") {
    state.personalBudgets[elements.budgetCategory.value] = amount;
    state.personalBudgetsUpdatedAt = Date.now();
  } else {
    state.budgets[elements.budgetCategory.value] = amount;
    state.budgetsUpdatedAt = Date.now();
  }

  saveState();
  elements.budgetForm.reset();
  render();
}

function handleRecurringSubmit(event) {
  event.preventDefault();
  const amount = parseAmountInput(elements.recurringAmount.value);

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("El monto recurrente tiene que ser mayor que cero.");
    return;
  }

  state.recurringExpenses.push({
    id: createId(),
    payer: elements.recurringPayer.value,
    category: elements.recurringCategory.value,
    paymentMethod: "",
    amount,
    note: elements.recurringNote.value.trim(),
    frequency: elements.recurringFrequency.value,
    createdAt: Date.now(),
  });

  saveState();
  elements.recurringForm.reset();
  render();
}

function handleApplyRecurring() {
  const activeRecurring = state.recurringExpenses.filter((expense) => !expense.deletedAt);
  if (!activeRecurring.length) {
    alert("Primero guardá algún gasto recurrente.");
    return;
  }

  const range = getSelectedPeriodRange();
  let added = 0;

  for (const recurring of activeRecurring) {
    for (const date of getRecurringDates(recurring, range)) {
      const occurrenceKey = recurring.frequency === "monthly" ? date.slice(0, 7) : toISODate(getWeekStart(parseISODate(date)));
      const alreadyApplied = state.expenses.some((expense) => expense.recurringId === recurring.id &&
        (recurring.frequency === "monthly" ? expense.date.slice(0, 7) : toISODate(getWeekStart(parseISODate(expense.date)))) === occurrenceKey);
      if (alreadyApplied) continue;

      state.expenses.push({
        id: `recurring:${recurring.id}:${occurrenceKey}`,
        date,
        payer: recurring.payer,
        category: recurring.category,
        paymentMethod: recurring.paymentMethod || "",
        amount: recurring.amount,
        note: recurring.note,
        recurringId: recurring.id,
        createdAt: Date.now() + added,
      });
      added += 1;
    }
  }

  if (!added) {
    alert("No hay recurrentes nuevos para aplicar en este período.");
    return;
  }

  saveState();
  render();
}

// Los recurrentes mensuales se aplican en el período que contiene un día 1. Para una semana
// lunes-domingo es exactamente lo mismo que preguntaba el viejo isFirstWeekOfMonth().
function getRecurringDates(recurring, { start, end }) {
  const dates = [];
  for (const date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
    if (recurring.frequency === "monthly" ? date.getDate() === 1 : date.getDay() === 1) dates.push(toISODate(date));
  }
  return dates;
}

function handleExportBackup() {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    app: "gastos-del-hogar",
    data: state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `backup-gastos-hogar-${toISODate(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(url);
  setBackupStatus("Backup exportado.", "success");
}

function isValidDateKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number(value.slice(0, 4)) >= 1000 && toISODate(parseISODate(value)) === value;
}

// Validar ANTES de normalizar: normalizar no debe convertir errores en listas vacías.
function validateStateData(data, { allowLegacyIds = false } = {}) {
  const object = (value) => value && typeof value === "object" && !Array.isArray(value);
  const text = (value) => typeof value === "string" && value.trim().length > 0;
  const number = (value) => typeof value === "number" && Number.isFinite(value);
  const fail = (field) => { throw new Error(`Backup inválido: ${field}.`); };
  if (!object(data)) fail("estado");
  if (!Array.isArray(data.people) || data.people.length !== 2 || !data.people.every(text) || data.people[0] === data.people[1]) fail("personas");
  if (!Array.isArray(data.expenses)) fail("gastos");
  for (const key of ["peopleUpdatedAt", "budgetsUpdatedAt", "personalBudgetsUpdatedAt"]) {
    if (data[key] != null && (!number(data[key]) || data[key] < 0)) fail(key);
  }
  for (const key of ["budgets", "personalBudgets"]) {
    if (data[key] !== undefined && (!object(data[key]) || Object.values(data[key]).some((v) => !number(v) || v <= 0))) fail(key);
  }
  for (const key of ["expenses", "personalExpenses", "recurringExpenses", "settlements", "notes"]) {
    if (data[key] === undefined) continue; // Formatos antiguos sin personales/recurrentes.
    if (!Array.isArray(data[key])) fail(key);
    const ids = new Set();
    for (const record of data[key]) {
      if (!object(record)) fail(`${key}: registro`);
      if (!record.id && allowLegacyIds) {
        // Las primeras versiones no guardaban IDs. Se asignan de forma determinista después de validar el contenido.
      } else {
        if (!text(record.id) || !/^[a-zA-Z0-9_:.-]+$/.test(record.id) || ids.has(record.id)) fail(`${key}: id ausente, inválido o duplicado`);
        ids.add(record.id);
      }
      for (const field of ["createdAt", "updatedAt", "deletedAt"]) {
        if (record[field] != null && (!number(record[field]) || record[field] < 0)) fail(`${key}: ${field}`);
      }
      if (key === "notes") {
        if (!text(record.text) || record.text.length > 2000) fail("anotación: texto");
        if (record.dueDate != null && record.dueDate !== "" && !isValidDateKey(record.dueDate)) fail("anotación: fecha");
        if (record.done != null && typeof record.done !== "boolean") fail("anotación: estado");
        continue;
      }
      if (!number(record.amount) || record.amount < 0 || (key !== "settlements" && record.amount === 0)) fail(`${key}: monto`);
      if (key === "settlements") {
        const range = getSettlementRange(record);
        if (!range || !isValidDateKey(record.settledAt) || !number(record.total) || record.total < 0 ||
            !Array.isArray(record.people) || record.people.length !== 2 || !record.people.every(text) || !text(record.weekLabel)) fail("cierre");
        for (const field of ["debtor", "creditor"]) if (record[field] != null && typeof record[field] !== "string") fail(field);
        if (record.supersedes != null && (!text(record.supersedes) || record.supersedes === record.id)) fail("referencia de cierre");
        if (record.adjustment != null && (!object(record.adjustment) || !number(record.adjustment.amount) || record.adjustment.amount < 0 || !text(record.adjustment.debtor) || !text(record.adjustment.creditor))) fail("ajuste de cierre");
        continue;
      }
      for (const field of ["note", "paymentMethod", "card", "recurringId"]) {
        if (record[field] != null && typeof record[field] !== "string") fail(`${key}: ${field}`);
      }
      if (!text(record.category) || !text(record[key === "personalExpenses" ? "owner" : "payer"])) fail(`${key}: persona/categoría`);
      if (key === "recurringExpenses") {
        if (!text(record.note) || !["weekly", "monthly"].includes(record.frequency)) fail("recurrente");
      } else if (!isValidDateKey(record.date)) fail(`${key}: fecha`);
      if (record.installments != null && (!Number.isInteger(record.installments) || record.installments < 1 || record.installments > 1200)) fail("cuotas");
      if (record.firstInstallmentMonth != null && !isValidDateKey(`${record.firstInstallmentMonth}-01`)) fail("primer vencimiento");
      for (const field of ["usdAmount", "usdRate"]) if (record[field] != null && (!number(record[field]) || record[field] <= 0)) fail(field);
    }
  }
  const settlementsById = new Map((data.settlements || []).filter((record) => record.id).map((record) => [record.id, record]));
  for (const record of settlementsById.values()) {
    const visited = new Set([record.id]);
    let cursor = record;
    while (cursor.supersedes) {
      const parent = settlementsById.get(cursor.supersedes);
      if (!parent || parent.weekKey !== record.weekKey || visited.has(parent.id)) fail("cadena de ajustes");
      visited.add(parent.id);
      cursor = parent;
    }
  }
  return data;
}

function parseBackup(parsed) {
  if (parsed && Object.hasOwn(parsed, "data")) {
    if (parsed.app !== "gastos-del-hogar" || parsed.version !== 1) throw new Error("Formato o versión de backup no compatible.");
    return normalizeState(prepareLegacyStateData(parsed.data));
  }
  return normalizeState(prepareLegacyStateData(parsed));
}

async function handleImportBackup(event) {
  const [file] = event.target.files;
  if (!file) return;
  try {
    if (file.size > 20 * 1024 * 1024) throw new Error("El backup supera 20 MB.");
    const importedState = parseBackup(JSON.parse(await file.text()));
    if (JSON.stringify(importedState.people) !== JSON.stringify(state.people)) {
      throw new Error("Los nombres del backup no coinciden con este hogar. Revisalos antes de importar.");
    }
    if (!confirm("Se combinará el backup con los datos actuales por ID y fecha de edición, incluidos borrados. Se conservarán los registros que solo existen aquí y el dueño del dispositivo. Se guardará una copia local previa. ¿Continuar?")) return;
    // Si no hay espacio para la copia, se aborta antes de tocar el estado activo.
    localStorage.setItem(`${STORAGE_KEY}-before-import-${Date.now()}`, JSON.stringify(state));
    const merged = mergeCloudState(importedState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    state = merged;
    queueCloudSave();
    render();
    setBackupStatus("Backup combinado. Copia previa conservada en este navegador.", "success");
  } catch (error) {
    console.error(error);
    setBackupStatus(`No se importó el backup. ${error.message}`, "error");
  } finally {
    elements.importBackupInput.value = "";
  }
}

function setBackupStatus(message, tone = "") {
  elements.backupStatus.textContent = message;
  elements.backupStatus.className = `inline-status ${tone}`.trim();
}

function handleFiltersChange() {
  filters.search = elements.searchInput.value.trim();
  filters.payer = elements.filterPayer.value;
  filters.category = elements.filterCategory.value;
  filters.paymentMethod = elements.filterPaymentMethod.value;
  render();
}

function handleClearFilters() {
  filters.search = "";
  filters.payer = "";
  filters.category = "";
  filters.paymentMethod = "";
  render();
}

function handleSettleWeek() {
  const expenses = getPeriodExpenses();
  if (!expenses.length && !getWeekSettlement()) {
    alert("Primero cargá algún gasto en el período seleccionado.");
    return;
  }

  const status = getSettlementStatus(expenses);

  // Ya saldada y al día: el botón es solo un atajo al registro, no vuelve a cerrar nada.
  if (status.isSettled && !status.isStale) {
    setAppView("history");
    return;
  }

  const periodKey = getSelectedPeriodKey();
  const { start, end } = getSelectedPeriodRange();
  const weekLabel = getSelectedPeriodLabel();
  if (getOverlappingSettlements({ start, end }, status.record?.id).length) {
    alert("Este período se superpone con otro cierre activo. Revisá el historial y reabrí el cierre correspondiente antes de saldar; no se borró ningún registro.");
    return;
  }
  const settlement = status.current;
  const adjustment = getSettlementAdjustment(settlement, status.record);
  const movement = adjustment.amount
    ? `${adjustment.debtor} le pasa ${formatMoney(adjustment.amount)} a ${adjustment.creditor}.`
    : "No hace falta que se pasen plata.";

  const confirmed = confirm(
    status.isStale
      ? `Registrar un ajuste del período ${weekLabel} sin borrar el cierre anterior. La transferencia indicada es solo la diferencia.\n\nGuardado: ${formatMoney(status.record.total)}\nAhora: ${formatMoney(settlement.total)}\n${movement}\n\n¿Confirmás?`
      : `Cerrar el período ${weekLabel}.\n\nTotal: ${formatMoney(settlement.total)}\n${movement}\n\n¿Confirmás?`,
  );
  if (!confirmed) return;

  const record = {
    id: createId(),
    supersedes: status.record?.id || null,
    adjustment,
    weekKey: periodKey,
    weekLabel,
    settledAt: toISODate(new Date()),
    total: settlement.total,
    amount: settlement.amount,
    debtor: settlement.debtor,
    creditor: settlement.creditor,
    people: [...state.people],
    breakdown: {
      payerTotals: { ...settlement.totals },
      categoryTotals: getCategoryTotals(expenses),
    },
    updatedAt: Date.now(),
  };

  state.settlements.unshift(record);
  saveState();
  showExpenseToast(status.isStale ? "Cierre actualizado" : "Período saldado");
  render();
  setAppView("history");
}

function handleUnsettleWeek() {
  const record = getWeekSettlement();
  if (!record) return;

  if (!confirm(`Reabrir el período ${record.weekLabel}.\n\nEl cierre queda en el historial como reabierto. Esto no revierte transferencias reales: concilien lo ya pagado antes de cerrar de nuevo. ¿Confirmás?`)) return;

  // Tombstone, no borrado: así el "deshacer" viaja a los otros dispositivos igual que el de un gasto.
  // Un cierre nuevo para la misma semana se guarda con un `id` nuevo, porque el merge nunca "des-borra".
  state.settlements = tombstoneRecords(state.settlements, new Set([record.id]));
  saveState();
  showExpenseToast("Período reabierto");
  render();
}

// Corrige el período de un cierre ya hecho (ej. se cerró "hasta el 13" cuando era "hasta el 8").
// No toca importes ni la transferencia: solo las fechas. Se cambia toda la cadena de ajustes,
// porque la validación exige que un ajuste y los cierres que reemplaza compartan el mismo período.
function handleSettlementDateFix(event) {
  const button = event.target.closest("button[data-fix-dates]");
  if (!button) return;
  const container = button.closest(".history-date-fix");
  const record = getActiveSettlements().find((item) => item.id === container.dataset.settlementId);
  if (!record) return;

  const startValue = container.querySelector("[data-fix-start]").value;
  const endValue = container.querySelector("[data-fix-end]").value;
  if (!isValidDateKey(startValue) || !isValidDateKey(endValue)) {
    alert("Completá las dos fechas.");
    return;
  }
  const range = { start: parseISODate(startValue), end: parseISODate(endValue) };
  if (range.start > range.end) {
    alert("La fecha \"Desde\" tiene que ser anterior o igual a \"Hasta\".");
    return;
  }

  const weekKey = isWholeWeekPeriod(range) ? startValue : `${startValue}_${endValue}`;
  if (weekKey === record.weekKey) return;

  const overlapping = getOverlappingSettlements(range, record.id);
  if (overlapping.length) {
    alert(`Esas fechas se superponen con otro cierre (${overlapping.map((item) => item.weekLabel).join(", ")}). Corregí primero ese cierre.`);
    return;
  }

  const weekLabel = `${dateFormatter.format(range.start)} al ${dateFormatter.format(range.end)}`;
  const currentTotal = state.expenses
    .filter((expense) => !expense.deletedAt)
    .filter((expense) => {
      const date = parseISODate(expense.date);
      return date >= range.start && date <= range.end;
    })
    .reduce((sum, expense) => sum + expense.amount, 0);
  const totalWarning = Math.abs(currentTotal - record.total) >= 0.01
    ? `\n\nOjo: hoy los gastos de esas fechas suman ${formatMoney(currentTotal)} y el cierre registró ${formatMoney(record.total)}. El período va a mostrar un ajuste pendiente.`
    : "";

  if (!confirm(`Cambiar las fechas del cierre:\n\nAntes: ${record.weekLabel}\nAhora: ${weekLabel}\n\nLa transferencia registrada no cambia.${totalWarning}\n\n¿Confirmás?`)) return;

  const chainIds = new Set();
  for (let cursor = record; cursor && !chainIds.has(cursor.id); cursor = state.settlements.find((item) => item.id === cursor.supersedes)) {
    chainIds.add(cursor.id);
  }
  const now = Date.now();
  state.settlements = state.settlements.map((item) =>
    chainIds.has(item.id)
      ? { ...item, weekKey, weekLabel, originalWeekLabel: item.originalWeekLabel || item.weekLabel, updatedAt: now }
      : item,
  );
  saveState();
  showExpenseToast("Fechas del cierre corregidas");
  render();
}

function createId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function tombstoneRecords(list, idsToDelete) {
  const now = Date.now();
  return list.map((record) => (idsToDelete.has(record.id) ? { ...record, deletedAt: now, updatedAt: now } : record));
}

function handleTableClick(event) {
  const detailButton = event.target.closest("button[data-detail-id]");
  if (detailButton) {
    const expense = state.expenses.find((item) => item.id === detailButton.dataset.detailId);
    if (expense) openMovementDetail(expense, "common");
    return;
  }

  const editButton = event.target.closest("button[data-edit-id]");
  if (editButton) {
    const expense = state.expenses.find((item) => item.id === editButton.dataset.editId);
    if (expense) startEditingExpense(expense, "common");
    return;
  }

  const expenseButton = event.target.closest("button[data-id]");
  if (!expenseButton) return;
  const expenseToDelete = state.expenses.find((item) => item.id === expenseButton.dataset.id);
  if (expenseToDelete && !confirmExpenseDeletion(expenseToDelete)) return;

  state.expenses = tombstoneRecords(state.expenses, new Set([expenseButton.dataset.id]));
  saveState();
  render();
}

function handlePersonalTableClick(event) {
  const detailButton = event.target.closest("button[data-detail-personal-id]");
  if (detailButton) {
    const expense = state.personalExpenses.find((item) => item.id === detailButton.dataset.detailPersonalId);
    if (expense) openMovementDetail(expense, "personal");
    return;
  }

  const editButton = event.target.closest("button[data-edit-personal-id]");
  if (editButton) {
    const expense = state.personalExpenses.find((item) => item.id === editButton.dataset.editPersonalId);
    if (expense) startEditingExpense(expense, "personal");
    return;
  }

  const expenseButton = event.target.closest("button[data-personal-id]");
  if (!expenseButton) return;
  const expenseToDelete = state.personalExpenses.find((item) => item.id === expenseButton.dataset.personalId);
  if (expenseToDelete && !confirmExpenseDeletion(expenseToDelete)) return;

  state.personalExpenses = tombstoneRecords(state.personalExpenses, new Set([expenseButton.dataset.personalId]));
  saveState();
  render();
}

function handleBudgetListClick(event) {
  const button = event.target.closest("button[data-budget-category]");
  if (!button) return;

  if (currentEntryMode === "personal") {
    delete state.personalBudgets[button.dataset.budgetCategory];
    state.personalBudgetsUpdatedAt = Date.now();
  } else {
    delete state.budgets[button.dataset.budgetCategory];
    state.budgetsUpdatedAt = Date.now();
  }

  saveState();
  render();
}

function handleRecurringListClick(event) {
  const button = event.target.closest("button[data-recurring-id]");
  if (!button) return;

  state.recurringExpenses = tombstoneRecords(state.recurringExpenses, new Set([button.dataset.recurringId]));
  saveState();
  render();
}

function handleClearWeek() {
  const expenses = getPeriodExpenses();
  if (!expenses.length) return;

  const confirmed = confirm("¿Querés borrar todos los gastos del período seleccionado?");
  if (!confirmed) return;

  const idsToDelete = new Set(expenses.map((expense) => expense.id));
  state.expenses = tombstoneRecords(state.expenses, idsToDelete);
  saveState();
  render();
}

function handleExport() {
  const expenses = getPeriodExpenses();
  const header = ["Fecha", "Pago", "Categoria", "Forma de pago", "Descripcion", "Monto"];
  const rows = expenses.map((expense) => [
    expense.date,
    expense.payer,
    expense.category,
    expense.paymentMethod || "Sin especificar",
    expense.note || "",
    expense.amount.toFixed(2),
  ]);
  downloadCsv([header, ...rows], `gastos-${getSelectedPeriodStartKey()}.csv`);
}

function downloadCsv(rows, filename) {
  const csv = rows
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  // El BOM hace que Excel abra el CSV en UTF-8 y no rompa los acentos.
  const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

// Resumen mensual con comunes y personales juntos: primero el detalle (con encabezado
// en la fila 1, para que se pueda filtrar en la planilla) y después los totales.
function handleExportMonth() {
  const common = getMonthExpensesFrom(state.expenses);
  // El resumen mensual exportado también respeta que lo personal es de cada uno.
  const personal = getMonthExpensesFrom(getOwnPersonalExpenses());

  if (!common.length && !personal.length) {
    alert("No hay gastos cargados en el mes seleccionado.");
    return;
  }

  const monthKey = getSelectedPeriodStartKey().slice(0, 7);
  const monthLabel = monthLabelFromIndex(monthIndexFromKey(monthKey), { long: true });

  const detail = [
    ...common.map((expense) => ({ type: "Común", person: expense.payer, expense })),
    ...personal.map((expense) => ({ type: "Personal", person: expense.owner, expense })),
  ].sort((a, b) => a.expense.date.localeCompare(b.expense.date));

  const rows = [
    ["Tipo", "Fecha", "Persona", "Categoria", "Forma de pago", "Descripcion", "Tarjeta", "Cuotas", "Monto"],
    ...detail.map(({ type, person, expense }) => [
      type,
      expense.date,
      person,
      expense.category,
      expense.paymentMethod || "Sin especificar",
      expense.note || "",
      expense.card || "",
      expense.installments > 1 ? expense.installments : "",
      expense.amount.toFixed(2),
    ]),
  ];

  const sum = (list) => list.reduce((total, expense) => total + expense.amount, 0);
  const totalsBy = (list, getKey) => {
    const totals = new Map();
    for (const expense of list) {
      const key = getKey(expense);
      totals.set(key, (totals.get(key) || 0) + expense.amount);
    }
    return [...totals.entries()].sort((a, b) => b[1] - a[1]);
  };

  rows.push([], [`RESUMEN DE ${monthLabel.toUpperCase()}`]);
  rows.push(["Total comunes", "", "", "", "", "", "", "", sum(common).toFixed(2)]);
  rows.push(["Total personales", "", "", "", "", "", "", "", sum(personal).toFixed(2)]);
  rows.push(["Total general", "", "", "", "", "", "", "", (sum(common) + sum(personal)).toFixed(2)]);

  rows.push([], ["Comunes por persona"]);
  for (const [person, amount] of totalsBy(common, (expense) => expense.payer)) {
    rows.push([person, "", "", "", "", "", "", "", amount.toFixed(2)]);
  }

  rows.push([], ["Personales por persona"]);
  for (const [person, amount] of totalsBy(personal, (expense) => expense.owner)) {
    rows.push([person, "", "", "", "", "", "", "", amount.toFixed(2)]);
  }

  rows.push([], ["Todas las categorias"]);
  for (const [category, amount] of totalsBy([...common, ...personal], (expense) => expense.category)) {
    rows.push([category, "", "", "", "", "", "", "", amount.toFixed(2)]);
  }

  downloadCsv(rows, `resumen-mensual-${monthKey}.csv`);
  showExpenseToast(`Resumen de ${monthLabel} exportado`);
}

async function init() {
  if (storageLoadError) {
    setSyncButtonsEnabled(false);
    setSyncStatus("No se pudieron leer los datos locales. Se conservaron intactos; la app está detenida para recuperarlos sin sobrescribirlos.", "error");
    alert("No se pudieron leer los datos guardados. No borres los datos del navegador. La app detuvo el guardado y la sincronización para permitir su recuperación.");
    return;
  }
  // Abre en lo que falta cerrar; si no hay nada pendiente, en la semana actual como siempre.
  const pendingRange = getPendingSettlementRange();
  if (pendingRange) setSelectedPeriod(pendingRange.start, pendingRange.end);
  else setSelectedPeriod(getWeekStart(), getWeekEnd(getWeekStart()));
  elements.expenseDate.value = toISODate(new Date());
  elements.personalExpenseDate.value = toISODate(new Date());
  updatePersonalCardFieldsVisibility();

  elements.exportBackupButton.addEventListener("click", handleExportBackup);
  elements.importBackupInput.addEventListener("change", handleImportBackup);
  elements.syncPullButton.addEventListener("click", () => pullStateFromSupabase());
  elements.syncPushButton.addEventListener("click", () => pushStateToSupabase());
  elements.settingsOpenButton.addEventListener("click", openSettings);
  elements.settingsCloseButton.addEventListener("click", closeSettings);
  elements.settingsView.addEventListener("click", handleSettingsOverlayClick);
  window.addEventListener("keydown", handleGlobalKeydown);
  elements.loadViewButton.addEventListener("click", () => setAppView("load"));
  elements.summaryViewButton.addEventListener("click", () => setAppView("summary"));
  elements.movementsViewButton.addEventListener("click", () => setAppView("movements"));
  elements.historyViewButton.addEventListener("click", () => setAppView("history"));
  elements.installmentsViewButton.addEventListener("click", () => setAppView("installments"));
  elements.notesViewButton.addEventListener("click", () => setAppView("notes"));
  elements.noteForm.addEventListener("submit", handleNoteSubmit);
  elements.noteCancelEditButton.addEventListener("click", resetNoteForm);
  elements.notesList.addEventListener("click", handleNotesListClick);
  elements.installmentsReminder.addEventListener("click", () => {
    setEntryMode("personal");
    setAppView("installments");
  });
  elements.installmentsActiveList.addEventListener("click", handlePersonalTableClick);
  elements.peopleForm.addEventListener("submit", handlePeopleSubmit);
  elements.expenseForm.addEventListener("submit", handleExpenseSubmit);
  elements.personalExpenseForm.addEventListener("submit", handlePersonalExpenseSubmit);
  elements.personalExpensePaymentMethod.addEventListener("change", updatePersonalCardFieldsVisibility);
  elements.personalInstallmentsToggle.addEventListener("click", togglePersonalInstallments);
  elements.installmentChips.addEventListener("click", (event) => {
    const chip = event.target.closest("button[data-installments]");
    if (!chip) return;
    elements.personalExpenseInstallments.value = chip.dataset.installments;
    updateInstallmentChips();
    updateInstallmentPreview();
  });
  elements.personalExpenseInstallments.addEventListener("input", () => {
    updateInstallmentChips();
    updateInstallmentPreview();
  });
  elements.personalExpenseAmount.addEventListener("input", () => {
    updateInstallmentPreview();
    updateUsdPreviews();
  });
  elements.expenseAmount.addEventListener("input", updateUsdPreviews);
  elements.currencyToggleButtons.forEach((button) => {
    button.addEventListener("click", () => setEntryCurrency(button.dataset.currency));
  });
  elements.commonUsdRate.addEventListener("input", updateUsdPreviews);
  elements.personalUsdRate.addEventListener("input", () => {
    updateUsdPreviews();
    updateInstallmentPreview();
  });
  elements.personalExpenseFirstInstallment.addEventListener("change", () => {
    firstInstallmentTouched = true;
    updateInstallmentPreview();
  });
  elements.personalExpenseDate.addEventListener("change", () => {
    // Si el usuario ya eligió el mes del primer vencimiento a mano, no se lo pisamos.
    if (!firstInstallmentTouched) syncFirstInstallmentWithDate();
    updateInstallmentPreview();
  });
  elements.commonTabButton.addEventListener("click", () => {
    if (editingExpense) cancelEditingExpense();
    setEntryMode("common", { carryOverDraft: true });
  });
  elements.personalTabButton.addEventListener("click", () => {
    if (editingExpense) cancelEditingExpense();
    setEntryMode("personal", { carryOverDraft: true });
  });
  elements.cancelEditButton.addEventListener("click", cancelEditingExpense);
  elements.voiceExpenseButton.addEventListener("click", handleVoiceExpenseClick);
  elements.budgetForm.addEventListener("submit", handleBudgetSubmit);
  elements.budgetList.addEventListener("click", handleBudgetListClick);
  elements.recurringForm.addEventListener("submit", handleRecurringSubmit);
  elements.recurringList.addEventListener("click", handleRecurringListClick);
  elements.applyRecurringButton.addEventListener("click", handleApplyRecurring);
  elements.cameraFile.addEventListener("change", handleDocumentFileChange);
  elements.documentFile.addEventListener("change", handleDocumentFileChange);
  elements.statementReview.addEventListener("click", handleStatementReviewClick);
  elements.statementReview.addEventListener("input", handleStatementReviewInput);
  elements.statementReview.addEventListener("change", handleStatementReviewInput);
  elements.commonExpenseColumns.addEventListener("click", handleTableClick);
  elements.personalExpensesTable.addEventListener("click", handlePersonalTableClick);
  elements.periodStart.addEventListener("change", render);
  elements.periodEnd.addEventListener("change", render);
  elements.periodWeekButton.addEventListener("click", () => {
    const weekStart = getWeekStart();
    setSelectedPeriod(weekStart, getWeekEnd(weekStart));
    render();
  });
  elements.periodMonthButton.addEventListener("click", () => {
    setSelectedPeriod(getMonthStart(), getMonthEnd());
    render();
  });
  elements.periodPrevButton.addEventListener("click", () => {
    shiftSelectedPeriod(-1);
    render();
  });
  elements.periodNextButton.addEventListener("click", () => {
    shiftSelectedPeriod(1);
    render();
  });
  elements.clearWeekButton.addEventListener("click", handleClearWeek);
  elements.settleWeekButton.addEventListener("click", handleSettleWeek);
  elements.usePendingPeriodButton.addEventListener("click", handleUsePendingPeriod);
  elements.settlementHistory.addEventListener("click", handleSettlementDateFix);
  elements.unsettleWeekButton.addEventListener("click", handleUnsettleWeek);
  elements.exportButton.addEventListener("click", handleExport);
  elements.exportMonthButton.addEventListener("click", handleExportMonth);
  elements.exportMonthPersonalButton.addEventListener("click", handleExportMonth);
  elements.movementDetailCloseButton.addEventListener("click", closeMovementDetail);
  elements.movementDetailEditButton.addEventListener("click", handleMovementDetailEdit);
  elements.movementDetailDeleteButton.addEventListener("click", handleMovementDetailDelete);
  elements.movementDetailView.addEventListener("click", (event) => {
    if (event.target === elements.movementDetailView) closeMovementDetail();
  });
  elements.searchInput.addEventListener("input", handleFiltersChange);
  elements.searchScope.addEventListener("change", render);
  document.querySelector("#filterForm").addEventListener("submit", event => event.preventDefault());
  elements.filterPayer.addEventListener("change", handleFiltersChange);
  elements.filterCategory.addEventListener("change", handleFiltersChange);
  elements.filterPaymentMethod.addEventListener("change", handleFiltersChange);
  elements.clearFiltersButton.addEventListener("click", handleClearFilters);
  elements.barChartButton.addEventListener("click", () => {
    chartType = "bar";
    render();
  });
  elements.pieChartButton.addEventListener("click", () => {
    chartType = "pie";
    render();
  });
  elements.chartWeekButton.addEventListener("click", () => {
    chartPeriod = "week";
    render();
  });
  elements.chartMonthButton.addEventListener("click", () => {
    chartPeriod = "month";
    render();
  });
  elements.filterGroupBy.addEventListener("change", () => setMovementGroupBy(elements.filterGroupBy.value));
  elements.personalFilterGroupBy.addEventListener("change", () => setMovementGroupBy(elements.personalFilterGroupBy.value));
  elements.personalFilterCategory.addEventListener("change", () => {
    personalMovementCategory = elements.personalFilterCategory.value;
    render();
  });
  elements.privateIncomeInput.addEventListener("change", () => {
    const owner = getDeviceOwner();
    const { key: monthKey } = getSelectedMonthInfo();
    privateFinance[owner] = privateFinance[owner] || {};
    const amount = Number(elements.privateIncomeInput.value);
    if (Number.isFinite(amount) && amount > 0) privateFinance[owner][monthKey] = amount;
    else delete privateFinance[owner][monthKey];
    savePrivateFinance();
    renderPrivateIncomeAnalysis(true);
  });
  window.addEventListener("resize", handleWindowResize);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      pullStateFromSupabase({ silent: true });
    }
  });
  window.addEventListener("online", () => pushStateToSupabase({ silent: true }));
  window.addEventListener("focus", () => pullStateFromSupabase({ silent: true }));

  closeSettings();
  setAppView(currentAppView);
  setupVoiceExpenseCapture();
  render();
  await initSupabaseSync();
}

init();
