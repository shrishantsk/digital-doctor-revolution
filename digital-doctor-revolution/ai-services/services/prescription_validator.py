from typing import Dict, Any

class PrescriptionValidatorModel:
    def __init__(self):
        self.model_name = "stub-prescription-validator"

    def predict(self, prescription: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "model": self.model_name,
            "confidence": 0.85,
            "warnings": [
                {"severity": "low", "message": "No known interactions detected in stub"}
            ]
        }

model = PrescriptionValidatorModel()



