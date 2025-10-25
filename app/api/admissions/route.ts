import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    const {
      studentName,
      fatherName,
      motherName,
      dateOfBirth,
      gender,
      phone,
      email,
      address,
      department,
      previousEducation
    } = data;

    // Validate required fields
    if (!studentName || !fatherName || !motherName || !dateOfBirth || !gender || !phone || !address || !department) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    // Convert undefined to null for MySQL
    const params = [
      studentName,
      fatherName,
      motherName,
      dateOfBirth,
      gender,
      phone,
      email || null,
      address,
      department,
      previousEducation || null
    ];

    // Insert admission
    const result: any = await query(
      `INSERT INTO admissions 
      (student_name, father_name, mother_name, date_of_birth, gender, phone, email, address, department, previous_education) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      params
    );

    return NextResponse.json({
      success: true,
      message: 'Admission application submitted successfully',
      admissionId: result.insertId
    });
  } catch (error) {
    console.error('Admission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit admission' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Require authentication to view admissions
    const user = isAuthenticated(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    let sql = 'SELECT * FROM admissions';
    const params: any[] = [];
    
    if (status) {
      sql += ' WHERE application_status = ?';
      params.push(status);
    }
    
    sql += ' ORDER BY submitted_at DESC';
    
    const admissions = await query(sql, params);

    return NextResponse.json({
      success: true,
      admissions
    });
  } catch (error) {
    console.error('Get admissions error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch admissions' },
      { status: 500 }
    );
  }
}
