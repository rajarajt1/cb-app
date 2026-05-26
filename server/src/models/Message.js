const { Schema, model } = require('mongoose');

const MessageSchema = new Schema({}, { timestamps: true, strict: false });

module.exports = model('Message', MessageSchema);
