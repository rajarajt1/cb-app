export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString();
}

export function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(value ?? 0);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value ?? 0);
}
