
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary-v2");
const cloudinary = require("./cloudConfig.js");

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "StayNest",
        allowed_formats: ["jpeg", "png", "jpg"]
    }
});

const upload = multer({ storage });

module.exports = upload;
