import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await db.query(
        "SELECT * FROM TABLA_MAESTRA WHERE ID_REGISTRO = ?",
        [id]
      );
      return Response.json(rows);
    }

    const [rows] = await db.query("SELECT * FROM TABLA_MAESTRA");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    await db.query(
      `INSERT INTO TABLA_MAESTRA
      (
        NOMBRE,
        APELLIDO,
        DOCUMENTO,
        FECHA_NACIMIENTO,
        CORREO,
        TELEFONO,
        ID_CONVOCATORIA,
        ID_LOCALIDAD,
        ID_INSTITUCION,
        ID_PROGRAMA,
        ID_MODALIDAD,
        ID_TIPO_COLEGIO,
        ID_ZONA,
        ID_CATEGORIA_ICFES,
        ID_SEXO,
        ID_GRUPO_ETNICO,
        ID_DISCAPACIDAD,
        ID_GRUPO_SISBEN,
        PUNTAJE_ICFES,
        ANO_GRADUACION
      )
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        body.nombre,
        body.apellido,
        body.documento,
        body.fecha_nacimiento,
        body.correo,
        body.telefono,
        body.id_convocatoria,
        body.id_localidad,
        body.id_institucion,
        body.id_programa,
        body.id_modalidad,
        body.id_tipo_colegio,
        body.id_zona,
        body.id_categoria_icfes,
        body.id_sexo,
        body.id_grupo_etnico,
        body.id_discapacidad,
        body.id_grupo_sisben,
        body.puntaje_icfes,
        body.ano_graduacion
      ]
    );

    return Response.json({ mensaje: "Insertado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();

    await db.query(
      `UPDATE TABLA_MAESTRA SET
        NOMBRE=?,
        APELLIDO=?,
        DOCUMENTO=?,
        FECHA_NACIMIENTO=?,
        CORREO=?,
        TELEFONO=?,
        ID_CONVOCATORIA=?,
        ID_LOCALIDAD=?,
        ID_INSTITUCION=?,
        ID_PROGRAMA=?,
        ID_MODALIDAD=?,
        ID_TIPO_COLEGIO=?,
        ID_ZONA=?,
        ID_CATEGORIA_ICFES=?,
        ID_SEXO=?,
        ID_GRUPO_ETNICO=?,
        ID_DISCAPACIDAD=?,
        ID_GRUPO_SISBEN=?,
        PUNTAJE_ICFES=?,
        ANO_GRADUACION=?
      WHERE ID_REGISTRO=?`,
      [
        body.nombre,
        body.apellido,
        body.documento,
        body.fecha_nacimiento,
        body.correo,
        body.telefono,
        body.id_convocatoria,
        body.id_localidad,
        body.id_institucion,
        body.id_programa,
        body.id_modalidad,
        body.id_tipo_colegio,
        body.id_zona,
        body.id_categoria_icfes,
        body.id_sexo,
        body.id_grupo_etnico,
        body.id_discapacidad,
        body.id_grupo_sisben,
        body.puntaje_icfes,
        body.ano_graduacion,
        body.id_registro
      ]
    );

    return Response.json({ mensaje: "Actualizado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();

    await db.query(
      "DELETE FROM TABLA_MAESTRA WHERE ID_REGISTRO = ?",
      [body.id_registro]
    );

    return Response.json({ mensaje: "Eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}