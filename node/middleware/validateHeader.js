const headerValidator = (req, res, next) => {
    const key = req.headers['key'];
    const value = req.headers['value'];

    if (key === 'jithin' && value === '123') {
        return next(); // allow
    }

    return res.status(403).json({
        error: "Access denied - invalid headers"
    });
};
