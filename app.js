const expres = require('express');
const cors = require('cors');
const authRoutes = require('./ROUTES/auth.routes');

const app = expres();

app.use(cors());
app.use(expres.json());

app.use("/api/auth", authRoutes);

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});