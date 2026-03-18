const sequelize = require('../config/database');
const Usuario = require('./Usuario');
const Publicacion = require('./Publicacion');

// Definir relaciones: Uno a Muchos
Usuario.hasMany(Publicacion, {
  foreignKey: 'usuarioId',
  onDelete: 'CASCADE', // si se borra usuario → borran sus publicaciones
});

Publicacion.belongsTo(Usuario, {
  foreignKey: 'usuarioId',
});

// Exportar todo
module.exports = {
  sequelize,
  Usuario,
  Publicacion,
};