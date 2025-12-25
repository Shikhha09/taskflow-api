/**
 * Task Controller
 * Handles all business logic for task operations using MongoDB
 */

import Task from '../models/Task.js';

/**
 * Handle database errors
 * @param {Object} res - Express response object
 * @param {Error} error - Error object
 */
const handleDBError = (res, error) => {
    console.error('Database Error:', error);
    
    if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map(err => err.message);
        return res.status(400).json({
            success: false,
            error: messages.join(', ')
        });
    }
    
    if (error.name === 'CastError') {
        return res.status(400).json({
            success: false,
            error: 'Invalid task ID format'
        });
    }
    
    res.status(500).json({
        success: false,
        error: 'Database operation failed',
        message: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
};

/**
 * Get all tasks
 * GET /api/tasks
 */
export const getTasks = async (req, res) => {
    try {
        const { completed, sort = '-createdAt' } = req.query;
        
        // Build query
        const query = {};
        if (completed !== undefined) {
            query.completed = completed === 'true';
        }
        
        // Execute query with sorting
        const tasks = await Task.find(query)
            .sort(sort)
            .lean();
        
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        handleDBError(res, error);
    }
};

/**
 * Get single task by ID
 * GET /api/tasks/:id
 */
export const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        
        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        handleDBError(res, error);
    }
};

/**
 * Create new task
 * POST /api/tasks
 */
export const createTask = async (req, res) => {
    try {
        const { text } = req.body;
        
        // Validation is handled by Mongoose schema
        const task = new Task({ text });
        const savedTask = await task.save();
        
        res.status(201).json({
            success: true,
            data: savedTask
        });
    } catch (error) {
        handleDBError(res, error);
    }
};

/**
 * Update existing task
 * PUT /api/tasks/:id
 */
export const updateTask = async (req, res) => {
    try {
        const { text, completed } = req.body;
        const updateData = {};
        
        // Only include fields that are provided
        if (text !== undefined) {
            updateData.text = text;
        }
        if (completed !== undefined) {
            updateData.completed = completed;
        }
        
        // Update task with validators
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updateData,
            { 
                new: true, // Return updated document
                runValidators: true // Run schema validators
            }
        );
        
        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        handleDBError(res, error);
    }
};

/**
 * Delete task
 * DELETE /api/tasks/:id
 */
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        
        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }
        
        res.status(204).end();
    } catch (error) {
        handleDBError(res, error);
    }
};

/**
 * Search tasks by text (bonus feature)
 * GET /api/tasks/search?q=query
 */
export const searchTasks = async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q || q.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'Search query is required'
            });
        }
        
        // Text search using MongoDB text index
        const tasks = await Task.find(
            { $text: { $search: q } },
            { score: { $meta: 'textScore' } }
        )
        .sort({ score: { $meta: 'textScore' } })
        .limit(50);
        
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        // If text index doesn't exist, fall back to regex search
        if (error.message.includes('text index')) {
            try {
                const tasks = await Task.find({
                    text: { $regex: req.query.q, $options: 'i' }
                }).limit(50);
                
                return res.status(200).json({
                    success: true,
                    count: tasks.length,
                    data: tasks
                });
            } catch (fallbackError) {
                handleDBError(res, fallbackError);
            }
        } else {
            handleDBError(res, error);
        }
    }
};

/**
 * Get paginated tasks (bonus feature)
 * GET /api/tasks?page=1&limit=10
 */
export const getPaginatedTasks = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        
        // Build query
        const query = {};
        if (req.query.completed !== undefined) {
            query.completed = req.query.completed === 'true';
        }
        
        // Execute parallel queries for tasks and count
        const [tasks, totalCount] = await Promise.all([
            Task.find(query)
                .sort('-createdAt')
                .skip(skip)
                .limit(limit)
                .lean(),
            Task.countDocuments(query)
        ]);
        
        const totalPages = Math.ceil(totalCount / limit);
        
        res.status(200).json({
            success: true,
            data: tasks,
            pagination: {
                currentPage: page,
                totalPages,
                totalCount,
                limit,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            }
        });
    } catch (error) {
        handleDBError(res, error);
    }
};

