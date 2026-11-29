
const roleMiddleware = (requiredRole) => {
    return (req, res, next) => {

        if (req.user.role !== requiredRole) {
            return res.status(403).json({
                message: "Access denied. You are not authorized."
            });
        }

        next();
    };
};

module.exports = roleMiddleware;
