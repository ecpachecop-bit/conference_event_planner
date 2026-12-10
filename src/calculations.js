export const formatMoney = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
export function normalizePeople(value) {
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= 1 ? parsed : 1;
}
export function calculateCosts(venue, av, meals, people) {
  const quantityTotal = items => items.reduce((sum, item) => sum + item.cost * item.quantity, 0);
  return { venue: quantityTotal(venue), av: quantityTotal(av), meals: meals.reduce((sum, item) => sum + (item.selected ? item.cost * normalizePeople(people) : 0), 0) };
}
export function selectedItems(venue, av, meals, people) {
  return [
    ...venue.filter(item => item.quantity > 0).map(item => ({ ...item, type: 'venue' })),
    ...av.filter(item => item.quantity > 0).map(item => ({ ...item, type: 'av' })),
    ...meals.filter(item => item.selected).map(item => ({ ...item, type: 'meals', quantity: normalizePeople(people) })),
  ];
}
