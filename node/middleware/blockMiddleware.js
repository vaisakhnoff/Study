const blockDomainMiddleware = (req, res, next) => {

    const blockedDomain = "badwebsite.com";

    const origin = req.headers.origin || '';
    const host = req.headers.host || '';

    if (origin.includes(blockedDomain) || host.includes(blockedDomain)) {
        return res.status(403).json({
            error: "Access blocked from this domain"
        });
    }

    next();
};