const mongoose = require('mongoose');

const grievanceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  explanation: {
    type: String,
    required: [true, 'Explanation is required'],
    trim: true,
    maxlength: [1000, 'Explanation cannot exceed 1000 characters']
  },
  mood: {
    type: String,
    required: [true, 'Mood is required'],
    enum: {
      values: ['angry', 'frustrated', 'sad', 'disappointed', 'hurt', 'confused', 'annoyed', 'upset', 'other'],
      message: '{VALUE} is not a valid mood'
    }
  },
  solution: {
    type: String,
    required: [true, 'Solution is required'],
    trim: true,
    maxlength: [500, 'Solution cannot exceed 500 characters']
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['unresolved', 'resolved'],
    default: 'unresolved'
  },
  dateCreated: {
    type: Date,
    default: Date.now
  },
  dateUpdated: {
    type: Date,
    default: Date.now
  },

}, {
  timestamps: true
});

// Update the dateUpdated field before saving
grievanceSchema.pre('save', function(next) {
  if (this.isModified() && !this.isNew) {
    this.dateUpdated = Date.now();
  }
  next();
});

// If status is changed to resolved, set resolvedDate
// grievanceSchema.pre('save', function(next) {
//   if (this.isModified('status') && this.status === 'resolved' && !this.resolvedDate) {
//     this.resolvedDate = Date.now();
//   }
//   next();
// });

const Grievance = mongoose.model('Grievance', grievanceSchema);

module.exports = Grievance;
