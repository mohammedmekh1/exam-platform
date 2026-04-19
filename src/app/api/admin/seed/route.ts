import { NextResponse } from 'next/server';
import { createSPASaaSClientAuthenticated } from '@/lib/supabase/client';

export async function POST() {
  try {
    const supabase = await createSPASaaSClientAuthenticated();
    
    // 1. Get current user - FIXED: added 'data:' key
    const {  { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Create 2 exams
    const exams = [
      {
        title: 'اختبار الرياضيات - الجبر',
        description: 'اختبار في أساسيات الجبر للمبتدئين',
        subject: 'رياضيات',
        teacher_id: user.id,
        duration_minutes: 30,
        max_attempts: 3,
        passing_score: 50,
        status: 'published',
        allow_anonymous: true,
        show_results: true,
        shuffle_questions: false,
      },
      {
        title: 'اختبار الفيزياء - الحركة',
        description: 'اختبار في قوانين الحركة والسرعة',
        subject: 'فيزياء',
        teacher_id: user.id,
        duration_minutes: 45,
        max_attempts: 2,
        passing_score: 60,
        status: 'published',
        allow_anonymous: true,
        show_results: true,
        shuffle_questions: true,
      },
    ];

    const createdExams = [];
    for (const exam of exams) {
      const {  data, error } = await supabase
        .from('exams')
        .insert(exam)
        .select()
        .single();
      
      if (error) throw error;
      createdExams.push(data);
    }

    // 3. Create questions for each exam
    const questions = [
      { exam_id: createdExams[0].id, question_text: 'ما هي قيمة س في المعادلة: 2س + 4 = 10؟', question_type: 'mcq', options: JSON.stringify(['2', '3', '4', '5']), correct_answer: '3', points: 10 },
      { exam_id: createdExams[0].id, question_text: 'الجبر هو فرع من فروع الرياضيات', question_type: 'true_false', options: JSON.stringify(['صح', 'خطأ']), correct_answer: 'صح', points: 5 },
      { exam_id: createdExams[0].id, question_text: 'حل المعادلة: س² = 16', question_type: 'mcq', options: JSON.stringify(['4', '8', '±4', '16']), correct_answer: '±4', points: 10 },
      { exam_id: createdExams[1].id, question_text: 'ما هي وحدة قياس السرعة؟', question_type: 'mcq', options: JSON.stringify(['متر', 'متر/ثانية', 'ثانية', 'كيلومتر']), correct_answer: 'متر/ثانية', points: 10 },
      { exam_id: createdExams[1].id, question_text: 'السرعة = المسافة ÷ الزمن', question_type: 'true_false', options: JSON.stringify(['صح', 'خطأ']), correct_answer: 'صح', points: 5 },
    ];

    for (const q of questions) {
      await supabase.from('questions').insert(q);
    }

    // 4. Create a demo exam session
    await supabase.from('exam_sessions').insert({
      exam_id: createdExams[0].id,
      student_name: 'طالب تجريبي',
      student_email: 'demo@student.com',
      status: 'submitted',
      score: 75,
      passed: true,
      time_spent_sec: 1200,
      answers: JSON.stringify({}),
    });

    return NextResponse.json({ 
      success: true, 
      message: 'تم إنشاء البيانات بنجاح',
      data: {
        exams: createdExams.length,
        questions: questions.length,
        sessions: 1,
      }
    });

  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ error: 'Failed to create seed data', details: error }, { status: 500 });
  }
}
