import jwt from "jsonwebtoken";

export const checkAuth = (req, res, next) => {
    const header = req.headers.authorization;
    const token = header && header.startsWith("Bearer") ? header.split(" ")[1] : null;
    if (!token) {
        const err = new Error("No token provided");
        err.status = 401;
        return next(err);
    }
    try{
        const user=jwt.verify(token,process.env.JWT_SECRET);
        req.user=user;
        next();
    }
    catch(err){
        err.status=401;
        return next(err);
    }
}

export const checkAdmin = (req, res, next) => {
     if (!req.user) {           
        const err = new Error("Authentication required");
        err.status = 401;
        return next(err);
    }
    if (req.user.role !== "admin") {
        const err = new Error("Admin permission required");
        err.status = 403;
        return next(err);
    }
    next();
}
export const checkSelfOrAdmin = (req, res, next) => {
    if (!req.user) {
        const err = new Error("Authentication required");
        err.status = 401;
        return next(err);
    }
    if (req.user.role === "admin" || req.user.id === req.params.id) {
        next();
    } else {
        const err = new Error("Insufficient permissions");
        err.status = 403;
        return next(err);
    }
}   

