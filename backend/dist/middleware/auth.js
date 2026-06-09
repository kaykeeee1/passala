import jwt from 'jsonwebtoken';
export function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token de acesso ausente.' });
    }
    const token = header.split(' ')[1];
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({ message: 'JWT_SECRET não configurado.' });
    }
    try {
        const decoded = jwt.verify(token, secret);
        req.user = decoded;
        return next();
    }
    catch {
        return res.status(401).json({ message: 'Token inválido ou expirado.' });
    }
}
