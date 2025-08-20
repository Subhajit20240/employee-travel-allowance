import express from 'express';
import {
  createRequest,
  getRequests,
  updateRequestStatus,
  deleteRequest
} from '../controllers/allowanceController.js';

const router = express.Router();
router.post('/', createRequest);
router.get('/', getRequests);
router.put('/:id/status', updateRequestStatus);
router.delete('/:id', deleteRequest);

export default router;
