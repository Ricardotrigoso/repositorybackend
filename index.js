// index.js
require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());

// Ruta raíz
app.get('/', (req, res) => {
  res.send('Servidor desplegado con JWT y Render');
});

// Ruta de login (genera token)
app.post('/login', (req, res) => {
  const user = { id: 1, username: 'ricardo' };
  const token = jwt.sign(user, process.env.SECRET_KEY, { expiresIn: '1h' });
  res.json({ token });
});

// Middleware para verificar token
function verifyToken(req, res, next) {
  const header = req.headers['authorization'];
  if (!header) return res.status(403).json({ message: 'Token requerido' });

  const token = header.split(' ')[1];
  jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Token inválido' });
    req.user = user;
    next();
  });
}

// Ruta protegida
app.get('/protegido', verifyToken, (req, res) => {
  res.json({ message: `Bienvenido, ${req.user.username}!` });
});

// Iniciar servidor
app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en el puerto ${process.env.PORT}`);
});