const { GoogleGenerativeAI } = require('@google/generative-ai');

// @desc    Chat with Gemini about the resume
// @route   POST /api/chat
// @access  Public (Optionally authenticated, allows passing API key from frontend)
const chatWithGemini = async (req, res) => {
  try {
    const { message, history, resumeContext } = req.body;

    // Determine which API key to use
    // 1. Server-side environment key
    // 2. Client-provided header key
    // 3. Client-provided body key
    const rawKey = req.headers['x-gemini-api-key'] || req.body.customApiKey || process.env.GEMINI_API_KEY || '';
    const apiKey = rawKey.trim();

    if (!apiKey) {
      return res.status(400).json({
        message: 'Gemini API Key is missing. Please configure it in the server environment or provide it in the Chat settings.',
        needsKey: true,
      });
    }

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // Initialize Gemini API
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // System instructions for ATS resume expert
    const systemInstruction = `You are a professional resume consultant, recruiter, and ATS (Applicant Tracking System) optimization expert.
Your goal is to help the user build an outstanding, clean, and highly readable resume that gets them interviews.
Here is the user's current resume data in JSON format:
${JSON.stringify(resumeContext || {}, null, 2)}

Instructions:
1. Provide constructive, brief, and highly actionable suggestions.
2. For experience bullet points, rewrite them using the Google X-Y-Z formula: "Accomplished [X] as measured by [Y], by doing [Z]" whenever possible (e.g., "Increased page speed by 40% (Y) by implementing lazy loading and code splitting (Z), resulting in 15% more conversions (X)").
3. Identify missing keywords or suggest how to better align their skills with their target job description.
4. Keep formatting clean, using bolding, lists, and spacing.
5. If the user's resume is empty, guide them on how to write each section.
6. Answer questions in a polite, career-focused, and supportive manner. Keep answers concise.`;

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: systemInstruction,
    });

    // Format chat history for Gemini API
    const formattedHistory = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg) => {
        formattedHistory.push({
          role: msg.role === 'assistant' || msg.role === 'model' ? 'model' : 'user',
          parts: [{ text: msg.content || msg.text || '' }],
        });
      });
    }

    // Start chat session
    const chat = model.startChat({
      history: formattedHistory,
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    const responseText = response.text();

    res.status(200).json({ reply: responseText });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      message: 'Error communicating with Gemini AI. Please check your API key and try again.',
      error: error.message,
    });
  }
};

module.exports = {
  chatWithGemini,
};
