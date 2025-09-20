const ProductModel = require("../model/ProductModel");

// Create Product
const CreateProductService = async (req, res) => {
  try {
    const { brand, category, price, description, stock } = req.body;

    if (!brand || !category || !price || !description || !stock) {
      return { status: "fail", message: "All fields are required" };
    }

    const product = new ProductModel({
      brand,
      category,
      price,
      description,
      stock,
    });
    await product.save();

    return { status: "success", data: product };
  } catch (error) {
    return { status: "fail", message: error.message };
  }
};

// Get All Products
const GetProductsService = async () => {
  try {
    const products = await ProductModel.find();
    return { status: "success", data: products };
  } catch (error) {
    return { status: "fail", message: error.message };
  }
};

// Get single product by ID
const GetProductByIdService = async (req) => {
  try {
    const { id } = req.params;
    const product = await ProductModel.findById(id);

    if (!product) {
      return { status: "fail", message: "Product not found" };
    }

    return { status: "success", data: product };
  } catch (error) {
    return { status: "fail", data: error.message };
  }
};

// Update Product
const UpdateProductService = async (req) => {
  try {
    const { id } = req.params;
    const updatedProduct = await ProductModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      return { status: "fail", message: "Product not found" };
    }

    return { status: "success", data: updatedProduct };
  } catch (error) {
    return { status: "fail", message: error.message };
  }
};

// Delete Product
const DeleteProductService = async (req) => {
  try {
    const { id } = req.params;
    const deletedProduct = await ProductModel.findByIdAndDelete(id);

    if (!deletedProduct) {
      return { status: "fail", message: "Product not found" };
    }

    return { status: "success", message: "Product deleted successfully" };
  } catch (error) {
    return { status: "fail", message: error.message };
  }
};

module.exports = {
  CreateProductService,
  GetProductsService,
  GetProductByIdService,
  UpdateProductService,
  DeleteProductService,
};
