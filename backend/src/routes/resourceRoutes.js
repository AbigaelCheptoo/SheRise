const express = require('express');
const routerRes = express.Router();
const resourceCtrl = require('../controllers/resourceController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');


routerRes.get('/', resourceCtrl.listResources);
routerRes.get('/:id', resourceCtrl.getResource);
routerRes.post('/', authenticate, authorizeRoles('admin','mentor'), resourceCtrl.createResource);
routerRes.put('/:id', authenticate, authorizeRoles('admin','mentor'), resourceCtrl.updateResource);
routerRes.delete('/:id', authenticate, authorizeRoles('admin'), resourceCtrl.deleteResource);
app.use('/api/resources', routerRes);


module.exports = routerRes;