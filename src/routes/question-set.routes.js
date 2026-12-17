
const { Router } = require('express');
const controller = require('../controllers/question-set.controller');
const uploadCover = require('../middlewares/upload-cover');
const rules = require('../validators/question-set.validator');
const listRules = require('../validators/list.validator');
const validate = require('../middlewares/validate');
const requireUser = require('../middlewares/require-user');

const router = Router();

router.use(requireUser('HOST', 'ADMIN'));

router.get(
  '/',
  listRules.pageRules,
  listRules.sortRules(['id', 'title', 'subject', 'created_at']),
  validate,
  controller.list
);

router.post('/', rules.createRules, validate, controller.create);
router.post('/:id/cover', rules.idParam, validate, uploadCover, controller.uploadCover);
router.get('/:id', rules.idParam, validate, controller.get);
router.patch('/:id', rules.updateRules, validate, controller.update);
router.delete('/:id', rules.idParam, validate, controller.remove);
module.exports = router;
