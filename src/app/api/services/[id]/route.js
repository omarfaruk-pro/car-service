import dbConnect, { collectionsObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";


export async function GET(request, { params }) {
  const { id } = params;

  try {
    const serviceCollection = dbConnect(collectionsObj.serviceCollection);
    const result = await serviceCollection.findOne({ _id: new ObjectId(id) });

    if (!result) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}
