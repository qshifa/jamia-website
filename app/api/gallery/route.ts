import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'active';
    
    // If status is 'all', return all items (for admin)
    let items;
    if (status === 'all') {
      items = await query(
        'SELECT * FROM gallery_items ORDER BY order_index ASC, created_at DESC'
      );
    } else {
      // Otherwise filter by specific status (for public)
      items = await query(
        'SELECT * FROM gallery_items WHERE status = ? ORDER BY order_index ASC, created_at DESC',
        [status]
      );
    }

    return NextResponse.json({
      success: true,
      items
    });
  } catch (error) {
    console.error('Get gallery error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch gallery items' },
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
    const { title, description, imageUrl, thumbnailUrl, category, type, orderIndex, status } = data;

    // Convert undefined to null for MySQL
    const params = [
      title || null,
      description || null,
      imageUrl,
      thumbnailUrl || null,
      category || null,
      type || 'image',
      orderIndex || 0,
      status || 'active'
    ];

    const result: any = await query(
      `INSERT INTO gallery_items (title, description, image_url, thumbnail_url, category, type, order_index, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      params
    );

    return NextResponse.json({
      success: true,
      message: 'Gallery item added successfully',
      itemId: result.insertId
    });
  } catch (error) {
    console.error('Add gallery item error:', error);
    return NextResponse.json(
      { error: 'Failed to add gallery item' },
      { status: 500 }
    );
  }
}
