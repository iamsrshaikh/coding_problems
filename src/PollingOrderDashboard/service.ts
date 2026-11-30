const API_URL = (skip: number = 0 , limit: number = 10) =>
  `https://dummyjson.com/carts?limit=${limit}&skip=${skip}`;

const ORDER_STATUS = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

interface Cart {
  id: number;
  userId: number;
  discountedTotal: number;
}

export const getOrders = async (skip?: number, limit?:number, signal?: AbortSignal) => {
  const response = await fetch(API_URL(skip , limit), { signal });

  if (!response.ok) {
    throw new Error("Error fetching orders!");
  }

  const data = await response.json();

  return {
    orders: data.carts.map((cart: Cart) => ({
      id: cart.id,
      userId: `Customer #${cart.userId}`,
      amount: cart.discountedTotal,
      status: ORDER_STATUS[cart.id % ORDER_STATUS.length],
    })),
    total: data.total,
    skip: data.skip,
    limit: data.limit,
  };
};
