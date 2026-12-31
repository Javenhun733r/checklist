const PRODUCTS = [
  'Тарталетки', 'Багет', 'Крем-сир', 'Рукола', 'Хурма', 'Соєвий соус',
  'Апельсин', 'Курка', 'Мандарини', 'Вода', 'Хліб', 'М’ясо',
];

// null means nothing was ever saved: start with the products. Damaged data keeps only valid items.
export function parseItems(raw) {
  if (raw === null) return PRODUCTS.map(text => ({ text, done: false }));
  try {
    return JSON.parse(raw).filter(i => typeof i?.text === 'string')
      .map(i => ({ text: i.text, done: i.done === true }));
  } catch {
    return [];
  }
}
