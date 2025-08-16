import axios from 'axios';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export default class GeminiDao {
    API_KEY = process.env.GEMINI_API_KEY;

    async callGeminiAPI(body) {
        const response = await axios.post(GEMINI_API_URL,
            {
                "contents": [{
                    "parts": [{
                        "text": body
                    }]
                }]
            }, {
            headers: {
                'Content-Type': 'application/json',
                'X-Goog-Api-Key': process.env.GEMINI_API_KEY
            }
        }
        )
        const candidates = response.data.candidates;

        const data = candidates[0]?.content?.parts[0]?.text || 'No response from Gemini.';
        return data
    }
}