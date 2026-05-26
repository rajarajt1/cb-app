const catchAsync = require('../utils/catchAsync');

const placeholder = catchAsync(async (req, res) => {
  res.status(200).json({ message: 'uploadController placeholder' });
});

module.exports = {
  placeholder,
};
