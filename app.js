const { sequelize, Usuario, Publicacion } = require('./models');

async function main() {
  try {
    // Sincroniza: crea tablas si no existen
    await sequelize.sync({ alter: true }); // alter: true actualiza estructura sin borrar datos
    console.log('Tablas sincronizadas con éxito.');

    // Crear usuario
    const nuevoUsuario = await Usuario.create({
      nombre: 'Carlos',
      email: 'carlos@example.com',
    });
    console.log('Usuario creado:', nuevoUsuario.toJSON());

    // Crear publicación asociada al usuario
    await nuevoUsuario.createPublicacion({
      titulo: 'Mi primera publicación',
      contenido: 'Este es el contenido de mi post, creado con Sequelize.',
    });
    console.log('Publicación creada y asociada.');

    // Ver usuario con sus publicaciones (eager loading)
    const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, {
      include: Publicacion,
    });

    console.log('\nUsuario con sus publicaciones:');
    console.log(JSON.stringify(usuarioConPublicaciones.toJSON(), null, 2));

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await sequelize.close();
    console.log('Conexión cerrada.');
  }
}

main();