import express from 'express';
const router = express.Router();

import {
  createExp,
  deleteExp,
  getAllExps,
  updateExp,
  showStats,
  getSingleExp,
} from '../controllers/expsController.js';

router.route('/').post(createExp).get(getAllExps);
router.route('/stats').get(showStats);
router.route('/:id').delete(deleteExp).patch(updateExp).get(getSingleExp);
// router.route('/upload').post(uploadFile);

export default router;
