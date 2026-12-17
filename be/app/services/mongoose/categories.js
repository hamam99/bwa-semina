const { StatusCodes } = require("http-status-codes");
const Categories = require("../../api/v1/categories/model");
const BadRequestError = require("../../errors/bad-request");
const NotFoundError = require("../../errors/not-found");
const { default: mongoose } = require("mongoose");

const getAllCategories = async () => {
  const result = await Categories.find({});
  return result;
};

const createCategories = async (req) => {
  const { name } = req.body;

  const check = await Categories.findOne({ name });

  if (check) {
    throw new BadRequestError("Category already exist");
  }

  const result = Categories.create({ name });

  return result;
};

const getOneCategories = async (req) => {
  const { id } = req.params;

  const isIdValid = mongoose.isValidObjectId(id);
  if (!isIdValid) {
    throw new BadRequestError("ID Not valid");
  }

  const result = await Categories.findOne({ _id: id });
  if (!result) {
    throw new BadRequestError("ID Not valid");
  }

  return result;
};

const updateCategories = async (req) => {
  const { id } = req.params;
  const { name } = req.body;

  const isIdValid = mongoose.isValidObjectId(id);
  if (!isIdValid) {
    throw new BadRequestError("ID Not valid");
  }

  if (!name) {
    throw new BadRequestError("Name is empty");
  }

  const isDataAvailable = await Categories.findOne({ _id: id });
  if (!isDataAvailable) {
    throw new BadRequestError("Data not found");
  }

  const result = await Categories.findByIdAndUpdate(
    id,
    { $set: { name: name } },
    { new: true, runValidators: true },
  );

  return result;
};

const deleteCategories = async (req) => {
  const { id } = req.params;

  const resulst = await Categories.findByIdAndDelete(id);

  return resulst;
};

module.exports = {
  getAllCategories,
  createCategories,
  getOneCategories,
  updateCategories,
  deleteCategories,
};
