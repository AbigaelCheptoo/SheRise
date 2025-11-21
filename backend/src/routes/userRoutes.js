





const express5 = require('express');
const routerUser = express5.Router();
const User = require('../models/User');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');


// GET current user
routerUser.get('/me', authenticate, async (req, res) => {
const user = await User.findById(req.user.id).select('-passwordHash');
res.json(user);
});


// admin: list users
routerUser.get('/', authenticate, authorizeRoles('admin'), async (req, res) => {
const users = await User.find().select('-passwordHash').limit(200);
res.json(users);
});


module.exports = routerUser;