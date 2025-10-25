import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

// POST - Bulk update CMS content by section
export async function POST(request: NextRequest) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { section, content } = await request.json();

    if (!section || !content) {
      return NextResponse.json(
        { error: 'Section and content required' },
        { status: 400 }
      );
    }

    // Update or insert each content item
    for (const [key, value] of Object.entries(content)) {
      await query(
        `INSERT INTO cms_content (section, content_key, content_value, content_type, updated_by) 
         VALUES (?, ?, ?, 'text', ?)
         ON DUPLICATE KEY UPDATE 
         content_value = VALUES(content_value),
         updated_by = VALUES(updated_by),
         updated_at = NOW()`,
        [section, key, value, user.id]
      );
    }

    return NextResponse.json({
      success: true,
      message: `${section} content updated successfully`
    });
  } catch (error) {
    console.error('Bulk update CMS content error:', error);
    return NextResponse.json(
      { error: 'Failed to update CMS content' },
      { status: 500 }
    );
  }
}
