export interface IOrder {
  orderId?: number;
  userId: number;
  productQuantityMap: Map<number, number>;
  totalAmount: number;
  orderStatus: string;
  orderDate?: Date;
}
