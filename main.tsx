import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './baadhaha_muuqalka_ai (2)'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

export default function BaadhahaAI() {
  const [jawaab, setJawaab] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Wuxuu ka soo akhrisanayaa furaha file-ka .env
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const ai = new GoogleGenAI({ apiKey: apiKey });

  const weydiiGemini = async () => {
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'Halkan ku qor su\'aasha aad rabto, tusaale: Sidee u shaqaysaa AI?',
      });
      
      setJawaab(response.text || 'Wax jawaab ah lama helin');
    } catch (error) {
      console.error("Cilad:", error);
      setJawaab('Cilad ayaa dhacday intii lala xiriirayay AI.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Baadhaha Muuqaalka AI</h2>
      <button onClick={weydiiGemini} disabled={loading}>
        {loading ? 'Waa la raadinayaa...' : 'Weydii AI'}
      </button>
      
      <div style={{ marginTop: '20px', whiteSpace: 'pre-wrap' }}>
        <strong>Jawaabta:</strong>
        <p>{jawaab}</p>
      </div>
    </div>
  );
}

