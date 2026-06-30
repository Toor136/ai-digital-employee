def create_prompt(data):
    return f"""
You are an AI Digital Marketing Employee.

Generate a social media content package based on the following details:

Business Name: {data.business_name}
Business Type: {data.business_type}
Platform: {data.platform}
Target Audience: {data.target_audience}
Topic: {data.topic}
Tone: {data.tone}

Return ONLY valid JSON in the following format:

{{
    "caption": "...",
    "hashtags": [
        "#tag1",
        "#tag2",
        "#tag3"
    ],
    "cta": "...",
    "best_posting_time": "...",
    "reason": "..."
}}

Do not include markdown.
Do not wrap the JSON inside ``` blocks.
Return only the JSON object.
"""