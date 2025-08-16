import GeminiDao from '../dao/GeminiDao.js';
import ValidatePrompt from '../validation/ValidatePrompt.js';

export default class GeminiController {
    addHistory(prompt, response) {
        console.log(localStorage);
        localStorage.setItem(prompt, response);
        console.log(localStorage);
    }

    async generateContent(req, res, next) {
        const { prompt, tone } = req.body; // destructure the body
        const finalPrompt = tone ? `Tone: ${tone}\nPrompt: ${prompt}` : prompt;
        console.log(finalPrompt);

        // Validate prompt and handle request/response
        const validator = new ValidatePrompt();
        validator.validateLength(prompt);

        const dao = new GeminiDao();
        try {
            const response = await dao.callGeminiAPI(finalPrompt)
            console.log(response)
            res.status(200).json({ content: response });
        }
        catch (error) {
            //         //TODO: Use a global error handler to handle the request
            res.status(500).json({ content: "Failed to generate request" })
        }
    }



    //     const prompt = req.body;
    //     // this.validatePrompt(prompt);

    //     const dao = new GeminiDao();
    //     try {
    //         const result = await dao.callGeminiAPI();
    //         res.status(200).json({ content: result });
    //     } catch (error) {
    //         res.status(500).json({ error: 'Failed to fetch content from GeminiDao' });
    //     }

}