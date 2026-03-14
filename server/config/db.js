const mongoose = require('mongoose');
const connectDB = async()=> {
  try {
    mongoose.set('strictQuery', false);
    const conn = await mongoose.connect("mongodb+srv://kirtanguptaa_db_user:g3gRHKW1KkehQVDL@cluster0.v8tjybc.mongodb.net/?appName=Cluster0");
    console.log(`Database Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(error);
  }
}



module.exports = connectDB;

