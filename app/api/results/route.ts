import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rollNumber = searchParams.get('roll');
    
    if (!rollNumber) {
      return NextResponse.json(
        { error: 'Roll number is required' },
        { status: 400 }
      );
    }

    const results: any = await query(
      'SELECT * FROM exam_results WHERE roll_number = ? AND published = TRUE ORDER BY exam_year DESC',
      [rollNumber]
    );

    if (!Array.isArray(results) || results.length === 0) {
      return NextResponse.json(
        { error: 'No results found for this roll number' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      results
    });
  } catch (error) {
    console.error('Get results error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch results' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const {
      examName,
      examYear,
      rollNumber,
      studentName,
      department,
      marksObtained,
      totalMarks,
      grade,
      resultStatus,
      published
    } = data;

    if (!examName || !examYear || !rollNumber || !studentName || !resultStatus) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
        { status: 400 }
      );
    }

    // Calculate percentage
    const percentage = totalMarks > 0 ? (marksObtained / totalMarks) * 100 : 0;

    // Convert undefined to null for MySQL
    const params = [
      examName,
      examYear,
      rollNumber,
      studentName,
      department || null,
      marksObtained || 0,
      totalMarks || 0,
      percentage.toFixed(2),
      grade || null,
      resultStatus,
      published ? 1 : 0
    ];

    const result: any = await query(
      `INSERT INTO exam_results (exam_name, exam_year, roll_number, student_name, department, marks_obtained, total_marks, percentage, grade, result_status, published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      params
    );

    return NextResponse.json({
      success: true,
      message: 'Result added successfully',
      resultId: result.insertId
    });
  } catch (error) {
    console.error('Add result error:', error);
    return NextResponse.json(
      { error: 'Failed to add result' },
      { status: 500 }
    );
  }
}
