import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await db.query(
        "SELECT * FROM GRUPOETNICO WHERE Id_Grupo_Etnico = ?",
        [id]
      );
      return Response.json(rows);
    }

    const [rows] = await db.query("SELECT * FROM GRUPOETNICO");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    await db.query(
      "INSERT INTO GRUPOETNICO (Id_Grupo_Etnico, Nombre_Grupo_Etnico) VALUES (?, ?)",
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
      "UPDATE GRUPOETNICO SET Nombre_Grupo_Etnico = ? WHERE Id_Grupo_Etnico = ?",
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
      "DELETE FROM GRUPOETNICO WHERE Id_Grupo_Etnico = ?",
      [body.id]
    );

    return Response.json({ mensaje: "Eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}