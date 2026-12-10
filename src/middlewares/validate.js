const { validationResult } = require('express-validator');

module.exports = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: {
        code: 'VALIDATION_FAILED',
        message: 'The request contains invalid fields.',
        details: errors.array().map((item) => ({
          field: item.path,
          message: item.msg,
        })),
      },
    });
  }

  next();
};