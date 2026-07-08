import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function analyzeResume(resumeText: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are a career advisor. Analyze the resume and return JSON:
        { "summary": "brief summary", "strengths": ["..."], "weaknesses": ["..."],
          "suggestedRoles": ["..."], "skills": ["..."], "improvementTips": ["..."] }`
      },
      { role: 'user', content: resumeText }
    ],
    response_format: { type: 'json_object' }
  });
  return JSON.parse(response.choices[0].message.content || '{}');
}

export async function generateCoverLetter(profile: any, jobDescription: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'You are a professional cover letter writer. Write a compelling, personalized cover letter in Hebrew.'
      },
      {
        role: 'user',
        content: `Profile: ${JSON.stringify(profile)}\n\nJob Description: ${jobDescription}`
      }
    ]
  });
  return response.choices[0].message.content;
}

export async function matchJobScore(profile: any, jobDescription: string): Promise<number> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'Rate how well this candidate matches the job. Return JSON: { "score": 0-100, "reasons": ["..."] }'
      },
      {
        role: 'user',
        content: `Candidate: ${JSON.stringify(profile)}\n\nJob: ${jobDescription}`
      }
    ],
    response_format: { type: 'json_object' }
  });
  const result = JSON.parse(response.choices[0].message.content || '{"score":0}');
  return result.score;
}

export async function prepareInterview(jobTitle: string, company: string, jobDescription?: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are an interview coach. Provide interview preparation in Hebrew. Return JSON:
        { "commonQuestions": ["..."], "technicalQuestions": ["..."],
          "tipsForCompany": ["..."], "whatToAsk": ["..."] }`
      },
      {
        role: 'user',
        content: `Position: ${jobTitle} at ${company}. ${jobDescription ? 'Description: ' + jobDescription : ''}`
      }
    ],
    response_format: { type: 'json_object' }
  });
  return JSON.parse(response.choices[0].message.content || '{}');
}

export async function suggestImprovements(resumeText: string, targetRole: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'Suggest specific resume improvements for the target role. Return JSON: { "suggestions": ["..."], "missingKeywords": ["..."], "rewrittenSummary": "..." }'
      },
      {
        role: 'user',
        content: `Resume: ${resumeText}\n\nTarget Role: ${targetRole}`
      }
    ],
    response_format: { type: 'json_object' }
  });
  return JSON.parse(response.choices[0].message.content || '{}');
}
