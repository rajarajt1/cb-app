const { Schema, model } = require('mongoose');

const CreatorProfileSchema = new Schema({}, { timestamps: true, strict: false });

module.exports = model('CreatorProfile', CreatorProfileSchema);
