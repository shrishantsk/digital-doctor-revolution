const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://miniproject5151_db_user:miniproj@cluster0.px9p6ce.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri);

async function testConnection() {
  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas successfully!");
  } catch (error) {
    console.error("Connection failed:", error);
  } finally {
    await client.close();
  }
}

testConnection();
