import db from "@/lib/db";

const SELECT_CON_JOINS = `
  SELECT
    tm.ID_REGISTRO,
    tm.NOMBRE,
    tm.APELLIDO,
    tm.DOCUMENTO,
    tm.FECHA_NACIMIENTO,
    tm.CORREO,
    tm.TELEFONO,
    tm.PUNTAJE_ICFES,
    tm.ANO_GRADUACION,
    c.NOMBRE_CONVOCATORIA,
    l.Nombre_Localidad,
    ins.Nombre_Institucion,
    p.Nombre_Programa,
    mo.Nombre_Modalidad,
    tc.Nombre_Tipo,
    z.Nombre_Zona,
    pi.Rango AS Categoria_Icfes,
    s.Sexo,
    ge.Nombre_Grupo_Etnico,
    d.Discapacidad,
    gs.NOMBRE_GRUPO AS Grupo_Sisben
  FROM TABLA_MAESTRA tm
  LEFT JOIN CONVOCATORIA        c   ON tm.ID_CONVOCATORIA    = c.ID_CONVOCATORIA
  LEFT JOIN LOCALIDAD           l   ON tm.ID_LOCALIDAD       = l.Id_Localidad
  LEFT JOIN INSTITUCIONSUPERIOR ins ON tm.ID_INSTITUCION     = ins.Id_Institucion
  LEFT JOIN PROGRAMAS           p   ON tm.ID_PROGRAMA        = p.Id_Programa
  LEFT JOIN MODALIDAD           mo  ON tm.ID_MODALIDAD       = mo.Id_Modalidad
  LEFT JOIN TIPOCOLEGIO         tc  ON tm.ID_TIPO_COLEGIO    = tc.Id_Tipo
  LEFT JOIN ZONACOLEGIO         z   ON tm.ID_ZONA            = z.Id_Zona
  LEFT JOIN PUNTAJEICFES        pi  ON tm.ID_CATEGORIA_ICFES = pi.Id_Categoria
  LEFT JOIN SEXO                s   ON tm.ID_SEXO            = s.Id_Sex
  LEFT JOIN GRUPOETNICO         ge  ON tm.ID_GRUPO_ETNICO    = ge.Id_Grupo_Etnico
  LEFT JOIN DISCAPACIDAD        d   ON tm.ID_DISCAPACIDAD    = d.Id_Discapacidad
  LEFT JOIN GRUPO_SISBEN        gs  ON tm.ID_GRUPO_SISBEN    = gs.ID_GRUPO_SISBEN
`;

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const convocatoria = searchParams.get("convocatoria");

    if (id) {
      const [rows] = await db.query(`${SELECT_CON_JOINS} WHERE tm.ID_REGISTRO = ?`, [id]);
      return Response.json(rows);
    }

    if (convocatoria) {
      const [rows] = await db.query(`${SELECT_CON_JOINS} WHERE tm.ID_CONVOCATORIA = ?`, [convocatoria]);
      return Response.json(rows);
    }

    const [rows] = await db.query(SELECT_CON_JOINS);
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const [result] = await db.query(
      `INSERT INTO TABLA_MAESTRA (
        NOMBRE, APELLIDO, DOCUMENTO, FECHA_NACIMIENTO, CORREO, TELEFONO,
        ID_CONVOCATORIA, ID_LOCALIDAD, ID_INSTITUCION, ID_PROGRAMA,
        ID_MODALIDAD, ID_TIPO_COLEGIO, ID_ZONA, ID_CATEGORIA_ICFES,
        ID_SEXO, ID_GRUPO_ETNICO, ID_DISCAPACIDAD, ID_GRUPO_SISBEN,
        PUNTAJE_ICFES, \`ANO_GRADUACION\`
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        body.nombre, body.apellido, body.documento,
        body.fecha_nacimiento || null, body.correo || null, body.telefono || null,
        body.id_convocatoria || null, body.id_localidad || null,
        body.id_institucion || null, body.id_programa || null,
        body.id_modalidad || null, body.id_tipo_colegio || null,
        body.id_zona || null, body.id_categoria_icfes || null,
        body.id_sexo || null, body.id_grupo_etnico || null,
        body.id_discapacidad || null, body.id_grupo_sisben || null,
        body.puntaje_icfes || null, body.ano_graduacion || null,
      ]
    );
    return Response.json({ mensaje: "Beneficiario insertado correctamente", id: result.insertId });
  } catch (error) {
  console.error(error);
  return Response.json(
    {
      error: error.message,
      code: error.code,
      errno: error.errno,
      sqlMessage: error.sqlMessage
    },
    { status: 500 }
  );
}
}

export async function PUT(request) {
  try {
    const body = await request.json();
    await db.query(
      `UPDATE TABLA_MAESTRA SET
        NOMBRE = ?, APELLIDO = ?, DOCUMENTO = ?, FECHA_NACIMIENTO = ?,
        CORREO = ?, TELEFONO = ?,
        ID_CONVOCATORIA = ?, ID_LOCALIDAD = ?, ID_INSTITUCION = ?,
        ID_PROGRAMA = ?, ID_MODALIDAD = ?, ID_TIPO_COLEGIO = ?,
        ID_ZONA = ?, ID_CATEGORIA_ICFES = ?, ID_SEXO = ?,
        ID_GRUPO_ETNICO = ?, ID_DISCAPACIDAD = ?, ID_GRUPO_SISBEN = ?,
        PUNTAJE_ICFES = ?, ANO_GRADUACION = ?
      WHERE ID_REGISTRO = ?`,
      [
        body.nombre, body.apellido, body.documento,
        body.fecha_nacimiento || null, body.correo || null, body.telefono || null,
        body.id_convocatoria || null, body.id_localidad || null,
        body.id_institucion || null, body.id_programa || null,
        body.id_modalidad || null, body.id_tipo_colegio || null,
        body.id_zona || null, body.id_categoria_icfes || null,
        body.id_sexo || null, body.id_grupo_etnico || null,
        body.id_discapacidad || null, body.id_grupo_sisben || null,
        body.puntaje_icfes || null, body.ano_graduacion || null,
        body.id_registro,
      ]
    );
    return Response.json({ mensaje: "Beneficiario actualizado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    await db.query("DELETE FROM TABLA_MAESTRA WHERE ID_REGISTRO = ?", [body.id_registro]);
    return Response.json({ mensaje: "Beneficiario eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}