export interface ICart {
  id?: number;
  userId: number;
  prodDetails: Map<number, number>;
  totalQty: number;
  totalPrice: number;
}
