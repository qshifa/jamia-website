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
    const { status, notes } = data;
    const id = params.id;

    await query(
      `UPDATE admissions 
       SET application_status = ?, reviewed_at = NOW(), reviewed_by = ?, notes = ?
       WHERE id = ?`,
      [status, user.id, notes || null, id]
    );

    return NextResponse.json({
      success: true,
      message: 'Application status updated successfully'
    });
  } catch (error) {
    console.error('Update admission error:', error);
    return NextResponse.json(
      { error: 'Failed to update admission' },
      { status: 500 }
    );
  }
}
