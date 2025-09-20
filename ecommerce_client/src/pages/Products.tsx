import { AddProduct } from "@/components/Modules/Products/AddProduct";
import ShowAllProducts from "@/components/Modules/Products/ShowAllProducts";

const Products = () => {
  return (
    <div className="space-y-4">
      <AddProduct>Add Product</AddProduct>
      <ShowAllProducts />
    </div>
  );
};

export default Products;
