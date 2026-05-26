const { Schema, model } = require('mongoose');

const UserSchema = new Schema({}, { timestamps: true, strict: false });

module.exports = model('User', UserSchema);
