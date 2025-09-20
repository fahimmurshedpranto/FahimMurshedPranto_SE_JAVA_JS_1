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
import { useAddProductMutation } from "@/redux/features/product/products.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const addProductSchema = z.object({
  brand: z.string(),
  category: z.string(),
  price: z.string(),
  description: z.string(),
  stock: z.string(),
});

export function AddProduct({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [addProduct, { isLoading }] = useAddProductMutation(undefined);

  // 1. Define form
  const form = useForm<z.infer<typeof addProductSchema>>({
    resolver: zodResolver(addProductSchema),
    defaultValues: {
      brand: "",
      category: "",
      price: "",
      description: "",
      stock: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = async (values: z.infer<typeof addProductSchema>) => {
    const productData = {
      brand: values.brand,
      category: values.category,
      price: Number(values.price),
      description: values.description,
      stock: Number(values.stock),
    };

    // console.log("productData is", productData);
    // POST API calling will be here under tryCatch
    const toastId = toast.loading("Creating New Product...");
    try {
      const res = await addProduct(productData).unwrap();
      // console.log("product res", res);
      if (res.status === "success") {
        toast.success("Product Added", { id: toastId });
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
        <Button
          variant="outline"
          className="cursor-pointer bg-[var(--ring)] hover:bg-[var(--ring)] text-white hover:text-white"
        >
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Product</DialogTitle>
          <DialogDescription>
            Fillup the below information to add products
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <Form {...form}>
            <form
              id="add-product"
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
            <Button className="cursor-pointer" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button
            disabled={isLoading}
            className="cursor-pointer"
            form="add-product"
            type="submit"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Loader />
                Adding Product...
              </div>
            ) : (
              "Add Product"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
