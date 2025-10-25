import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get dashboard statistics
    const stats: any = await query('SELECT * FROM admin_dashboard_stats');
    
    // Get recent admissions
    const recentAdmissions: any = await query(
      'SELECT * FROM admissions ORDER BY submitted_at DESC LIMIT 5'
    );
    
    // Get recent messages
    const recentMessages: any = await query(
      'SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 5'
    );
    
    // Get recent donations
    const recentDonations: any = await query(
      'SELECT * FROM donations WHERE payment_status = "completed" ORDER BY created_at DESC LIMIT 5'
    );

    return NextResponse.json({
      success: true,
      stats: stats[0] || {},
      recentAdmissions,
      recentMessages,
      recentDonations
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
