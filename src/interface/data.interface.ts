export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  description: string;
}
export interface CartItem extends Product {
  quantity: number;
}


export type  Category = Pick<Product, "id" | "name" | "image" | "price">;