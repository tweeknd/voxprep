import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Allow up to 60 seconds for Gemini to evaluate full interview transcripts on Vercel
export const maxDuration = 60;

export async function POST(request) {
  try {
    const { config, questions, transcript, proctoring } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key, return mock feedback
    if (!apiKey) {
      return NextResponse.json(generateMockFeedback(questions, transcript));
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    // Build per-question transcript mapping
    // Map each question to the candidate's answer by analyzing transcript order
    const questionAnswerPairs = buildQuestionAnswerPairs(questions, transcript);

    const pairsText = questionAnswerPairs.map((pair, i) =>
      `--- Question ${i + 1} ---
Question: ${pair.question}
Category: ${pair.category || 'general'}
Difficulty: ${pair.difficulty || 'medium'}
${pair.keyPoints?.length ? `Expected Key Points: ${pair.keyPoints.join(', ')}` : ''}
${pair.idealAnswerHint ? `Ideal Answer Reference: ${pair.idealAnswerHint}` : ''}
Candidate's Answer: ${pair.answer || '[NO RESPONSE GIVEN]'}
Answer Length (words): ${pair.answerWordCount}
`
    ).join('\n');

    const prompt = `You are a STRICT and EXPERT interview evaluator for an AI-powered interview preparation platform. Your job is to accurately assess interview answers — NOT to be generous or random. Candidates are using this platform to prepare for real interviews, so honest and precise evaluation is critical.

## SCORING RUBRIC (MANDATORY)

Each question MUST be scored using this exact breakdown:
- **Correctness Score (out of 80):** 80% weight — How factually correct, complete, and technically accurate is the answer?
- **Delivery Score (out of 20):** 20% weight — How confident, well-structured, and professionally communicated is the answer?
- **Total Score = Correctness Score + Delivery Score** (out of 100)

## CORRECTNESS SCORING METHODOLOGY (80 points max)

You MUST follow this evaluation process for EACH question:

1. **Generate the Ideal Answer** — First, mentally construct what a perfect answer would include: key concepts, technical terms, frameworks, examples, and depth expected for a "${config.experienceLevel}" level candidate.
2. **Identify Key Points** — List 4-6 critical points/concepts the ideal answer must cover.
3. **Cross-Reference** — Check the candidate's answer against EACH key point:
   - Did they mention it? ✅ or ❌
   - Was their explanation correct or incorrect?
   - Was it superficial or deep?
4. **Score Correctness:**
   - 72-80: Covered all/nearly all key points correctly with good depth
   - 56-71: Covered most key points, minor inaccuracies or gaps
   - 40-55: Covered some key points, significant gaps or errors
   - 24-39: Covered few key points, major inaccuracies
   - 0-23: Mostly wrong, irrelevant, or no meaningful content

## DELIVERY SCORING METHODOLOGY (20 points max)

5. **Evaluate Delivery:**
   - Confidence & Clarity: Does the candidate sound sure of their answer? (0-7 pts)
   - Structure & Organization: Is the answer well-organized (e.g., STAR method, logical flow)? (0-7 pts) 
   - Professionalism & Communication: Grammar, vocabulary, tone appropriate for interview? (0-6 pts)

## CRITICAL ANTI-GAMING RULES

- If the answer is EMPTY, blank, or just filler words → Correctness: 0, Delivery: 0
- If the answer is vague/generic with no specific technical content → Correctness: max 20
- If the answer contains factually WRONG information → Deduct heavily from correctness
- If the answer is very short (under 15 words) → Correctness: max 25 unless perfectly concise
- If the answer is off-topic / doesn't address the question → Correctness: max 10
- Do NOT give benefit of doubt — score ONLY what is actually said
- Do NOT inflate scores to be nice — this is exam preparation, honesty helps the candidate

## INTERVIEW CONTEXT

- Role: ${config.role}
- Experience Level: ${config.experienceLevel}
- Interview Type: ${config.interviewType}
${config.techStack?.length ? `- Tech Stack: ${config.techStack.join(', ')}` : ''}

## QUESTIONS AND CANDIDATE ANSWERS

${pairsText}

## PROCTORING DATA
${proctoring ? `
- Total Flags: ${proctoring.totalFlags || 0}
- Tab Switches: ${proctoring.counts?.tab_switch || 0}
- No Face Detected: ${proctoring.counts?.no_face || 0}
- Multiple Faces: ${proctoring.counts?.multiple_faces || 0}
- Window Unfocused: ${proctoring.counts?.window_blur || 0}
` : 'No proctoring data available.'}

## OUTPUT FORMAT

Return ONLY a valid JSON object (no markdown, no code blocks, no explanation) with this EXACT structure:

{
  "overallScore": <weighted average of all question total scores, 0-100>,
  "categories": {
    "communication": <0-100, based on all answers' clarity and articulation>,
    "technicalAccuracy": <0-100, based on factual correctness across all answers>,
    "problemSolving": <0-100, based on analytical thinking demonstrated>,
    "confidence": <0-100, based on delivery confidence across answers>,
    "relevance": <0-100, how relevant and on-topic answers were>
  },
  "strengths": [
    "<specific strength observed in their actual answers — cite what they said>",
    "<another specific strength>",
    "<another specific strength>"
  ],
  "improvements": [
    "<specific actionable improvement with what they should have said or covered>",
    "<another specific improvement>",
    "<another specific improvement>"
  ],
  "questionFeedback": [
    {
      "question": "<exact question text>",
      "userAnswer": "<candidate's actual answer verbatim or summarized>",
      "score": <total score 0-100>,
      "correctnessScore": <0-80>,
      "deliveryScore": <0-20>,
      "feedback": "<detailed feedback explaining what was right, what was wrong, what was missing>",
      "idealAnswer": "<what a strong answer would include — 2-4 sentences>",
      "keyPointsCovered": ["<point they got right>"],
      "keyPointsMissed": ["<important point they missed>"],
      "factualErrors": ["<any incorrect statements they made>"]
    }
  ],
  "integrityNote": "<if proctoring flags exist, note about session integrity, otherwise 'Clean session'>"
}

REMEMBER: Be STRICT and ACCURATE. A candidate giving a wrong or empty answer should score low. A candidate giving a perfect answer should score high. Do not randomize. Verify every claim in their answer.`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    let feedback;
    try {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        feedback = JSON.parse(jsonMatch[0]);
      } else {
        feedback = JSON.parse(responseText);
      }

      // Validate and sanitize the feedback structure
      feedback = validateFeedback(feedback, questions, transcript);

    } catch (parseErr) {
      console.error('Failed to parse Gemini feedback:', responseText);
      feedback = generateMockFeedback(questions, transcript);
    }

    return NextResponse.json(feedback);

  } catch (error) {
    console.error('Evaluate transcript error:', error);
    return NextResponse.json(
      { error: 'Failed to evaluate transcript', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * Build question-answer pairs from transcript
 * Maps each interview question to the candidate's corresponding answer
 */
function buildQuestionAnswerPairs(questions, transcript) {
  const cleanTranscript = (transcript || []).filter(t => t.type !== 'backchannel');

  return (questions || []).map((q, qIndex) => {
    const questionText = q.text || q;
    const category = q.category || 'general';
    const difficulty = q.difficulty || 'medium';

    // Find the question in transcript and collect all user messages until next question
    let answer = '';
    let foundQuestion = false;

    for (let i = 0; i < cleanTranscript.length; i++) {
      const msg = cleanTranscript[i];

      // Check if this is the question (by questionIndex or by matching text)
      if (msg.speaker === 'ai' && msg.type === 'question' &&
        (msg.questionIndex === qIndex || (msg.text && msg.text.includes(questionText.substring(0, 40))))) {
        foundQuestion = true;
        continue;
      }

      // If we found our question, collect user answers
      if (foundQuestion && msg.speaker === 'user') {
        answer += (answer ? ' ' : '') + msg.text;
      }

      // Stop if we hit the next question
      if (foundQuestion && msg.speaker === 'ai' && msg.type === 'question' && i > 0) {
        break;
      }
    }

    // Fallback: if no question match found, try position-based matching
    if (!answer) {
      const userMessages = cleanTranscript.filter(t => t.speaker === 'user');
      if (userMessages[qIndex]) {
        answer = userMessages[qIndex].text;
      }
    }

    return {
      question: questionText,
      category,
      difficulty,
      keyPoints: q.keyPoints || [],
      idealAnswerHint: q.idealAnswerHint || '',
      answer: answer.trim(),
      answerWordCount: answer.trim() ? answer.trim().split(/\s+/).length : 0,
    };
  });
}

/**
 * Validate and sanitize AI-generated feedback
 * Ensures all required fields exist and scores are within bounds
 */
function validateFeedback(feedback, questions, transcript) {
  const clamp = (v) => Math.max(0, Math.min(100, Math.round(v || 0)));

  // Ensure overallScore exists
  feedback.overallScore = clamp(feedback.overallScore);

  // Ensure categories
  const defaultCategories = {
    communication: 50,
    technicalAccuracy: 50,
    problemSolving: 50,
    confidence: 50,
    relevance: 50,
  };
  feedback.categories = feedback.categories || {};
  for (const key of Object.keys(defaultCategories)) {
    feedback.categories[key] = clamp(feedback.categories[key] ?? defaultCategories[key]);
  }

  // Ensure arrays
  feedback.strengths = Array.isArray(feedback.strengths) ? feedback.strengths : [];
  feedback.improvements = Array.isArray(feedback.improvements) ? feedback.improvements : [];

  // Ensure questionFeedback
  if (!Array.isArray(feedback.questionFeedback)) {
    feedback.questionFeedback = [];
  }

  // Validate each question feedback
  feedback.questionFeedback = feedback.questionFeedback.map(qf => ({
    question: qf.question || '',
    userAnswer: qf.userAnswer || 'No response recorded',
    score: clamp(qf.score),
    correctnessScore: Math.max(0, Math.min(80, Math.round(qf.correctnessScore || 0))),
    deliveryScore: Math.max(0, Math.min(20, Math.round(qf.deliveryScore || 0))),
    feedback: qf.feedback || 'No detailed feedback available.',
    idealAnswer: qf.idealAnswer || '',
    keyPointsCovered: Array.isArray(qf.keyPointsCovered) ? qf.keyPointsCovered : [],
    keyPointsMissed: Array.isArray(qf.keyPointsMissed) ? qf.keyPointsMissed : [],
    factualErrors: Array.isArray(qf.factualErrors) ? qf.factualErrors : [],
  }));

  // Recalculate overall score from question scores for consistency
  if (feedback.questionFeedback.length > 0) {
    const avgScore = feedback.questionFeedback.reduce((sum, qf) => sum + qf.score, 0) / feedback.questionFeedback.length;
    feedback.overallScore = clamp(avgScore);
  }

  return feedback;
}

/**
 * Generate mock feedback when no API key is available
 * Uses the same 80/20 structure
 */
function generateMockFeedback(questions, transcript) {
  const userMessages = (transcript || []).filter(t => t.speaker === 'user');
  const hasContent = userMessages.length > 0;
  const avgResponseLength = hasContent
    ? userMessages.reduce((sum, m) => sum + m.text.length, 0) / userMessages.length
    : 0;

  // More realistic scoring based on response presence/length
  const baseCorrectness = hasContent ? Math.min(avgResponseLength / 8, 55) : 0;
  const baseDelivery = hasContent ? Math.min(avgResponseLength / 20, 14) : 0;
  const variance = () => Math.floor(Math.random() * 8) - 4;

  const clamp = (v, max = 100) => Math.max(0, Math.min(max, Math.round(v)));

  const questionFeedback = (questions || []).map((q, i) => {
    const userAnswer = userMessages[i]?.text || 'No response recorded';
    const answerWords = userAnswer.split(/\s+/).length;
    const hasAnswer = userAnswer !== 'No response recorded';

    const correctnessScore = hasAnswer
      ? clamp(baseCorrectness + variance(), 80)
      : 0;
    const deliveryScore = hasAnswer
      ? clamp(baseDelivery + variance(), 20)
      : 0;
    const totalScore = correctnessScore + deliveryScore;

    return {
      question: q.text || q,
      userAnswer,
      score: totalScore,
      correctnessScore,
      deliveryScore,
      feedback: !hasAnswer
        ? 'No response was captured for this question. Make sure your microphone is working and try speaking clearly.'
        : answerWords < 10
          ? 'Your answer was too brief to evaluate properly. In interviews, aim for 60-90 second responses with specific details and examples.'
          : totalScore >= 70
            ? 'Good response with relevant points covered. To improve further, add more specific technical details and concrete examples.'
            : totalScore >= 50
              ? 'Decent attempt but missing several key concepts. Review the ideal answer below and practice articulating these points.'
              : 'This response needs significant improvement. The answer was either off-topic, too vague, or missing critical concepts.',
      idealAnswer: 'Add a GEMINI_API_KEY to your .env.local file for AI-powered ideal answer generation.',
      keyPointsCovered: hasAnswer ? ['Attempted to answer the question'] : [],
      keyPointsMissed: ['Enable AI evaluation for detailed analysis'],
      factualErrors: [],
    };
  });

  const avgScore = questionFeedback.length > 0
    ? questionFeedback.reduce((sum, qf) => sum + qf.score, 0) / questionFeedback.length
    : 0;

  return {
    overallScore: clamp(avgScore),
    categories: {
      communication: clamp(baseCorrectness * 0.8 + baseDelivery + variance()),
      technicalAccuracy: clamp(baseCorrectness + variance()),
      problemSolving: clamp(baseCorrectness * 0.9 + variance()),
      confidence: clamp(baseDelivery * 4 + variance()),
      relevance: clamp(baseCorrectness * 0.85 + variance()),
    },
    strengths: [
      hasContent ? 'Demonstrated willingness to engage with the interview process' : 'Attempted the interview session',
      hasContent ? 'Provided verbal responses to questions asked' : 'Session was started',
    ],
    improvements: [
      'Add a GEMINI_API_KEY to your .env.local file for accurate AI-powered analysis',
      'Practice structuring answers using the STAR method (Situation, Task, Action, Result)',
      'Add specific technical details and quantifiable results to your answers',
      'Aim for 60-90 second answers per question with concrete examples',
    ],
    questionFeedback,
    _note: 'This is simulated feedback. Add a GEMINI_API_KEY to your .env.local file for AI-powered analysis with real answer verification.',
  };
}
