import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/authentication';
import { getUserById, createUser, updateUser, deleteUser, getAllUsers } from '../controllers/userController';

const router = express.Router();

// Middleware for request validation
const validateUser = [
    body('username').isString().isLength({ min: 3, max: 50 }).withMessage('Username must be between 3 and 50 characters.'),
    body('email').isEmail().withMessage('Must be a valid email.'),
    body('password').isString().isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.')
];

const validateUserId = [
    param('id').isInt().withMessage('User ID must be an integer.')
];

// Error handling middleware
const handleErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// GET all users
router.get('/', authenticateToken, async (req, res) => {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (error) {
        console.error('Error retrieving users:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// GET a specific user
router.get('/:id', authenticateToken, validateUserId, handleErrors, async (req, res) => {
    try {
        const userId = parseInt(req.params.id, 10);
        const user = await getUserById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error('Error retrieving user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// POST create a new user
router.post('/', validateUser, handleErrors, async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const newUser = await createUser(username, email, password);
        res.status(201).json(newUser);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// PUT update a specific user
router.put('/:id', authenticateToken, validateUserId, validateUser, handleErrors, async (req, res) => {
    try {
        const userId = parseInt(req.params.id, 10);
        const { username, email, password } = req.body;
        const updatedUser = await updateUser(userId, username, email, password);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updatedUser);
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// DELETE a specific user
router.delete('/:id', authenticateToken, validateUserId, handleErrors, async (req, res) => {
    try {
        const userId = parseInt(req.params.id, 10);
        const deleted = await deleteUser(userId);
        if (!deleted) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

export default router;
