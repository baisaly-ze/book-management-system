import mongoose from "mongoose";
import TBR from "./models/TBR.js";

const MONGO_URL = "mongodb://baisalykarmakar_db_user:megha21219@ac-nxworrc-shard-00-00.ea6sid7.mongodb.net:27017,ac-nxworrc-shard-00-01.ea6sid7.mongodb.net:27017,ac-nxworrc-shard-00-02.ea6sid7.mongodb.net:27017/?ssl=true&replicaSet=atlas-z417qt-shard-0&authSource=admin&appName=Cluster1";

await mongoose.connect(MONGO_URL);

async function fix() {
  const books = await TBR.find();

  for (let book of books) {
    if (!book.coverImage && book.cover) {
      book.coverImage = book.cover;
      await book.save();
    }
  }

  console.log("Fix completed");
  mongoose.connection.close();
}

fix();