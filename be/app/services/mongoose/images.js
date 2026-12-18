const Images = require("../../api/v1/images/model");

const generateUrlImage = async (req) => {
  const result = `uploads/${req.file.filename}`;

  return result;
};

const createImages = async (req) => {
  const fileName = req.file.filename;
  const result = await Images.create({
    name: fileName ? `uploads/${fileName}` : "uploads/avatar/default.jpeg",
  });

  return result;
};

module.exports = { createImages, generateUrlImage };
