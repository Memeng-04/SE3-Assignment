import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/fitness-plan", async (req, res) => {
  try {
    const { height, weight, fitnessLevel, goal, frequency } = req.body;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    You are a fitness coach AI.
    User details:
    - Height: ${height} cm
    - Weight: ${weight} kg
    - Fitness level: ${fitnessLevel}
    - Goal: ${goal}
    - Workout frequency: ${frequency} times per week

    Please return:
    1. Daily calorie target
    2. Macronutrient breakdown (protein, carbs, fats)
    3. Foods / meal suggestions
    4. Workout plan (if frequency > 0)
    5. Lifestyle tips (hydration, steps, sleep)
    Keep it simple and structured.
    `;

    const result = await model.generateContent(prompt);

    res.json({ plan: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error generating fitness plan" });
  }
});

app.listen(port, () =>
  console.log(`Server running at http://localhost:${port}`)
);
