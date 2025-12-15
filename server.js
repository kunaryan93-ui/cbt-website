const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// 🔹 CONNECT TO MONGODB (NO OPTIONS NEEDED)
mongoose.connect(
  "mongodb+srv://admin:oODbakBeIR8FX3Wb@cluster0.a0n5o9j.mongodb.net/cbtdb"
)


.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

// 🔹 QUESTION SCHEMA
const QuestionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: Number
});

const Question = mongoose.model("Question", QuestionSchema);

// 🔹 GET QUESTIONS (FOR EXAM)
app.get('/questions', async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
});

// 🔹 ADD QUESTION (FROM ADMIN)
app.post('/add-question', async (req, res) => {
  const q = new Question(req.body);
  await q.save();
  res.json({ message: "Question saved in database" });
});

// 🔹 SUBMIT EXAM
app.post('/submit', async (req, res) => {
  const userAnswers = req.body;
  const questions = await Question.find();

  let score = 0;
  questions.forEach((q, i) => {
    if (userAnswers[i] === q.answer) score++;
  });

  res.json({ score, total: questions.length });
});

// 🔹 START SERVER
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
