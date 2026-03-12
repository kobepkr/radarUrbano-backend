import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import reporteRoutes from "./routes/reporte.routes"; 
import usuarioRoutes from "./routes/usuario.routes";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Conectar a MongoDB
mongoose.connect(process.env.MONGO_URI as string)
  .then(() => console.log("🔥 MongoDB conectado"))
  .catch(err => console.log("❌ Error MongoDB:", err));

// ✅ RUTAS - TODAS ANTES DE app.listen
app.use("/api/reportes", reporteRoutes);
app.use("/api/usuarios", usuarioRoutes); // 👈 MOVERLO AQUÍ

app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});