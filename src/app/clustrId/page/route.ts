import { NextResponse } from 'next/server';
import clientPromise from '../../../../../lib/mongodb'

const userId = 'user_12345'; // We'll use a single, hardcoded user for now.
const dbName = 'clustrDB'; // ❗️ IMPORTANT: Replace this with your actual database name.

// This function GETS your page data from the database
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(dbName);
    const pageData = await db.collection('pages').findOne({ userId });

    if (!pageData) {
      return NextResponse.json({ status: 404, data: null });
    }
    return NextResponse.json({ status: 200, data: pageData });
  } catch (error) {
    return NextResponse.json({ status: 500, error: "Unable to fetch page data." });
  }
}

// This function SAVES your page data to the database
export async function PUT(request: Request) {
  try {
    const pageData = await request.json();
    const client = await clientPromise;
    const db = client.db(dbName);
    
    // This command updates the document if it exists, or creates it if it doesn't.
    await db.collection('pages').updateOne(
      { userId },
      { $set: pageData },
      { upsert: true }
    );

    return NextResponse.json({ status: 200, message: "Page saved successfully." });
  } catch (error) {
    return NextResponse.json({ status: 500, error: "Unable to save page data." });
  }
}