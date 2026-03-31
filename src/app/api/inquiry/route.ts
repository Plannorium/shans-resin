import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Validate required fields
    if (!data.name || !data.whatsapp || !data.item_type || !data.details) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('shans-resin');
    const collection = db.collection('inquiries');

    const result = await collection.insertOne({
      ...data,
      createdAt: new Date(),
      status: 'pending'
    });

    return NextResponse.json({ 
      success: true, 
      id: result.insertedId 
    });
  } catch (error) {
    console.error('Inquiry submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
