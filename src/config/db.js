import mongoose from "mongoose";

export async function connectDB() {
  const isTest = process.env.NODE_ENV === "test";

  const uri = isTest ? process.env.MONGO_TEST_URI : process.env.MONGO_URI;

  if (mongoose.connection.readyState === 1) return;

  try {
    await mongoose.connect(uri);
    console.log(`Mongo conectado em ${isTest ? "TEST" : "PROD"} 🚀`);
  } catch (error) {
    console.log("Erro ao conectar MongoDB:", error.message);
  }
}
