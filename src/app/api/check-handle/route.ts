import { NextResponse, NextRequest } from 'next/server';
import clientPromise from '../../../../lib/mongodb'; // Ensure this path is correct for your project

const dbName = 'clustrDB'; // Make sure this is your actual database name.

export async function POST(request: NextRequest) {
  try {
    const { handle } = await request.json();
    const lowerCaseHandle = handle.toLowerCase();

    if (!handle || typeof handle !== 'string') {
      return NextResponse.json({ status: 400, message: "Handle is required." });
    }
    if (!/^[a-z0-9-]+$/.test(lowerCaseHandle)) {
      return NextResponse.json({ status: 400, message: "Invalid handle format." });
    }

    const client = await clientPromise;
    const db = client.db(dbName);

    const existingPage = await db.collection('pages').findOne({ clustrId: lowerCaseHandle });

    if (existingPage) {
      // If found, the handle is taken.
      return NextResponse.json({ status: 409, message: "Handle already taken." });
    } else {
      // --- CHANGE IS HERE ---
      // If not found, the handle is available. Let's create the page document now.
      const defaultPageData = {
        clustrId: lowerCaseHandle,
        profile: {
          name: handle, // Use the original casing for the name
          bio: "",
          image: null,
        },
        links: [],
        socials: {},
        theme: { name: "Default", style: "bg-black" },
      };
      
      // Insert the new document to "claim" the handle
      await db.collection('pages').insertOne(defaultPageData);
      
      // Now, send the success response
      return NextResponse.json({ status: 200, message: "Handle is available." });
    }
  } catch (error) {
    console.error("Error checking handle:", error);
    return NextResponse.json({ status: 500, message: "Internal server error." });
  }
}