const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose(); // Importamos la base de datos
const app = express();

// --- CONFIGURACIÓN DE LA BASE DE DATOS ---
// Esto crea el archivo 'database.db' en tu carpeta si no existe
const db = new sqlite3.Database('./database.db', (err) => {
    if (err) {
        console.error("❌ Error al abrir la base de datos:", err.message);
    } else {
        console.log("🗄️ Conectado a la base de datos SQLite.");
    }


    
    
});
//hola esto es una pru
// Creamos la tabla de usuarios automáticamente al arrancar
db.run(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password TEXT,
    telefono TEXT,    -- Nueva columna
    direccion TEXT    -- Nueva columna
)`);


// --- MIDDLEWARE ---
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- RUTAS ---

// 1. RUTA DE REGISTRO (Ahora guarda en la DB)
app.post('/registrar', (req, res) => {
    // Fíjate que "telefono" y "direccion" coincidan con el "name" del HTML
    const { nombre, username, email, password, telefono, direccion } = req.body;
    
    const sql = `INSERT INTO usuarios (nombre, username, email, password, telefono, direccion) VALUES (?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [nombre, username, email, password, telefono, direccion], function(err) {
        if (err) return res.send("Error al registrar");
        res.redirect('/inicioSesion.html');
    });
});
// 2. RUTA DE LOGIN (Ahora comprueba en la DB)
app.post('/login', (req, res) => {
    const { identificador, password } = req.body;
    const sql = `SELECT * FROM usuarios WHERE (email = ? OR username = ?) AND password = ?`;
    
    db.get(sql, [identificador, identificador, password], (err, row) => {
        if (err) return res.status(500).send("Error en la DB");
        
        if (row) {
            // ESTA LÍNEA ES LA QUE QUITA EL ERROR 401
            usuarioLogueado = row; 
            
            console.log(`✅ Sesión iniciada: ${row.username}`);
            res.redirect('/'); // Te lleva al index
        } else {
            res.send("<h1>Error</h1><p>Usuario o clave incorrectos</p>");
        }
    });
});
// 3. RUTA DE CONTACTO (Se mantiene simple por ahora)
app.post('/contacto', (req, res) => {
    const { nombre, email, mensaje } = req.body;
    console.log(`📧 MENSAJE DE: ${nombre} (${email}): ${mensaje}`);
    res.send('<h1>Mensaje enviado</h1><p>Te responderemos pronto.</p><a href="/">Volver</a>');
});
let usuarioLogueado = null; // Variable temporal para guardar al usuario actual


// NUEVA RUTA: Envía los datos del usuario al HTML
app.get('/api/perfil', (req, res) => {
    if (usuarioLogueado) {
        res.json(usuarioLogueado);
    } else {
        res.status(401).json({ error: "No hay sesión" });
    }
});

// Al entrar a http://localhost:3000/ enviamos el archivo index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
// --- ARRANCAR EL SERVIDOR ---
const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 SERVIDOR NANO-BOT CON DB ACTIVO`);
    console.log(`🏠 Local: http://localhost:${PORT}`);
});