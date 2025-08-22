"use server"

import dbConnect, { collectionsObj } from "@/lib/dbConnect";
import bcrypt from "bcrypt";
export const loginUser = async (payload) => {
    const{email, password} = payload;
    const userCollection = await dbConnect(collectionsObj.userCollection);
    const user = await userCollection.findOne({email});

    if(!user) return null;

    const passCheck= await bcrypt.compare(password, user.password);

    if(!passCheck) return null;

    return user;
}