
import { MongoClient, ServerApiVersion } from 'mongodb';
const uri = process.env.Mongo_uri;

export const collectionsObj = {
    serviceCollection: "services",
    userCollection: "users",
    bookingCollection: "bookings"
}


export default function dbConnect(collectionName) {
    const client = new MongoClient(uri, {
        serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }
    });

    return client.db(process.env.DB_name).collection(collectionName);
}
