const { Prescription, AIAnalysis } = require('../config/mongodb');
const { validatePrescription } = require('../services/aiClient');

exports.createPrescription = async (req, res, next) => {
  try {
    const body = req.body || {};
    const payload = {
      patient_id: body.patient_id || req.user.userId,
      doctor_id: body.doctor_id || req.user.userId,
      prescription_date: body.prescription_date,
      diagnosis: body.diagnosis,
      medications: body.medications || [],
      instructions: body.instructions,
      follow_up_date: body.follow_up_date,
      status: body.status,
      is_digital_signature: !!body.is_digital_signature,
      signature_timestamp: body.signature_timestamp
    };
    const created = await Prescription.create(payload);
    try {
      const ai = await validatePrescription(created.toObject());
      const aiData = ai.ai || {};
      await AIAnalysis.create({
        prescription_id: created._id,
        model_type: 'comprehensive',
        analysis_result: ai,
        confidence_score: aiData.confidence || 0.85,
        warnings: aiData.warnings || [],
        recommendations: [],
        processing_time_ms: 0,
        model_version: aiData.model || 'stub',
      });
    } catch (e) {
      // AI is optional; proceed without blocking
      // eslint-disable-next-line no-console
      console.warn('AI analysis failed:', e.message);
    }
    return res.status(201).json({ success: true, data: created });
  } catch (err) { next(err); }
};

exports.listMyPrescriptions = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const list = await Prescription.find({ $or: [{ patient_id: userId }, { doctor_id: userId }] }).sort({ created_at: -1 });
    return res.json({ success: true, data: list });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const doc = await Prescription.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Prescription not found' });
    return res.json({ success: true, data: doc });
  } catch (err) { next(err); }
};

exports.updateById = async (req, res, next) => {
  try {
    const updated = await Prescription.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: 'Prescription not found' });
    return res.json({ success: true, data: updated });
  } catch (err) { next(err); }
};

exports.removeById = async (req, res, next) => {
  try {
    const removed = await Prescription.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ success: false, message: 'Prescription not found' });
    return res.json({ success: true, message: 'Prescription deleted' });
  } catch (err) { next(err); }
};


