const errorHandler  = (err, req, res, next) => {
    let status = res.statusCode||500;
    res.status(status).json({
        error: err.message,
        type:"server error",
    });
}
export default errorHandler;