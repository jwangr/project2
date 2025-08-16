export default function errorHandler(err, req, res, next) {
    const statusCode = err.statusCode || 500;
    const error = {
        message: err.message || "Internal server error",
        statusCode
    }
    console.log(error)
    res.status(statusCode).json(error);
}