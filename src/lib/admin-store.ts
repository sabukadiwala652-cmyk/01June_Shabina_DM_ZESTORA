"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ALL_PRODUCTS } from "@/lib/home-data";
import type { CartItem, Product } from "@/types/product";

export type OrderStatus = "Pending" | "Packed" | "Shipped" | "Delivered";
export type MessageStatus = "Unread" | "Replied";

export interface DemoOrder {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface DemoMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
  createdAt: string;
}

const INITIAL_ORDERS: DemoOrder[] = [
  {
    id: "ZST-1042",
    customerName: "Ananya Krishnan",
    email: "ananya.k@example.in",
    phone: "+91 98450 11223",
    city: "Bengaluru",
    state: "Karnataka",
    items: [
      { name: "Choco Berry Box", quantity: 1, price: 399 },
      { name: "Berry Fizz", quantity: 2, price: 119 },
    ],
    subtotal: 637,
    shippingFee: 0,
    total: 637,
    status: "Delivered",
    createdAt: "2026-11-28T10:15:00Z",
  },
  {
    id: "ZST-1043",
    customerName: "Rohan Mehta",
    email: "rohan.mehta@example.in",
    phone: "+91 98201 44556",
    city: "Mumbai",
    state: "Maharashtra",
    items: [
      { name: "Golden Mango Bites", quantity: 2, price: 199 },
      { name: "Mango Splash", quantity: 1, price: 99 },
    ],
    subtotal: 497,
    shippingFee: 49,
    total: 546,
    status: "Shipped",
    createdAt: "2026-11-29T14:30:00Z",
  },
  {
    id: "ZST-1044",
    customerName: "Meera Sen",
    email: "meera.sen@example.in",
    phone: "+91 98112 77889",
    city: "New Delhi",
    state: "Delhi",
    items: [
      { name: "Strawberry Bliss Jam", quantity: 1, price: 249 },
      { name: "Dark Choco Strawberry", quantity: 1, price: 349 },
    ],
    subtotal: 598,
    shippingFee: 0,
    total: 598,
    status: "Pending",
    createdAt: "2026-11-30T09:45:00Z",
  },
];

const INITIAL_MESSAGES: DemoMessage[] = [
  {
    id: "MSG-201",
    name: "Kavya Nair",
    email: "kavya.nair@example.in",
    subject: "wholesale",
    message:
      "Hi ZESTORA team! We run a boutique cafe in Kochi and would love to stock Berry Fizz and Choco Berry Box.",
    status: "Unread",
    createdAt: "2026-11-29T16:20:00Z",
  },
  {
    id: "MSG-202",
    name: "Arjun Patel",
    email: "arjun.p@example.in",
    subject: "order",
    message:
      "Can I add a handwritten birthday note to my Choco Berry Box hamper order?",
    status: "Replied",
    createdAt: "2026-11-28T11:05:00Z",
  },
];

interface AdminState {
  products: Product[];
  orders: DemoOrder[];
  messages: DemoMessage[];
  toggleProductStock: (productId: string) => void;
  updateProductPrice: (productId: string, price: number) => void;
  addOrder: (input: {
    customerName: string;
    email: string;
    phone: string;
    city: string;
    state: string;
    cartItems: CartItem[];
    subtotal: number;
    shippingFee: number;
    total: number;
  }) => string;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addMessage: (input: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => void;
  updateMessageStatus: (messageId: string, status: MessageStatus) => void;
  resetDemoData: () => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      products: ALL_PRODUCTS,
      orders: INITIAL_ORDERS,
      messages: INITIAL_MESSAGES,

      toggleProductStock: (productId) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, inStock: !p.inStock } : p
          ),
        })),

      updateProductPrice: (productId, price) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, price: Math.max(1, price) } : p
          ),
        })),

      addOrder: (input) => {
        const orderNumber = `ZST-${1045 + get().orders.length}`;
        const newOrder: DemoOrder = {
          id: orderNumber,
          customerName: input.customerName,
          email: input.email,
          phone: input.phone,
          city: input.city,
          state: input.state,
          items: input.cartItems.map((i) => ({
            name: i.product.name,
            quantity: i.quantity,
            price: i.product.price,
          })),
          subtotal: input.subtotal,
          shippingFee: input.shippingFee,
          total: input.total,
          status: "Pending",
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ orders: [newOrder, ...state.orders] }));
        return orderNumber;
      },

      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status } : o
          ),
        })),

      addMessage: (input) => {
        const newMsg: DemoMessage = {
          id: `MSG-${203 + get().messages.length}`,
          name: input.name,
          email: input.email,
          subject: input.subject || "general",
          message: input.message,
          status: "Unread",
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ messages: [newMsg, ...state.messages] }));
      },

      updateMessageStatus: (messageId, status) =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === messageId ? { ...m, status } : m
          ),
        })),

      resetDemoData: () =>
        set({
          products: ALL_PRODUCTS,
          orders: INITIAL_ORDERS,
          messages: INITIAL_MESSAGES,
        }),
    }),
    {
      name: "zestora-admin-demo",
    }
  )
);
