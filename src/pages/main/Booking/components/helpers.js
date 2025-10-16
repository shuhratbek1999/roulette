import dayjs from "dayjs";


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

export const bookingStatusTag = (status) => {
  const map = {
    new: { color: "blue", text: "new" },
    active: { color: "green", text: "active" },
    arxiv: { color: "default", text: "arxiv" },
  };
  return map[status] || map.new;
};


export const PAYMENT_METHODS = ["online", "cash", "transfer",];
