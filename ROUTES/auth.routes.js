const express = require('express');
const router = express.Router();
const { register, login } = require("../CONTROLLERS/auth.controller");
const auth =require("../MIDDLEWARE/auth.middleware");

router.post("/register", resgister);
router.post("/login", login);

// Ruta protegida
router.get("/perfil", auth, (req, res) => {
    res.json({ msg: "Acceso permitido", user: req.user });
});

module.exports = router;