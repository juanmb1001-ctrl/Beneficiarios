import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await db.query(
        "SELECT * FROM CONVOCATORIA WHERE ID_CONVOCATORIA = ?",
        [id]
      );
      return Response.json(rows);
    }

    const [rows] = await db.query("SELECT * FROM CONVOCATORIA");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    await db.query(
      "INSERT INTO CONVOCATORIA (ID_CONVOCATORIA, NOMBRE_CONVOCATORIA) VALUES (?, ?)",
      [body.id, body.nombre]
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
      "UPDATE CONVOCATORIA SET NOMBRE_CONVOCATORIA = ? WHERE ID_CONVOCATORIA = ?",
      [body.nombre, body.id]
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
      "DELETE FROM CONVOCATORIA WHERE ID_CONVOCATORIA = ?",
      [body.id]
    );

    return Response.json({ mensaje: "Eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}