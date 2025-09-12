import { NextResponse, NextRequest } from 'next/server';
import clientPromise from '../../../../lib/mongodb';
import { getUserFromSession } from '@/lib/session'; // Import our helper

const dbName = 'clustrDB';

// GET function to fetch data for the edit page
export async function GET(request: NextRequest) {
  const session = await getUserFromSession();
  if (!session) {
    return NextResponse.json({ message: 'Authentication required.' }, { status: 401 });
  }

  const clustrId = request.nextUrl.searchParams.get("clustrId");
  if (!clustrId) {
    return NextResponse.json({ error: "clustrId is required." }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db(dbName);
    
    // Find the page that matches the clustrId AND the authenticated user's ID
    const pageData = await db.collection('pages').findOne({ 
      clustrId: clustrId.toLowerCase(),
      userId: session.userId 
    });

    if (!pageData) {
      return NextResponse.json({ status: 404, data: null, message: "Page not found or you don't have permission to edit it." });
    }
    return NextResponse.json({ status: 200, data: pageData });
  } catch (error) {
    return NextResponse.json({ status: 500, error: "Unable to fetch page data." });
  }
}

// PUT function to save updated page data
export async function PUT(request: NextRequest) {
  const session = await getUserFromSession();
  if (!session) {
    return NextResponse.json({ message: 'Authentication required.' }, { status: 401 });
  }

  const clustrId = request.nextUrl.searchParams.get("clustrId");
  if (!clustrId) {
    return NextResponse.json({ error: "clustrId is required." }, { status: 400 });
  }

  try {
    const pageData = await request.json();
    const client = await clientPromise;
    const db = client.db(dbName);
    
    // ❗️ CRITICAL SECURITY: Update the document ONLY IF the clustrId and userId both match.
    // This prevents a logged-in user from editing someone else's page.
    const result = await db.collection('pages').updateOne(
      { clustrId: clustrId.toLowerCase(), userId: session.userId },
      { $set: pageData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ message: "Page not found or you don't have permission." }, { status: 404 });
    }

    return NextResponse.json({ status: 200, message: "Page saved successfully." });
  } catch (error) {
    return NextResponse.json({ status: 500, error: "Unable to save page data." });
  }
}