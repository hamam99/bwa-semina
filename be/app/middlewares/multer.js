const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, `public/images/`);
  },
  filename: (req, file, cb) => {
    cb(null, Math.floor(Math.random() * 999999) + "-" + file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  const supportedFileTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (supportedFileTypes.includes(file.mimetype)) {
    cb(null, true);
    return;
  }

  cb(
    {
      message: "Unsupported file. Only support jpg, jpeg and png",
    },
    false,
  );
};

const uploadMiddleWare = multer({
  storage,
  limits: {
    fileSize: 3 * 1024 * 1024,
  },
  fileFilter: fileFilter,
});

module.exports = uploadMiddleWare;
