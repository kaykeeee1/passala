import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authMiddleware } from '../middleware/auth.js';
const router = Router();
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user?.id },
            select: { id: true, name: true, email: true, createdAt: true },
        });
        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }
        return res.json({ user });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Erro ao buscar usuário.' });
    }
});
router.get('/', authMiddleware, async (_req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, name: true, email: true, createdAt: true },
        });
        return res.json({ users });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Erro ao listar usuários.' });
    }
});
export default router;
