import dbConnect, { collectionsObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

export async function GET(required, {params}){
    const {id} =await params;
    const bookingCollection = dbConnect(collectionsObj.bookingCollection);
    const result = await bookingCollection.findOne({ _id: new ObjectId(id) });
    return NextResponse.json(result);
}

export async function PATCH(required, {params}){
    const {id} =await params;
    const data = await required.json();
    const bookingCollection = dbConnect(collectionsObj.bookingCollection);
    const result = await bookingCollection.updateOne({ _id: new ObjectId(id) }, { $set: data }, { upsert: true });
    return NextResponse.json(result);
}

export async function DELETE(required, {params}){
    const {id} =await params;
    
    const bookingCollection = dbConnect(collectionsObj.bookingCollection);
    const result = await bookingCollection.deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json(result);
}