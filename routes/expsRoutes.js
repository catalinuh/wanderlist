import express from 'express';
const router = express.Router();

import {
  createExp,
  deleteExp,
  getAllExps,
  updateExp,
  showStats,
} from '../controllers/expsController.js';

router.route('/').post(createExp).get(getAllExps);
router.route('/stats').get(showStats);
router.route('/:id').delete(deleteExp).patch(updateExp);
// router.route('/upload').post(uploadFile);

export default router;
