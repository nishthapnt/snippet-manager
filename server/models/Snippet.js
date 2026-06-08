import mongoose from 'mongoose';

const snippetSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  language: {
    type: String,
    required: true,
    default: 'javascript'
  },
  tags: {
    type: [String],    // array of strings
    default: []
  },
  content: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,   // links to a User document
    ref: 'User',                             // tells Mongoose which model to reference
    required: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Snippet', snippetSchema);