import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
  projectType: { type: String, required: true, trim: true, maxlength: 80 },
  budget: { type: String, trim: true, maxlength: 60, default: 'Not specified' },
  message: { type: String, required: true, trim: true, maxlength: 3000 },
  source: { type: String, trim: true, maxlength: 80, default: 'portfolio' },
  status: { type: String, enum: ['new', 'read', 'replied', 'archived'], default: 'new' },
  metadata: {
    userAgent: { type: String, maxlength: 500 },
    ipHash: { type: String, maxlength: 120 },
  },
}, { timestamps: true });

inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ email: 1, createdAt: -1 });

export default mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
