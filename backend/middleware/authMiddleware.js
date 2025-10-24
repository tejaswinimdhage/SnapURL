import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    // Get token from the header
    const token = req.header("x-auth-token");
    const JWT_SECRET = process.env.JWT_SECRET || "yourDefaultSecretKey123";
    // console.log("tokebnn", token)
    console.log("JWT_SECRET", JWT_SECRET)
    // Check if no token
    if (!token) {
        return res.status(401).json({ error: "No token, authorization denied" });
    }

    // Verify token
    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ error: "Token is not valid", message: err.message });
    }
};

export default authMiddleware;

