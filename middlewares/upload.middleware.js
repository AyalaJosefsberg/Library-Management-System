import multer from "multer";
import path from "path";

//קובע איפה ואיך הקובץ נשמר
export const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null,"public/images");
    },
    filename: function (req, file, cb) {
        const ext=path.extname(file.originalname);
        cb(null, file.fieldname + "-" + Date.now() + ext);
    }
});
//מחליט אילו קבצים מותר לקבל
export const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        const err = new Error("Only image files are allowed!");
        err.status = 400;
        cb(err, false);
    }
};
export const upload = multer({ storage: storage, fileFilter: fileFilter ,
    limits: { fileSize: 1024 * 1024 }
});