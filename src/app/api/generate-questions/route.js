import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Allow up to 30 seconds for Gemini API responses on Vercel
export const maxDuration = 30;

export async function POST(request) {
  try {
    const { role, experienceLevel, interviewType, techStack, questionCount } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key, return mock questions
    if (!apiKey) {
      return NextResponse.json({
        questions: generateMockQuestions(role, experienceLevel, interviewType, techStack, questionCount),
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const techStackStr = techStack?.length ? techStack.join(', ') : 'general software engineering';

    const prompt = `You are an expert technical interviewer. Generate exactly ${questionCount || 5} interview questions for a candidate applying for the role of "${role}" at the "${experienceLevel}" level.

Interview type: ${interviewType}
${interviewType !== 'behavioral' ? `Tech stack focus: ${techStackStr}` : ''}

Requirements:
- Questions should be realistic and commonly asked in real interviews
- Calibrate difficulty to the "${experienceLevel}" level
- ${interviewType === 'behavioral' ? 'Focus on behavioral/situational questions using STAR method format' : ''}
- ${interviewType === 'technical' ? 'Focus on technical questions about ' + techStackStr : ''}
- ${interviewType === 'mixed' ? 'Mix behavioral and technical questions roughly 50/50' : ''}
- Each question should test a different skill or competency
- Make questions specific and detailed, not generic
- For EACH question, also provide the key concepts/points that a correct answer MUST cover, and a brief ideal answer summary. This will be used to verify the candidate's response accuracy.

Return ONLY a valid JSON array with this exact structure (no markdown, no code blocks):
[
  {
    "id": 1,
    "text": "The full question text",
    "category": "One of: communication, technical, problem-solving, behavioral, system-design",
    "difficulty": "One of: easy, medium, hard",
    "keyPoints": ["key concept 1 the answer must cover", "key concept 2", "key concept 3", "key concept 4"],
    "idealAnswerHint": "A brief 2-3 sentence summary of what a strong answer would include"
  }
]`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Parse JSON from response
    let questions;
    try {
      // Try to extract JSON from the response
      const jsonMatch = responseText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        questions = JSON.parse(jsonMatch[0]);
      } else {
        questions = JSON.parse(responseText);
      }
    } catch (parseErr) {
      console.error('Failed to parse Gemini response:', responseText);
      questions = generateMockQuestions(role, experienceLevel, interviewType, techStack, questionCount);
    }

    return NextResponse.json({ questions });

  } catch (error) {
    console.error('Generate questions error:', error);
    return NextResponse.json(
      { error: 'Failed to generate questions', details: error.message },
      { status: 500 }
    );
  }
}

function generateMockQuestions(role, experienceLevel, interviewType, techStack, count = 5) {
  const behavioralQuestions = [
    { text: `Tell me about a time when you had to deal with a particularly challenging project deadline as a ${role}. How did you manage it?`, category: 'behavioral', difficulty: 'medium' },
    { text: `Describe a situation where you disagreed with a team member on a technical decision. How did you resolve it?`, category: 'communication', difficulty: 'medium' },
    { text: `Give me an example of when you had to learn a new technology or framework quickly. What was your approach?`, category: 'behavioral', difficulty: 'easy' },
    { text: `Tell me about a time when you identified a significant bug or issue in production. How did you handle the situation?`, category: 'problem-solving', difficulty: 'medium' },
    { text: `Describe a project where you had to work with cross-functional teams. What challenges did you face?`, category: 'communication', difficulty: 'medium' },
    { text: `Tell me about a time when you had to mentor a junior developer. What was your approach and what did you learn?`, category: 'behavioral', difficulty: 'easy' },
    { text: `Describe a situation where you had to make a difficult technical trade-off. What factors did you consider?`, category: 'problem-solving', difficulty: 'hard' },
    { text: `Tell me about a time when a project you were working on failed or didn't meet expectations. What happened and what did you learn?`, category: 'behavioral', difficulty: 'medium' },
    { text: `How do you stay updated with the latest trends and technologies in your field? Give specific examples.`, category: 'behavioral', difficulty: 'easy' },
    { text: `Describe a time when you had to influence stakeholders to adopt a new technical approach. How did you convince them?`, category: 'communication', difficulty: 'hard' },
  ];

  const technicalQuestions = [
    { text: `Can you explain the difference between server-side rendering and client-side rendering? When would you choose one over the other for a ${role} position?`, category: 'technical', difficulty: 'medium' },
    { text: `How would you design a scalable API for a real-time chat application? Walk me through your architecture decisions.`, category: 'system-design', difficulty: 'hard' },
    { text: `Explain the concept of database indexing. When and how would you optimize database queries for a high-traffic application?`, category: 'technical', difficulty: 'medium' },
    { text: `What are microservices and when would you choose them over a monolithic architecture? What are the trade-offs?`, category: 'system-design', difficulty: 'hard' },
    { text: `How do you approach testing in your projects? Describe your testing strategy including unit, integration, and end-to-end tests.`, category: 'technical', difficulty: 'medium' },
    { text: `Explain how you would implement authentication and authorization in a web application. What security considerations would you keep in mind?`, category: 'technical', difficulty: 'medium' },
    { text: `Describe how you would optimize the performance of a web application that's loading slowly. What tools and techniques would you use?`, category: 'problem-solving', difficulty: 'medium' },
    { text: `How would you handle error handling and logging in a production application? What patterns do you follow?`, category: 'technical', difficulty: 'easy' },
    { text: `Explain the concept of CI/CD pipelines. How would you set one up for a team project?`, category: 'technical', difficulty: 'medium' },
    { text: `Walk me through how you would debug a memory leak in a Node.js application.`, category: 'problem-solving', difficulty: 'hard' },
  ];

  let pool;
  if (interviewType === 'behavioral') {
    pool = behavioralQuestions;
  } else if (interviewType === 'technical') {
    pool = technicalQuestions;
  } else {
    pool = [...behavioralQuestions.slice(0, 5), ...technicalQuestions.slice(0, 5)];
  }

  // Shuffle and pick
  const shuffled = pool.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((q, i) => ({ id: i + 1, ...q }));
}
