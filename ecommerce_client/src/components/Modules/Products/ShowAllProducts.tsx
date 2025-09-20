/* eslint-disable @typescript-eslint/no-explicit-any */
import UpdateIcon from "@/assets/Icons/UpdateIcon";
import Confirmation from "@/components/shared/Confirmation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash } from "lucide-react";
import { UpdateProduct } from "./UpdateProduct";
import {
  useDeleteProductMutation,
  useGetProductsQuery,
} from "@/redux/features/product/products.api";
import LoaddingSpinner from "@/components/shared/LoaddingSpinner";
import { toast } from "sonner";

const tableHead = [
  { title: "Brand" },
  { title: "Category" },
  { title: "Price" },
  { title: "Stock" },
  { title: "Action" },
];

export interface ITableData {
  _id: number;
  brand: string;
  category: string;
  price: number;
  stock: number;
}

const ShowAllProducts = () => {
  const { data: productData, isLoading: productLoading } =
    useGetProductsQuery(undefined);
  const [deleteProduct] = useDeleteProductMutation();

  if (productLoading) {
    return <LoaddingSpinner />;
  }

  // console.log("productData is", productData);
  const handleDelete = async (id: number) => {
    // console.log("Delete Request", id);
    const toastId = toast.loading("Removing...");

    try {
      const res = await deleteProduct(id).unwrap();
      if (res.status === "success") {
        toast.success("Product Removed Successfully", { id: toastId });
      } else {
        toast.error("Failed to remove product", { id: toastId });
      }
    } catch (error: any) {
      console.error("Delete Error:", error);
      toast.error(error?.data?.message, { id: toastId });
    }
  };

  return (
    <div className="max-h-[400px] overflow-y-auto rounded-md">
      <Table className="w-full border-separate border-spacing-y-2">
        <TableHeader>
          <TableRow className="bg-[var(--ring)] hover:bg-[var(--ring)] rounded-md overflow-hidden">
            {tableHead.map((header, index) => (
              <TableHead
                key={index}
                className={`px-4 py-3 text-sm font-semibold text-white ${
                  index === 0 ? "rounded-l-lg" : ""
                } ${index === tableHead.length - 1 ? "rounded-r-lg" : ""}`}
              >
                {header.title}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {productData?.map((data: ITableData) => {
            const { _id, brand, category, price, stock } = data;

            return (
              <TableRow
                key={brand}
                className={`rounded-md overflow-hidden shadow-sm`}
              >
                <TableCell className="rounded-l-lg px-4 py-3 text-[#2C3E50]">
                  {brand}
                </TableCell>
                <TableCell className={`px-4 py-3`}>{category}</TableCell>
                <TableCell className={`px-4 py-3`}>{price}</TableCell>
                <TableCell className={`px-4 py-3`}>{stock}</TableCell>
                <TableCell className={`px-4 py-3 cursor-pointer `}>
                  <div className="flex items-center gap-x-4">
                    <UpdateProduct productId={_id}>
                      <UpdateIcon />
                    </UpdateProduct>
                    <Confirmation
                      onConfirm={() => handleDelete(_id)}
                      text="You won't be able to revert this!"
                    >
                      <Trash color="red" size={18} />
                    </Confirmation>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default ShowAllProducts;
