/**
 * Task Routes
 * Defines all API endpoints for task operations
 */

import { Router } from 'express';
import {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    searchTasks,
    getPaginatedTasks
} from '../controllers/taskController.js';

const router = Router();

/**
 * @route   GET /api/tasks/search
 * @desc    Search tasks by text
 * @access  Public
 * NOTE: Must be before /:id route to avoid matching "search" as an ID
 */
router.get('/search', searchTasks);

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks (with optional pagination and filtering)
 * @access  Public
 */
router.get('/', getPaginatedTasks);

/**
 * @route   GET /api/tasks/:id
 * @desc    Get single task by ID
 * @access  Public
 */
router.get('/:id', getTaskById);

/**
 * @route   POST /api/tasks
 * @desc    Create new task
 * @access  Public
 */
router.post('/', createTask);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update existing task
 * @access  Public
 */
router.put('/:id', updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete task
 * @access  Public
 */
router.delete('/:id', deleteTask);

export default router;

