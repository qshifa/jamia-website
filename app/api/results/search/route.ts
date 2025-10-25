import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

// Public endpoint for students to search their results
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rollNumber = searchParams.get('rollNumber');
    const year = searchParams.get('year');

    if (!rollNumber) {
      return NextResponse.json(
        { error: 'Roll number is required' },
        { status: 400 }
      );
    }

    // Only return published results to public
    let sql = 'SELECT * FROM exam_results WHERE roll_number = ? AND published = 1';
    const params: any[] = [rollNumber];

    if (year) {
      sql += ' AND exam_year = ?';
      params.push(year);
    }

    sql += ' ORDER BY exam_year DESC, created_at DESC LIMIT 10';

    const results = await query(sql, params);

    return NextResponse.json({
      success: true,
      results
    });
  } catch (error) {
    console.error('Search results error:', error);
    return NextResponse.json(
      { error: 'Failed to search results' },
      { status: 500 }
    );
  }
}
