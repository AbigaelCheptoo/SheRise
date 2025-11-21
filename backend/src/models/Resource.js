const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const resourceSchema = new Schema({
    title: {
        type: String,
        required: true,
    },

    description: {
        type: String,
    },

    tags: [
        {
            type: String,
        }
    ],

    type: {
        type: String,
        enum: ['article', 'pdf', 'video', 'link'],
        default: 'article',
    },

    url: {
        type: String,
    },

    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
    },

    locale: {
        type: String,
        default: 'en',
    },

    views: {
        type: Number,
        default: 0,
    }
}, { timestamps: true });


resourceSchema.index({ title: 'text', description: 'text', tags: 'text' });

const Resource = mongoose.model('Resource', resourceSchema);
module.exports = Resource;
