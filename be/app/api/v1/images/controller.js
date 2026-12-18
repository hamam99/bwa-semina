const { StatusCodes } = require("http-status-codes");
const {
  generateUrlImage,
  createImages,
} = require("../../../services/mongoose/images");

const create = async (req, res, next) => {
  try {
    console.log(`images`, { req });
    const result = await createImages(req);

    res.status(StatusCodes.CREATED).json({
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { create };
