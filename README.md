# MediGuide - Drug Information Platform

## Live Demo
https://mediguid.netlify.app/

## GitHub Repository
https://github.com/swatimishra27/MediGuide

---

## About MediGuide
MediGuide is a free and open drug information platform powered by official FDA data.  
It helps users make informed healthcare decisions by providing accurate and searchable drug label information.

---

## Mission
MediGuide aims to make drug-related information accessible to everyone.  
By using official FDA drug label data, the platform helps patients, caregivers, and healthcare learners quickly understand medicines, their uses, risks, and safety details.

---

## What MediGuide Offers

### Instant Drug Search
Search drugs using:
- Brand name  
- Generic name  
- Active ingredient  

### FDA Drug Labels
Detailed drug information including:
- Indications  
- Dosage  
- Warnings  
- Drug interactions  

### Safety Information
- Boxed warnings  
- Precautions  
- Contraindications  

### Comprehensive Data
Access to **50,000+ drug labels** from official FDA sources.

---

## Data Source
All data is sourced from:

FDA OpenData Drug Label API (openFDA)  
Provided by the U.S. Food and Drug Administration.

Includes:
- Drug usage  
- Side effects  
- Warnings  
- Dosage details  
- Adverse reactions  

---

## How to Use

1. Open the search page or use the homepage search bar  
2. Enter drug name (brand/generic/ingredient)  
3. View matching results  
4. Click a drug to see full details  
5. Always consult a healthcare professional before decisions  

---

## Tech Stack
- React.js  
- Vite  
- CSS / Tailwind  
- Netlify (Deployment)  

---

## Run Locally

```bash
git clone https://github.com/swatimishra27/MediGuide.git
cd MediGuide
npm install
npm run dev
```

---

## AI Assistant

- Search and detail pages show a plain-language explanation of the medicine.
- A chat button helps users find drugs by name or by what they treat.

Powered by Google Gemini through LangChain. Search by meaning uses a vector index of common medicines (`server/vector/`); edit `drugs.js` and run `npm run index` to rebuild it. The API key stays on the server (`netlify/functions/chat.js`).

- **Local:** copy `.env.example` to `.env.local`, add `GEMINI_API_KEY`, then run `npm run dev`.
- **Netlify:** add `GEMINI_API_KEY` under Site configuration → Environment variables, then redeploy.

