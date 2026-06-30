from fastapi import FastAPI
from models import SocialMediaRequest
from agent import generate_social_media_content
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.post("/generate")
def generate(request: SocialMediaRequest):

    result = generate_social_media_content(request)

    return {
        "status": "success",
        "data": result
    }