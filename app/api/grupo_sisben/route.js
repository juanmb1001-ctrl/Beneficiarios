import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await db.query(
        "SELECT * FROM GRUPO_SISBEN WHERE ID_GRUPO_SISBEN = ?",
        [id]
      );
      return Response.json(rows);
    }

    const [rows] = await db.query("SELECT * FROM GRUPO_SISBEN");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    await db.query(
      "INSERT INTO GRUPO_SISBEN (ID_GRUPO_SISBEN, NOMBRE_GRUPO) VALUES (?, ?)",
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
      "UPDATE GRUPO_SISBEN SET NOMBRE_GRUPO = ? WHERE ID_GRUPO_SISBEN = ?",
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
      "DELETE FROM GRUPO_SISBEN WHERE ID_GRUPO_SISBEN = ?",
      [body.id]
    );

    return Response.json({ mensaje: "Eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}