import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'published';
    
    // If status is 'all', return all posts (for admin)
    let news;
    if (status === 'all') {
      news = await query(
        'SELECT n.*, a.name as author_name FROM news_posts n LEFT JOIN admin_users a ON n.author_id = a.id ORDER BY n.created_at DESC'
      );
    } else {
      // Otherwise filter by specific status (for public)
      news = await query(
        'SELECT n.*, a.name as author_name FROM news_posts n LEFT JOIN admin_users a ON n.author_id = a.id WHERE n.status = ? ORDER BY n.created_at DESC',
        [status]
      );
    }

    return NextResponse.json({
      success: true,
      news
    });
  } catch (error) {
    console.error('Get news error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news' },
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
    const { title, slug, excerpt, content, category, featuredImage, status } = data;

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      );
    }

    // Convert undefined to null for MySQL
    const params = [
      title,
      slug || title.toLowerCase().replace(/\s+/g, '-'),
      excerpt || null,
      content,
      featuredImage || null,
      category || null,
      user.id,
      status || 'draft'
    ];
    
    const result: any = await query(
      `INSERT INTO news_posts (title, slug, excerpt, content, featured_image, category, author_id, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      params
    );

    return NextResponse.json({
      success: true,
      message: 'News post created successfully',
      postId: result.insertId
    });
  } catch (error) {
    console.error('Create news error:', error);
    return NextResponse.json(
      { error: 'Failed to create news post' },
      { status: 500 }
    );
  }
}
