from flask import Flask, jsonify
from flask_cors import CORS
import os

def create_app() -> Flask:
    app = Flask(__name__)
    CORS(app, resources={r"*": {"origins": os.getenv("FRONTEND_URL", "http://localhost:5173")}})

    @app.get("/health")
    def health():
        return jsonify({
            "status": "OK",
            "service": "AI Services",
            "timestamp": __import__('datetime').datetime.utcnow().isoformat() + 'Z'
        })

    # Register blueprints
    try:
        from routes.prescription import bp as prescription_bp
        app.register_blueprint(prescription_bp, url_prefix="/api/ai/prescription")
    except Exception as e:
        # Delay errors until route is actually hit
        print("Prescription blueprint not loaded yet:", e)

    return app

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("AI_PORT", 8000)))


