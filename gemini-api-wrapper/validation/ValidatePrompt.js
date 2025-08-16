import validationError from "./ValidationError.js";

export default class ValidatePrompt {
    validateLength(text) {
        const length = text.length;
        console.log(length)
        if (length > 1000) {
            throw new validationError("Input exceeds 1000 characters. Make it shorter.");
        }
    }
}