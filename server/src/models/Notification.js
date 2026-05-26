const { Schema, model } = require('mongoose');

const NotificationSchema = new Schema({}, { timestamps: true, strict: false });

module.exports = model('Notification', NotificationSchema);
