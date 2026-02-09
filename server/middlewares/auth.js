import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
    const { token } = req.headers;

    // IF NO TOKEN: Don't block them! Just mark them as a guest.
    if (!token) {
        req.body.userId = null; 
        return next(); 
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = token_decode.id;
        next();
    } catch (error) {
        // If token is invalid/expired, we also treat them as a guest
        req.body.userId = null;
        next();
    }
};

export default authUser;