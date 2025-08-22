import { NextResponse } from "next/server";
import dbConnect, { collectionsObj } from "@/lib/dbConnect";

export async function GET (request){
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    const bookingCollection = dbConnect(collectionsObj.bookingCollection);
    if(email){
        const result = await bookingCollection.find({userEmail: email}).toArray();
        return NextResponse.json(result);
    }
    const result = await bookingCollection.find({}).toArray();
    return NextResponse.json(result);
}

export async function POST(request) {
  try {
    const data = await request.json();
    const bookingsCollection = dbConnect(collectionsObj.bookingCollection);
    const result = await bookingsCollection.insertOne(data);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
