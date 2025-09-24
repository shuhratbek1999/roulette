import dayjs from "dayjs";

export const RU_WEEKDAYS = [
  "Воскресенье",
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];

export const fmtMoney = (n) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "UZS",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));

export const computeDurationHours = (start, end) => {
  if (!start || !end) return 0;
  const diff = dayjs(end).diff(dayjs(start), "minute");
  return Math.max(0, Math.round((diff / 60) * 10) / 10);
};

export const paymentStatusOf = (total, prepay) => {
  const t = Number(total || 0);
  const p = Number(prepay || 0);
  if (p <= 0) return { key: "долг", color: "red" };
  if (p > 0 && p < t) return { key: "частично", color: "orange" };
  return { key: "оплачено", color: "green" };
};

export const bookingStatusTag = (status) => {
  const map = {
    new: { color: "blue", text: "new" },
    active: { color: "green", text: "active" },
    arxiv: { color: "default", text: "arxiv" },
  };
  return map[status] || map.new;
};

export const toCSV = (rows) => {
  const header = [
    "ID",
    "Дата",
    "День недели",
    "Компания",
    "Клиент",
    "Телефон",
    "Зал",
    "Начало",
    "Окончание",
    "Длительность (ч)",
    "Кол-во",
    "Общая сумма",
    "Предоплата",
    "Остаток",
    "Метод оплаты",
    "Статус",
    "Комментарий",
  ];
  const body = rows.map((r) => [
    r.id,
    r.date,
    r.weekday,
    r.company,
    r.client,
    r.phone,
    r.room,
    dayjs(r.start).format("HH:mm"),
    dayjs(r.end).format("HH:mm"),
    r.duration,
    r.participants,
    r.total,
    r.prepay,
    r.balance,
    r.paymentMethod,
    r.status,
    (r.comment || "").replaceAll("\n", " "),
  ]);
  return [header, ...body].map((row) => row.join(",")).join("\n");
};

export const ROOMS = [
  { value: "Conference A", label: "Conference A (до 100)" },
  { value: "Conference B", label: "Conference B (до 60)" },
  { value: "Conference C", label: "Conference C (до 250)" },
  { value: "Coworking 1", label: "Coworking 1 (до 30)" },
];

export const PAYMENT_METHODS = ["Наличные", "Карта", "Payme", "Click"];
