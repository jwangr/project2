import validationError from "./ValidationError.js";

export default class ValidatePrompt {
    validateLength(req) {
        const length = Number(req.headers["content-length"])
        if (length > 1000) {
            throw new validationError("Input exceeds 1000 characters. Make it shorter.");
        }
    }
}