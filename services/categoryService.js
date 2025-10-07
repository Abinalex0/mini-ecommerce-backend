const categoryModel = require("../models/category");

exports.getAllCategories = async () => {
  return await categoryModel.find({}, { _id: 0, name: 1 });
};
