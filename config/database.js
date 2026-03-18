const { Sequelize } = require('sequelize');

// ¡NO SUBIR CREDENCIALES!
// En producción usa .env
const sequelize = new Sequelize('modulo7', 'postgres', '2525', {
  host: 'localhost',
  dialect: 'postgres',
  logging: false, // quita logs SQL en consola (opcional)
});

module.exports = sequelize;