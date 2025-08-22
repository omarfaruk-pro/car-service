"use server";
import dbConnect, { collectionsObj } from "@/lib/dbConnect";
import bcrypt from "bcrypt";

export default async function registerUser(payload) {
    const userCollection = await dbConnect(collectionsObj.userCollection);

    // validation
    const { email, password } = payload;
    if (!email || !password) {
        return { error: "Email and password are required" };
    }
    const existingUser = await userCollection.findOne({ email });

    if (!existingUser) {
        const hashedPassword = await bcrypt.hash(password, 10);
        payload.password = hashedPassword;
        const result = await userCollection.insertOne(payload);
        console.log(result);
        return {
            result: {
                acknowledged: result.acknowledged,
                insertedId: result.insertedId.toString()
            }
        }
    }
    return;
}