import mongoose from 'mongoose';
import { PictureSchema } from './Picture.js';

const ExperienceSchema = new mongoose.Schema({
  location: {
    type: String,
    required: [true, 'Please tell us where you went!'],
    maxlength: 50,
  },
  startDate: {
    type: Date,
    required: [true, 'Please tell us when you started this trip!'],
  },
  endDate: {
    type: Date,
    required: [true, 'Please tell us when you got back from this trip!'],
  },
  pictures: {
    type: [PictureSchema],
  },
  notablePlaces: {
    type: [String],
  },
  journalEntry: {
    type: String,
  },
  createdBy: {
    type: mongoose.Types.ObjectId,
    red: 'User',
    required: [true, 'Please provide user'],
  },
});

export default mongoose.model('Experience', ExperienceSchema);
