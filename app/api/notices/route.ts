import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'active';
    
    // If status is 'all', return all notices (for admin)
    let notices;
    if (status === 'all') {
      notices = await query(
        'SELECT * FROM notices ORDER BY is_pinned DESC, created_at DESC'
      );
    } else {
      // Otherwise filter by specific status (for public)
      notices = await query(
        'SELECT * FROM notices WHERE status = ? ORDER BY is_pinned DESC, created_at DESC',
        [status]
      );
    }

    return NextResponse.json({
      success: true,
      notices
    });
  } catch (error) {
    console.error('Get notices error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch notices' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const { title, content, category, isPinned, fileUrl } = data;

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      );
    }

    // Convert undefined to null for MySQL
    const params = [
      title,
      content,
      category || null,
      isPinned ? 1 : 0,
      fileUrl || null,
      user.id
    ];

    const result: any = await query(
      `INSERT INTO notices (title, content, category, is_pinned, file_url, author_id) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      params
    );

    return NextResponse.json({
      success: true,
      message: 'Notice created successfully',
      noticeId: result.insertId
    });
  } catch (error) {
    console.error('Create notice error:', error);
    return NextResponse.json(
      { error: 'Failed to create notice' },
      { status: 500 }
    );
  }
}
