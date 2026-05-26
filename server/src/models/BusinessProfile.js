const { Schema, model } = require('mongoose');

const BusinessProfileSchema = new Schema({}, { timestamps: true, strict: false });

module.exports = model('BusinessProfile', BusinessProfileSchema);
