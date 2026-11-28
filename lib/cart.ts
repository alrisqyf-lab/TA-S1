import type { Product } from "@/Data/data";

export type CartItem = {
  product: Product;
  quantity: number;
};

const CART_KEY = "seren-cart";

export const getCart = (): CartItem[] => {
  if (typeof window === "undefined") return [];

  const savedCart = localStorage.getItem(CART_KEY);

  return savedCart ? JSON.parse(savedCart) : [];
};

export const saveCart = (cart: CartItem[]) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));

  window.dispatchEvent(new Event("seren-cart-updated"));
};

export const addToCart = (product: Product) => {
  const cart = getCart();

  const existingItem = cart.find(
    (item) => item.product.id === product.id
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      product,
      quantity: 1,
    });
  }

  saveCart(cart);
};

export const getCartCount = () => {
  return getCart().reduce(
    (total, item) => total + item.quantity,
    0
  );
};
