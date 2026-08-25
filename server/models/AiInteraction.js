import mongoose from 'mongoose';

const aiInteractionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, trim: true, maxlength: 80, index: true },
  kind: { type: String, enum: ['chat', 'brief'], required: true },
  input: { type: String, required: true, trim: true, maxlength: 4000 },
  output: { type: mongoose.Schema.Types.Mixed, required: true },
  mode: { type: String, enum: ['openai', 'local'], required: true },
  model: { type: String, trim: true, maxlength: 80 },
}, { timestamps: true });

aiInteractionSchema.index({ createdAt: -1 });

export default mongoose.models.AiInteraction || mongoose.model('AiInteraction', aiInteractionSchema);
