const Product = require("./domain/entities/Product");
const ProductService = require("./domain/services/ProductService");
const ProductRepository = require("./infrastructure/repositories/ProductRepository");
const ProductController = require("./interfaces/controllers/ProductController");

const database = {
  products: [],
};

const categoryValidator = (category) => {
  const acceptedCategories = ["gaming", "sports", "home"];
  return acceptedCategories.includes(category);
};

const productRepository = new ProductRepository(database);

const productoService = new ProductService(
  productRepository,
  categoryValidator
);

const productController = new ProductController(productoService);


productController.createProduct()
