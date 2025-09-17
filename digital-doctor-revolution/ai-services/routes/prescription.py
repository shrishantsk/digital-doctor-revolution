from flask import Blueprint, jsonify, request
from typing import Dict, Any, List
from services.prescription_validator import model as validator_model

bp = Blueprint("prescription", __name__)

def baseline_validate(prescription: Dict[str, Any]) -> Dict[str, Any]:
    issues: List[Dict[str, Any]] = []
    meds = prescription.get("medications") or []
    if not prescription.get("diagnosis"):
        issues.append({"field": "diagnosis", "severity": "medium", "message": "Diagnosis is missing"})
    if not meds:
        issues.append({"field": "medications", "severity": "high", "message": "At least one medication is required"})
    for m in meds:
        for key in ["name", "dosage", "frequency", "duration"]:
            if not m.get(key):
                issues.append({"field": f"medications.{key}", "severity": "medium", "message": f"Medication {key} is missing"})
    return {
        "is_valid": len([i for i in issues if i["severity"] in ("high", "critical")]) == 0,
        "issues": issues
    }

@bp.post("/validate")
def validate_prescription():
    payload = request.get_json(silent=True) or {}
    rules_result = baseline_validate(payload)
    # Placeholder for AI model inference; simulate output
    ai_result = validator_model.predict(payload)
    return jsonify({
        "success": True,
        "rules": rules_result,
        "ai": ai_result
    })


