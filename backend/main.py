from typing import List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="FieldCraft Form API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class FormPreset(BaseModel):
    id: str = Field(..., min_length=1)
    name: str = Field(..., min_length=1)
    mode: str = Field(..., pattern="^(autogrow|validation|parent-has)$")
    fieldSizingContent: bool = True
    userPseudoValidation: bool = True
    parentHasHighlight: bool = True
    minHeightRem: float = Field(..., ge=1.0, le=20.0)
    maxHeightRem: float = Field(..., ge=2.0, le=40.0)
    accentColor: str = "#10B981"
    caretColor: str = "#6366F1"


FORMS: List[FormPreset] = [
    FormPreset(
        id="ai-prompt-composer",
        name="Auto-Grow Prompt Composer",
        mode="autogrow",
        fieldSizingContent=True,
        userPseudoValidation=True,
        parentHasHighlight=True,
        minHeightRem=3.5,
        maxHeightRem=12.0,
        accentColor="#10B981",
        caretColor="#6366F1",
    ),
    FormPreset(
        id="zero-annoyance-email",
        name=":user-invalid Signup Field",
        mode="validation",
        fieldSizingContent=True,
        userPseudoValidation=True,
        parentHasHighlight=True,
        minHeightRem=2.75,
        maxHeightRem=8.0,
        accentColor="#10B981",
        caretColor="#10B981",
    ),
]


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "fieldcraft-api", "forms": len(FORMS)}


@app.get("/api/forms", response_model=List[FormPreset])
def list_forms():
    return FORMS


@app.post("/api/forms", response_model=FormPreset, status_code=201)
def create_form(preset: FormPreset):
    FORMS.insert(0, preset)
    return preset


@app.delete("/api/forms/{form_id}")
def delete_form(form_id: str):
    for idx, item in enumerate(FORMS):
        if item.id == form_id:
            FORMS.pop(idx)
            return {"deleted": form_id}
    raise HTTPException(status_code=404, detail="Form preset not found")
