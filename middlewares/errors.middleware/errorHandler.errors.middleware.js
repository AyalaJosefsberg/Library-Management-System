const errorHandler  = (err, req, res, next) => {
const status = err.status || (res.statusCode >= 400 ? res.statusCode : 500);
    res.status(status).json({
        error: err.message,
        type:"server error",
    });
}
export default errorHandler;