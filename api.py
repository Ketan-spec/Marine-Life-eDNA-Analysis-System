from fastapi import FastAPI, UploadFile, File, HTTPException
from pydantic import BaseModel
from bio_controller import BioController
import shutil
import os

app = FastAPI(title="Marine Ecoscan AI API", version="2.0")

# Initialize Controller (Singleton for the API)
controller = BioController()

# --- Schemas ---
class PredictionRequest(BaseModel):
    sequence: str

class PredictionResponse(BaseModel):
    predicted_class: str
    confidence: float
    status: str

# --- Endpoints ---

@app.get("/")
def read_root():
    return {"message": "Welcome to Marine Ecoscan AI API. Use /predict for single sequences or /train for datasets."}

@app.get("/status")
def get_status():
    status = "Trained" if controller.model or controller.xgb_model else "Untrained"
    return {"status": status, "model_type": controller.model_type}

@app.post("/predict", response_model=PredictionResponse)
def predict_sequence(request: PredictionRequest):
    if not controller.model and not controller.xgb_model:
        raise HTTPException(status_code=400, detail="Model is not trained. Please train via the Dashboard or /train endpoint.")
    
    result = controller.predict_single(request.sequence)
    return result

@app.post("/load_model")
def load_saved_model(path: str = "marine_model.joblib"):
    if os.path.exists(path):
        controller.load_model_from_disk(path)
        return {"message": "Model loaded successfully."}
    else:
        raise HTTPException(status_code=404, detail="Model file not found.")

# Note: Full training via API is complex due to file handling, but we support basic CSV load
@app.post("/train_csv")
async def train_csv(file: UploadFile = File(...)):
    temp_path = f"temp_{file.filename}"
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    valid, head, cols = controller.load_csv(temp_path)
    if not valid:
        os.remove(temp_path)
        raise HTTPException(status_code=400, detail="Invalid CSV")
        
    # Auto-detect columns and train (Simplification for API)
    # In production, we'd accept column names as params
    seq_col, cls_col = controller.detect_columns()
    if not seq_col or not cls_col:
        os.remove(temp_path)
        raise HTTPException(status_code=400, detail="Could not detect 'sequence' and 'class' columns.")
        
    results = controller.process_and_train(seq_col, cls_col, model_type="Ensemble")
    
    # Save automatically
    controller.save_model("marine_model.joblib")
    os.remove(temp_path)
    
    return {
        "message": "Training complete.",
        "accuracy": results['accuracy'],
        "f1": results['f1_score']
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
