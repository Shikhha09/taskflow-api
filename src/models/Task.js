/**
 * Task Model
 * Mongoose schema and model for Task documents
 */

import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    text: {
        type: String,
        required: [true, 'Task text is required'],
        trim: true,
        minlength: [2, 'Task text must be at least 2 characters'],
        maxlength: [500, 'Task text cannot exceed 500 characters']
    },
    completed: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    lastModified: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: { 
        createdAt: 'createdAt', 
        updatedAt: 'lastModified' 
    },
    toJSON: {
        virtuals: true,
        transform: function(doc, ret) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
            return ret;
        }
    },
    toObject: {
        virtuals: true
    }
});

// Indexes for better query performance
taskSchema.index({ text: 'text' }); // Text search index
taskSchema.index({ completed: 1 }); // Index for filtering by completion status
taskSchema.index({ createdAt: -1 }); // Index for sorting by creation date
taskSchema.index({ completed: 1, createdAt: -1 }); // Compound index for filtered sorting

// Pre-save middleware to update lastModified
taskSchema.pre('save', function(next) {
    if (this.isModified() && !this.isNew) {
        this.lastModified = new Date();
    }
    next();
});

// Static method to find active tasks
taskSchema.statics.findActive = function() {
    return this.find({ completed: false });
};

// Static method to find completed tasks
taskSchema.statics.findCompleted = function() {
    return this.find({ completed: true });
};

// Instance method to mark as complete
taskSchema.methods.markComplete = function() {
    this.completed = true;
    this.lastModified = new Date();
    return this.save();
};

// Instance method to mark as incomplete
taskSchema.methods.markIncomplete = function() {
    this.completed = false;
    this.lastModified = new Date();
    return this.save();
};

const Task = mongoose.model('Task', taskSchema);

export default Task;

