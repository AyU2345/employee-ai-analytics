const axios = require("axios");

exports.getRecommendation = async (req, res) => {
  try {
    const { employee } = req.body;

    const prompt = `
    Analyze employee performance and provide:
    1. Promotion Recommendation
    2. Training Suggestions
    3. Skill Improvements
    4. Performance Feedback

    Employee Data:
    ${JSON.stringify(employee)}
    `;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },

      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(
      response.data.choices[0].message.content
    );
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "AI Error",
    });
  }
};