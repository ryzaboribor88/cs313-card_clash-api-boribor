
const { Router } = require('express');
const router = Router();

const sessionController = require('../controllers/session.controller');
const playerController = require('../controllers/player.controller');
const validate = require('../middlewares/validate');
const requireUser = require('../middlewares/require-user');
const {
  createSessionRules,
  codeRules,
  statusRules,
  joinRules,
} = require('../validators/session.validator');

router.post('/', createSessionRules, validate, sessionController.create);
router.get('/:code', codeRules, validate, sessionController.get);
router.patch('/:code', codeRules, statusRules, validate, sessionController.updateStatus);
router.post('/:code/players', codeRules, joinRules, validate, playerController.join);
router.get('/:code/players', codeRules, validate, playerController.list);

module.exports = router;
