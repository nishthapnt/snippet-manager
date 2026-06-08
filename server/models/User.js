import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true           // removes accidental spaces around the name
  },
  email: {
    type: String,
    required: true,
    unique: true,        // no two users with same email
    lowercase: true      // stores as lowercase always
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  }
}, {
  timestamps: true       // auto-adds createdAt and updatedAt fields
});

export default mongoose.model('User', userSchema);