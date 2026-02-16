import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { title, language } = await req.json();

    const prompt = language === 'ko'
      ? `다음 제목을 더 임팩트 있고 클릭하고 싶게 개선해주세요. 간단명료하게 한 문장으로:\n\n${title}`
      : `Make this title more impactful and clickable. Keep it concise, one sentence:\n\n${title}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 100,
    });

    const enhanced = response.choices[0].message.content?.trim() || title;

    return NextResponse.json({ enhanced });
  } catch (error) {
    console.error('Enhance error:', error);
    return NextResponse.json({ error: 'Enhancement failed' }, { status: 500 });
  }
}
