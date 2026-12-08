// Tiny cart kept in the visitor's browser (localStorage). No server needed.
export type CartItem = {
  id: string; // slug + size + options, so identical choices stack
  slug: string;
  name: string;
  img: string;
  size: string;
  options: Record<string, string>;
  price: number;
  qty: number;
};

const KEY = 'bonkieskoek-cart';

export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function save(items: CartItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* private mode: cart just won't persist */
  }
  window.dispatchEvent(new CustomEvent('cart:change'));
}

export function addToCart(item: Omit<CartItem, 'id'>) {
  const id = [item.slug, item.size, ...Object.values(item.options)].join('|');
  const items = getCart();
  const found = items.find((i) => i.id === id);
  if (found) found.qty += item.qty;
  else items.push({ ...item, id });
  save(items);
}

export function setQty(id: string, qty: number) {
  const items = getCart()
    .map((i) => (i.id === id ? { ...i, qty } : i))
    .filter((i) => i.qty > 0);
  save(items);
}

export function clearCart() {
  save([]);
}

export const count = (items = getCart()) => items.reduce((n, i) => n + i.qty, 0);
export const total = (items = getCart()) => items.reduce((n, i) => n + i.qty * i.price, 0);
export const euro = (n: number) => '€ ' + n.toFixed(2).replace('.', ',');
