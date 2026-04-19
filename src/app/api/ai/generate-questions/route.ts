import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { subject, count = 3, type = 'mcq', difficulty = 'medium', notes = '' } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || !apiKey.startsWith('AIzaSy')) {
      return NextResponse.json({ error: 'مفتاح Gemini API غير صالح' }, { status: 500 });
    }

    const prompt = `أنشئ ${count} أسئلة اختيار من متعدد عن "${subject}".
أعد النتيجة كـ JSON array فقط (بدون أي نص آخر):
[{"question_text":"نص السؤال","options":["خيار أ","خيار ب","خيار ج","خيار د"],"correct_answer":"0","explanation":"شرح الإجابة","points":1}]
اكتب بالعربية.`;

    // 🔬 استخدام gemini-2.5-flash (أو 1.5-flash إذا فشل)
    let model = 'gemini-2.5-flash';
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 2048,
            responseMimeType: 'application/json',
          }
        })
      }
    );

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      const errorMsg = err.error?.message || `Error ${response.status}`;
      
      // إذا كان النموذج غير متاح، جرّب البديل تلقائياً
      if ((errorMsg.includes('not found') || errorMsg.includes('404') || errorMsg.includes('unsupported')) && model === 'gemini-2.5-flash') {
        console.log('⚠️ gemini-2.5-flash غير متاح، نجرب gemini-1.5-flash...');
        model = 'gemini-1.5-flash';
        
        const retryResponse = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 2048,
                responseMimeType: 'application/json',
              }
            })
          }
        );
        
        if (!retryResponse.ok) {
          const retryErr = await retryResponse.json().catch(() => ({}));
          throw new Error(retryErr.error?.message || `Error ${retryResponse.status}`);
        }
        
        const retryData = await retryResponse.json();
        const retryText = retryData.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const retryJsonStr = retryText.trim().replace(/^```(?:json)?\s*|\s*```$/g, '');
        const retryQuestions = JSON.parse(retryJsonStr);
        
        // ✅ إعادة التنسيق الذي تتوقعه الواجهة
        return NextResponse.json({ 
          content: JSON.stringify({ questions: retryQuestions }),
          model 
        });
      }
      
      throw new Error(errorMsg);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const jsonStr = text.trim().replace(/^```(?:json)?\s*|\s*```$/g, '');
    const questions = JSON.parse(jsonStr);

    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error('الذكاء الاصطناعي لم يعد أسئلة صالحة');
    }

    // ✅ إعادة التنسيق الذي تتوقعه الواجهة (مهم جداً!)
    return NextResponse.json({ 
      content: JSON.stringify({ questions }),
      model 
    });

  } catch (error: any) {
    console.error('❌ AI Generation Error:', error);
    return NextResponse.json({ 
      error: error.message,
      debug: process.env.NODE_ENV === 'development' ? error.toString() : undefined
    }, { status: 500 });
  }
}
