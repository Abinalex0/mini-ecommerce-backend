const productsModel = require("../models/product");

exports.getAllProducts = async () => {
  return await productsModel.find(
    {},
   
    { _id: 0, id: 1, name: 1, price: 1, image: 1 }
  );
};

exports.getAllProductById = async (id) => {
  return await productsModel.find(
    { id },
    { _id: 0, id: 1, name: 1, description: 1, price: 1, stock: 1 }
  );
};
``;
