export const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export const formatCurrency = (amount = 0) => currency.format(Number(amount));

export const toInputDate = (date) => {
  if (!date) return new Date().toISOString().slice(0, 10);
  return new Date(date).toISOString().slice(0, 10);
};
