import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  department: {
    type: String,
    required: [true, 'Department is required'],
    enum: ['Finance', 'HR', 'IT', 'Marketing', 'Operations', 'Sales']
  }
}, {
  timestamps: true
});

export default mongoose.model('User', userSchema);
