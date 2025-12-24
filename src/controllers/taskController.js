/**
 * Task Controller
 * Handles all business logic for task operations
 */

import { findTaskIndex, validateTaskData } from '../utils/taskUtils.js';

// In-memory data store (temporary - will be replaced with database)
let tasks = [];
let currentId = 1;

/**
 * Get all tasks
 * GET /api/tasks
 */
export const getTasks = (req, res) => {
    try {
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve tasks',
            message: error.message
        });
    }
};

/**
 * Get single task by ID
 * GET /api/tasks/:id
 */
export const getTaskById = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid task ID'
            });
        }
        
        const taskIndex = findTaskIndex(tasks, id);
        
        if (taskIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: tasks[taskIndex]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve task',
            message: error.message
        });
    }
};

/**
 * Create new task
 * POST /api/tasks
 */
export const createTask = (req, res) => {
    try {
        const { text } = req.body;
        
        // Validation
        const validation = validateTaskData({ text });
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                error: validation.error
            });
        }
        
        // Create new task
        const newTask = {
            id: currentId++,
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        tasks.push(newTask);
        
        res.status(201).json({
            success: true,
            data: newTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to create task',
            message: error.message
        });
    }
};

/**
 * Update existing task
 * PUT /api/tasks/:id
 */
export const updateTask = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid task ID'
            });
        }
        
        const taskIndex = findTaskIndex(tasks, id);
        
        if (taskIndex === -1) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }
        
        const { text, completed } = req.body;
        
        // Validate if text is provided
        if (text !== undefined) {
            const validation = validateTaskData({ text });
            if (!validation.isValid) {
                return res.status(400).json({
                    success: false,
                    error: validation.error
                });
            }
        }
        
        // Update task
        const updatedTask = {
            ...tasks[taskIndex],
            ...(text !== undefined && { text: text.trim() }),
            ...(completed !== undefined && { completed: Boolean(completed) }),
            updatedAt: new Date().toISOString()
        };
        
        tasks[taskIndex] = updatedTask;
        
        res.status(200).json({
            success: true,
            data: updatedTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to update task',
            message: error.message
        });
    }
};

/**
 * Delete task
 * DELETE /api/tasks/:id
 */
export const deleteTask = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        
        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid task ID'
            });
        }
        
        const initialLength = tasks.length;
        tasks = tasks.filter(task => task.id !== id);
        
        if (tasks.length === initialLength) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }
        
        res.status(204).end();
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to delete task',
            message: error.message
        });
    }
};

