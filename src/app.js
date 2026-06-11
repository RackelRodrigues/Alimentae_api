import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { setupSwagger } from "./config/swagger.js";
import foodRoutes from "./routes/food.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import { connectDB } from "./config/db.js";
import restaurantsRoutes from "./routes/restaurant.routes.js";
import mapRoutes from "./routes/map.routes.js";

dotenv.config();
const app = express();
connectDB();
setupSwagger(app);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API rodando" });
});

app.use("/categories", categoryRoutes);
app.use("/foods", foodRoutes);
app.use("/restaurants", restaurantsRoutes);
app.use("/geocode", mapRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(process.env.CLOUDINARY_API_KEY);
});

export default app;
