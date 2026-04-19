import { NextResponse } from 'next/server';
import { createSPASaaSClientAuthenticated } from '@/lib/supabase/client';

export async function GET() {
  try {
    const supabase = await createSPASaaSClientAuthenticated();
    const {  data, error } = await supabase
      .from('platform_settings')
      .select('*')
      .single();

    if (error) throw error;

    return NextResponse.json({ settings: data });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const supabase = await createSPASaaSClientAuthenticated();

    const {  data, error } = await supabase
      .from('platform_settings')
      .update({
        ...body,
        updated_at: new Date().toISOString(),
      })
      .eq('id', body.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ settings: data, success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
