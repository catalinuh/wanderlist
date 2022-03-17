import mongoose from 'mongoose';

export const PictureSchema = new mongoose.Schema({
  img: {
    type: String,
    default: 'placeholder.jpg',
  },
  caption: {
    type: String,
  },
});

export default mongoose.model('Picture', PictureSchema);
