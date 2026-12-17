const errorHandler  = (err, req, res, next) => {
     if (err.code === "LIMIT_FILE_SIZE") {
        err.status = 400;
        err.message = "File is too large (max 1MB)";
    }
const status = err.status || (res.statusCode >= 400 ? res.statusCode : 500);
    res.status(status).json({
        error: err.message,
        type:"server error",
    });
}
export default errorHandler;