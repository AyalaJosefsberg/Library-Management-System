const createBlockMiddleware = (rules) => {
    return (req, res, next) => {
        const now = req.currentDate;
        const day = now.getDay();
        const hour = now.getHours();

        const isBlocked = rules.some(
            (rule) => rule.day === day && hour >= rule.from && hour < rule.to
        );

        if (isBlocked)
            return res.status(403).json({ message: "The site is closed on Shabbat." });

        next();
    };
};

export default createBlockMiddleware;