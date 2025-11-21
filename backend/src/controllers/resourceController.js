const Resource = require('../models/Resource');


exports.createResource = async (req, res, next) => {
try {
const { title, description, tags, type, url, locale } = req.body;
const resource = new Resource({ title, description, tags, type, url, locale, createdBy: req.user.id });
await resource.save();
res.status(201).json(resource);
} catch (err) { next(err); }
};


exports.listResources = async (req, res, next) => {
try {
const q = req.query.q || '';
const tags = (req.query.tags || '').split(',').filter(Boolean);
const filter = q ? { $text: { $search: q } } : {};
if (tags.length) filter.tags = { $in: tags };
const results = await Resource.find(filter).sort({ createdAt: -1 }).limit(50);
res.json(results);
} catch (err) { next(err); }
};


exports.getResource = async (req, res, next) => {
try {
const resource = await Resource.findById(req.params.id);
if (!resource) return res.status(404).json({ message: 'Not found' });
resource.views += 1;
await resource.save();
res.json(resource);
} catch (err) { next(err); }
};


exports.updateResource = async (req, res, next) => {
try {
const resource = await Resource.findById(req.params.id);
if (!resource) return res.status(404).json({ message: 'Not found' });
Object.assign(resource, req.body);
await resource.save();
res.json(resource);
} catch (err) { next(err); }
};


exports.deleteResource = async (req, res, next) => {
try {
await Resource.findByIdAndDelete(req.params.id);
res.json({ message: 'Deleted' });
} catch (err) { next(err); }
};