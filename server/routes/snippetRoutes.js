import express from 'express';
import {
  getSnippets,
  getSnippetById,
  createSnippet,
  updateSnippet,
  deleteSnippet
} from '../controllers/snippetController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// protect middleware runs before every route handler here
router.get('/', protect, getSnippets);
router.get('/:id', protect, getSnippetById);
router.post('/', protect, createSnippet);
router.put('/:id', protect, updateSnippet);
router.delete('/:id', protect, deleteSnippet);

export default router;