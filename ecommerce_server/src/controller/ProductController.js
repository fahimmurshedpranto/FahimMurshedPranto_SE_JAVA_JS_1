const {
  CreateProductService,
  GetProductsService,
  UpdateProductService,
  DeleteProductService,
  GetProductByIdService,
} = require("../service/ProductService");

const CreateProduct = async (req, res) => {
  const result = await CreateProductService(req, res);
  return res.status(201).json(result);
};

// Get All
const GetProducts = async (req, res) => {
  const result = await GetProductsService(req, res);
  return res.status(200).json(result);
};


// Get single product by ID
const GetProductById = async (req, res) => {
  const result = await GetProductByIdService(req);
  return res.status(200).json(result);
};

// Update
const UpdateProduct = async (req, res) => {
  const result = await UpdateProductService(req, res);
  return res.status(200).json(result);
};

// Delete
const DeleteProduct = async (req, res) => {
  const result = await DeleteProductService(req, res);
  return res.status(200).json(result);
};

module.exports = {
  CreateProduct,
  GetProducts,
  GetProductById,
  UpdateProduct,
  DeleteProduct,
};
