const multer = require("multer");
const path = require("path");

// =========================
// STORAGE
// =========================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/");

    },

    filename: (req, file, cb) => {

        const extension = path.extname(
            file.originalname
        ).toLowerCase();

        cb(
            null,
            `${Date.now()}${extension}`
        );

    }

});


// =========================
// FILE FILTER
// =========================

const fileFilter = (req, file, cb) => {

    const allowedTypes = [

        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp"

    ];


    if (allowedTypes.includes(file.mimetype)) {

        cb(null, true);

    } else {

        cb(
            new Error(
                "Invalid file type. Only JPG, JPEG, PNG, and WEBP images are allowed."
            ),
            false
        );

    }

};


// =========================
// MULTER CONFIGURATION
// =========================

const upload = multer({

    storage,

    fileFilter,

    limits: {

        // Maximum file size = 2 MB
        fileSize: 2 * 1024 * 1024

    }

});


module.exports = upload;