import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const id = params.id;

    // Build dynamic UPDATE query based on provided fields
    const updates: string[] = [];
    const values: any[] = [];

    if (data.examName !== undefined) {
      updates.push('exam_name = ?');
      values.push(data.examName);
    }
    if (data.examYear !== undefined) {
      updates.push('exam_year = ?');
      values.push(data.examYear);
    }
    if (data.rollNumber !== undefined) {
      updates.push('roll_number = ?');
      values.push(data.rollNumber);
    }
    if (data.studentName !== undefined) {
      updates.push('student_name = ?');
      values.push(data.studentName);
    }
    if (data.department !== undefined) {
      updates.push('department = ?');
      values.push(data.department);
    }
    if (data.marksObtained !== undefined) {
      updates.push('marks_obtained = ?');
      values.push(data.marksObtained);
    }
    if (data.totalMarks !== undefined) {
      updates.push('total_marks = ?');
      values.push(data.totalMarks);
    }
    if (data.grade !== undefined) {
      updates.push('grade = ?');
      values.push(data.grade);
    }
    if (data.status !== undefined) {
      updates.push('status = ?');
      values.push(data.status);
    }
    if (data.published !== undefined) {
      updates.push('published = ?');
      values.push(data.published ? 1 : 0);
    }

    // Calculate percentage if marks are provided
    if (data.marksObtained !== undefined && data.totalMarks !== undefined) {
      const percentage = (data.marksObtained / data.totalMarks) * 100;
      updates.push('percentage = ?');
      values.push(percentage.toFixed(2));
    }

    if (updates.length === 0) {
      return NextResponse.json(
        { error: 'No fields to update' },
        { status: 400 }
      );
    }

    updates.push('updated_at = NOW()');
    values.push(id);

    const sql = `UPDATE exam_results SET ${updates.join(', ')} WHERE id = ?`;
    await query(sql, values);

    return NextResponse.json({
      success: true,
      message: 'Result updated successfully'
    });
  } catch (error) {
    console.error('Update result error:', error);
    return NextResponse.json(
      { error: 'Failed to update result' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await query('DELETE FROM exam_results WHERE id = ?', [params.id]);

    return NextResponse.json({
      success: true,
      message: 'Result deleted successfully'
    });
  } catch (error) {
    console.error('Delete result error:', error);
    return NextResponse.json(
      { error: 'Failed to delete result' },
      { status: 500 }
    );
  }
}
