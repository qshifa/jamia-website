import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

// GET - Fetch all CMS content or specific section
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get('section');

    let result;
    if (section) {
      result = await query(
        'SELECT * FROM cms_content WHERE section = ? ORDER BY order_index',
        [section]
      );
    } else {
      result = await query('SELECT * FROM cms_content ORDER BY section, order_index');
    }

    return NextResponse.json({
      success: true,
      content: result
    });
  } catch (error) {
    console.error('Get CMS content error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch CMS content' },
      { status: 500 }
    );
  }
}

// POST - Create new CMS content
export async function POST(request: NextRequest) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const { section, key, value, type, order_index } = data;

    const result = await query(
      `INSERT INTO cms_content (section, content_key, content_value, content_type, order_index, updated_by) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [section, key, value, type || 'text', order_index || 0, user.id]
    );

    return NextResponse.json({
      success: true,
      id: (result as any).insertId,
      message: 'CMS content created successfully'
    });
  } catch (error) {
    console.error('Create CMS content error:', error);
    return NextResponse.json(
      { error: 'Failed to create CMS content' },
      { status: 500 }
    );
  }
}

// PATCH - Update CMS content
export async function PATCH(request: NextRequest) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const { id, section, key, value, type, order_index } = data;

    await query(
      `UPDATE cms_content 
       SET section = ?, content_key = ?, content_value = ?, content_type = ?, 
           order_index = ?, updated_by = ?, updated_at = NOW()
       WHERE id = ?`,
      [section, key, value, type, order_index, user.id, id]
    );

    return NextResponse.json({
      success: true,
      message: 'CMS content updated successfully'
    });
  } catch (error) {
    console.error('Update CMS content error:', error);
    return NextResponse.json(
      { error: 'Failed to update CMS content' },
      { status: 500 }
    );
  }
}

// DELETE - Remove CMS content
export async function DELETE(request: NextRequest) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 });
    }

    await query('DELETE FROM cms_content WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'CMS content deleted successfully'
    });
  } catch (error) {
    console.error('Delete CMS content error:', error);
    return NextResponse.json(
      { error: 'Failed to delete CMS content' },
      { status: 500 }
    );
  }
}
