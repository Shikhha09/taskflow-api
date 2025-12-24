/**
 * Task Utility Functions
 * Helper functions for task operations
 */

/**
 * Find task index by ID
 * @param {Array} tasks - Array of tasks
 * @param {number} id - Task ID to find
 * @returns {number} Index of task or -1 if not found
 */
export const findTaskIndex = (tasks, id) => {
    return tasks.findIndex(task => task.id === id);
};

/**
 * Validate task data
 * @param {Object} data - Task data to validate
 * @returns {Object} Validation result with isValid and error message
 */
export const validateTaskData = (data) => {
    const { text } = data;
    
    // Check if text exists
    if (text === undefined || text === null) {
        return {
            isValid: false,
            error: 'Task text is required'
        };
    }
    
    // Check if text is a string
    if (typeof text !== 'string') {
        return {
            isValid: false,
            error: 'Task text must be a string'
        };
    }
    
    // Check if text is not empty after trimming
    const trimmedText = text.trim();
    if (trimmedText === '') {
        return {
            isValid: false,
            error: 'Task text cannot be empty'
        };
    }
    
    // Check minimum length
    if (trimmedText.length < 2) {
        return {
            isValid: false,
            error: 'Task text must be at least 2 characters long'
        };
    }
    
    // Check maximum length
    if (trimmedText.length > 500) {
        return {
            isValid: false,
            error: 'Task text cannot exceed 500 characters'
        };
    }
    
    return {
        isValid: true,
        error: null
    };
};

/**
 * Sanitize task text (prevent XSS)
 * @param {string} text - Text to sanitize
 * @returns {string} Sanitized text
 */
export const sanitizeText = (text) => {
    if (typeof text !== 'string') return '';
    
    return text
        .replace(/[&<>"']/g, (tag) => {
            const entities = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            };
            return entities[tag] || tag;
        })
        .trim();
};

