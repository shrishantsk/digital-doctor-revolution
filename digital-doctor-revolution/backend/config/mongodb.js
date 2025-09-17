const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// MongoDB connection URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital_doctor';

// MongoDB connection options
const mongooseOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  connectTimeoutMS: 30000,
  maxPoolSize: 10,
  minPoolSize: 5,
  maxIdleTimeMS: 30000,
  family: 4 // Use IPv4, skip trying IPv6
};

// Prescription Schema
const prescriptionSchema = new mongoose.Schema({
  patient_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctor_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  prescription_date: {
    type: Date,
    default: Date.now,
    required: true
  },
  diagnosis: {
    type: String,
    required: true,
    trim: true
  },
  medications: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    dosage: {
      type: String,
      required: true,
      trim: true
    },
    frequency: {
      type: String,
      required: true,
      trim: true
    },
    duration: {
      type: String,
      required: true,
      trim: true
    },
    instructions: {
      type: String,
      trim: true
    }
  }],
  instructions: {
    type: String,
    trim: true
  },
  follow_up_date: {
    type: Date
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'],
    default: 'active'
  },
  ai_analysis_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AIAnalysis'
  },
  is_digital_signature: {
    type: Boolean,
    default: false
  },
  signature_timestamp: {
    type: Date
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

// AI Analysis Results Schema
const aiAnalysisSchema = new mongoose.Schema({
  prescription_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Prescription',
    required: true
  },
  model_type: {
    type: String,
    required: true,
    enum: ['drug_interaction', 'dosage_validation', 'contraindications', 'comprehensive']
  },
  analysis_result: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  confidence_score: {
    type: Number,
    min: 0,
    max: 1,
    required: true
  },
  warnings: [{
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      required: true
    },
    message: {
      type: String,
      required: true
    },
    suggested_action: {
      type: String
    }
  }],
  recommendations: [{
    type: {
      type: String,
      enum: ['dosage_adjustment', 'drug_substitution', 'contraindication_alert', 'interaction_warning'],
      required: true
    },
    description: {
      type: String,
      required: true
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    }
  }],
  processing_time_ms: {
    type: Number,
    required: true
  },
  model_version: {
    type: String,
    required: true
  },
  is_reviewed: {
    type: Boolean,
    default: false
  },
  reviewed_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  review_notes: {
    type: String
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: { createdAt: 'created_at' }
});

// Create models
const Prescription = mongoose.model('Prescription', prescriptionSchema);
const AIAnalysis = mongoose.model('AIAnalysis', aiAnalysisSchema);

// Connect to MongoDB
async function connectMongoDB() {
  try {
    await mongoose.connect(MONGODB_URI, mongooseOptions);
    console.log('✅ MongoDB connected successfully');
    
    // Create indexes for better performance
    await Prescription.createIndexes();
    await AIAnalysis.createIndexes();
    
    console.log('✅ MongoDB indexes created successfully');
    return mongoose.connection;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

// Graceful shutdown
async function closeMongoDB() {
  try {
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
  } catch (error) {
    console.error('❌ Error closing MongoDB connection:', error);
  }
}

// Test MongoDB connection
async function testMongoDBConnection() {
  try {
    const conn = mongoose.connection;
    if (conn.readyState === 1) {
      console.log('✅ MongoDB connection test successful');
      return true;
    } else {
      console.log('❌ MongoDB not connected');
      return false;
    }
  } catch (error) {
    console.error('❌ MongoDB connection test failed:', error);
    return false;
  }
}

module.exports = {
  connectMongoDB,
  closeMongoDB,
  testMongoDBConnection,
  Prescription,
  AIAnalysis,
  mongoose
};