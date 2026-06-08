export interface IProduct {
  id?: number;
  prodName: string;
  prodDesc: string;
  prodCat: string;
  make: string;
  availableQty: number;
  price: number;
  uom: string;
  prodRating?: number;
  imageURL?: string;
  dateOfManufacture?: Date;
}
