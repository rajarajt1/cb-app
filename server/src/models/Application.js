const { Schema, model } = require('mongoose');

const ApplicationSchema = new Schema({}, { timestamps: true, strict: false });

module.exports = model('Application', ApplicationSchema);
