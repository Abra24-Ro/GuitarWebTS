import { ProductItem } from "./ProductItem";
import { products } from "../../data/products.data";

export const Products = () => {
  return (
    <>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </>
  );
};
