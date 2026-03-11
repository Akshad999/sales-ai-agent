# import os
# import pandas as pd
# import google.generativeai as genai
# from fastapi import FastAPI, UploadFile, File, Form, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from sendgrid import SendGridAPIClient
# from sendgrid.helpers.mail import Mail
# from dotenv import load_dotenv

# load_dotenv()

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"], 
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# @app.post("/analyze")
# async def analyze_sales(email: str = Form(...), file: UploadFile = File(...)):
#     try:
    
#         df = pd.read_csv(file.file) if file.filename.endswith('.csv') else pd.read_excel(file.file)
        
     
    
# model = genai.GenerativeModel('gemini-1.5-flash')
#         prompt = f"Summarize these sales trends professionally: {df.to_string()}"
#         response = model.generate_content(prompt)
#         summary = response.text

     
#         message = Mail(
#             from_email='your-verified-sender@domain.com',
#             to_emails=email,
#             subject='Sales Analysis Q1 2026',
#             plain_text_content=summary)
        
#         sg = SendGridAPIClient(os.getenv('SENDGRID_API_KEY'))
#         sg.send(message)

#         return {"status": "Complete", "summary": summary}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))



import os
import pandas as pd
import google.generativeai as genai
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# CORS Settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

@app.post("/analyze")
async def analyze_sales(email: str = Form(...), file: UploadFile = File(...)):
    try:
        # 1. Read File
        if file.filename.endswith('.csv'):
            df = pd.read_csv(file.file)
        else:
            df = pd.read_excel(file.file)
        
        # 2. AI Analysis (Ab ye try block ke andar hai)
       # 'models/' prefix hata kar dekhiye
model = genai.GenerativeModel('gemini-1.5-flash')
        prompt = f"Summarize these sales trends professionally: {df.to_string()}"
        response = model.generate_content(prompt)
        summary = response.text

        # 3. Send Email via SendGrid
        message = Mail(
            from_email='your-verified-sender@domain.com', # Yahan apna verified email daalein
            to_emails=email,
            subject='Sales Analysis Q1 2026',
            plain_text_content=summary)
        
        sg = SendGridAPIClient(os.getenv('SENDGRID_API_KEY'))
        sg.send(message)

        return {"status": "Complete", "summary": summary}

    except Exception as e:
        print(f"Error: {e}") # Terminal mein error dekhne ke liye
        raise HTTPException(status_code=500, detail=str(e))