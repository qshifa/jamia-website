import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const results = await query(
      'SELECT * FROM exam_results ORDER BY exam_year DESC, exam_name ASC, roll_number ASC'
    );

    return NextResponse.json({
      success: true,
      results
    });
  } catch (error) {
    console.error('Get all results error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch results' },
      { status: 500 }
    );
  }
}
