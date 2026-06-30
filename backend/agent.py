import json
import os
from google import genai
from prompts import create_prompt
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def generate_social_media_content(data):
    prompt = create_prompt(data)

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    text = response.text.strip()

    # Remove markdown if Gemini wraps the JSON
    text = text.replace("```json", "").replace("```", "").strip()

    return json.loads(text)