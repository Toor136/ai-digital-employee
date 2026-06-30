from pydantic import BaseModel

class SocialMediaRequest(BaseModel):
    business_name: str
    business_type: str
    platform: str
    target_audience: str
    topic: str
    tone: str