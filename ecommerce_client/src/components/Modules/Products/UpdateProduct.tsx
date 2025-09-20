/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useGetSingleProductQuery,
  useUpdateProductMutation,
} from "@/redux/features/product/products.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const updateProductSchema = z.object({
  brand: z.string(),
  category: z.string(),
  price: z.string(),
  description: z.string(),
  stock: z.string(),
});

export function UpdateProduct({
  children,
  productId,
}: {
  children: ReactNode;
  productId: string | number;
}) {
  const [open, setOpen] = useState(false);
  const [updateProduct] = useUpdateProductMutation();
  const { data } = useGetSingleProductQuery({ id: productId });
  // console.log("data is", data?.brand);
  // console.log("productId is", productId);
  // 1. Define form
  const form = useForm<z.infer<typeof updateProductSchema>>({
    resolver: zodResolver(updateProductSchema),
    defaultValues: {
      brand: "",
      category: "",
      price: "",
      description: "",
      stock: "",
    },
  });

  useEffect(() => {
    if (data) {
      form.reset({
        brand: data.brand,
        category: data.category,
        price: String(data.price),
        description: data.description,
        stock: String(data.stock),
      });
    }
  }, [data, form]);

  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof updateProductSchema>) => {
    const productinfo = {
      brand: values.brand,
      category: values.category,
      price: Number(values.price),
      description: values.description,
      stock: Number(values.stock),
    };

    // console.log("productData is", productinfo);

    // PUT API calling will be here under tryCatch
    const toastId = toast.loading("Updating Product...");
    try {
      const res = await updateProduct({
        id: productId,
        productinfo,
      }).unwrap();
      // console.log("product res", res);
      if (res.status === "success") {
        toast.success("Product Updated", { id: toastId });
        form.reset();
      }
      setOpen(false);
    } catch (error: any) {
      console.log(error);
      toast.error(error?.data?.message, { id: toastId });
      setOpen(true);
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="cursor-pointer">
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Product</DialogTitle>
          <DialogDescription>
            Change the below information to update products
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <Form {...form}>
            <form
              id="update-product"
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="brand"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Brand</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="brand name"
                        type="text"
                        title="Brand"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Choose Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="RAM">RAM</SelectItem>
                            <SelectItem value="MOTHERBOARD">
                              MOTHERBOARD
                            </SelectItem>
                            <SelectItem value="GRAPHICS CARD">
                              GRAPHICS CARD
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="1500"
                        type="text"
                        title="price"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="stock"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>Stock</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="100"
                        type="text"
                        title="stock"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Type your message here."
                        id="message"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" className="cursor-pointer">
              Cancel
            </Button>
          </DialogClose>
          <Button
            form="update-product"
            className="cursor-pointer"
            type="submit"
          >
            Update Product
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
