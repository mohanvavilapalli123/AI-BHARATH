export const generateContent = async (prompt, type) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`[AI Generated ${type}]\n\nBased on your prompt: "${prompt}"\n\nHere is a draft for your content. In a real application, this would be connected to an LLM API like OpenAI or Gemini to generate high-quality text.`);
        }, 1500);
    });
};

export const summarizeContent = async (text) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`[AI Summary]\n\nKey points extracted from the text:\n- Main topic concept\n- Secondary point of interest\n- Conclusion or call to action`);
        }, 1200);
    });
};

export const getEngagementPrediction = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                score: 85,
                suggestion: "Try posting this on Tuesday morning for better reach."
            });
        }, 800);
    });
}
