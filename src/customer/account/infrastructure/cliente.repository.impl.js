
export const clienteRepository = (db) => {

    

    const findByEmail = async (email) => {
        const [rows] = await db.execute(
            'SELECT * FROM cliente WHERE correoElectronico = ?',
            [email]
        );

        if (rows.length === 0) return null;

        const row = rows[0];

        return new Cliente(
            row.id,
            row.nombre,
            row.apellido,
            row.telefono,
            row.direccion,
            row.correoElectronico,
            row.ID_Usuario
        );
    };

   const create = async (data) =>{
    const [result] = await db.execute(
        'INSERT INTO cliente (nombre, apellido, telefono, direccion, correoElectronico, ID_Usuario) VALUES (?, ?, ?, ?, ?, ?)',
        [data.nombre, data.apellido, data.telefono, data.direccion, data.correoElectronico, data.ID_Usuario]
    );
     return {id: result.insertId, ...data};
     
   };
   const getById = async(id) =>{
    const [rows] = await db.execute(
        'SELECT * FROM cliente WHERE id = ?',
        [id]
    );

    if (rows.length === 0) return null;

    const row = rows[0];

    return new Cliente(
        row.id,
        row.nombre,
        row.apellido,
        row.telefono,
        row.direccion,
        row.correoElectronico,
        row.ID_Usuario
    );
   }

   const remove = async (id) => {
    await db.execute(
        'DELETE FROM cliente WHERE id = ?',
        [id]
    );

    return {message: 'Cliente deleted successfully'};
   };
   return { getById, findByEmail, create, delete: remove };


};