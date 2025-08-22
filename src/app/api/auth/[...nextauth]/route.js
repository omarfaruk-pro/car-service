import { loginUser } from "@/app/actions/auth/loginUser";
import dbConnect, { collectionsObj } from "@/lib/dbConnect";
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";


export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",

            credentials: {
                email: { label: "Email", type: "email", placeholder: "Enter Your Email" },
                password: { label: "Password", type: "password", placeholder: "Enter Your Password" },
            },
            async authorize(credentials, req) {
                const user = loginUser(credentials)
                if (user) {
                    return user
                } else {
                    return null
                }
            }
        }),
        GoogleProvider({
            clientId: process.env.Google_client_id,
            clientSecret: process.env.Google_client_secret
        })
    ],
    pages: {
        signIn: "/login"
    },
    callbacks:{
        async signIn({user, account }){
            if(account){
                const {providerAccountId, provider} = account;
                const {name, email, image} = user;
                const userCollection = dbConnect(collectionsObj.userCollection);
                const isExisted = await userCollection.findOne({providerAccountId});
                if(!isExisted){
                    await userCollection.insertOne({providerAccountId, provider, name, email, image});
                }
            }
            return true;
        }
    }
}
const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }