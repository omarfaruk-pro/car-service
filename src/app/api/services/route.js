import dbConnect, { collectionsObj } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET (request){
    const {searchParams} = new URL(request.url);
    const home = searchParams.get('home');
    const serviceCollection = dbConnect(collectionsObj.serviceCollection);
    if(home){
        const result = await serviceCollection.find({}).limit(6).sort({createdAt: -1}).toArray();
        return NextResponse.json(result);
    }
    const result = await serviceCollection.find({}).sort({createdAt: -1}).toArray();

    return NextResponse.json(result);
}

export async function POST(request){
    const data = await request.json();
    const serviceCollection = dbConnect(collectionsObj.serviceCollection);
    const result = await serviceCollection.insertOne(data);
    return NextResponse.json(result);
}