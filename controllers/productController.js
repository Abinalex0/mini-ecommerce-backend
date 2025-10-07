const productService = require("../services/productService");

exports.getAllProducts = async (req, res) => {
  try {
   
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllProductById = async (req, res) => {
  try {
    console.log("hello");
    const { id } = req.params;
    console.log("Received id:", id);
    const product = await productService.getAllProductById(id);
    res.status(200).json(product);
    console.log(product);
    if (!product)
      return res.status(404).json({ message: "Products not found" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
