import OpenAI from "openai";
export const configureOpenAI = () => {
    return new OpenAI({
        apiKey: process.env.OPEN_AI_SECRET,
    });
};
//# sourceMappingURL=openai-config.js.map