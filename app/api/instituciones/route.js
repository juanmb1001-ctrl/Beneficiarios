import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await db.query(
        "SELECT * FROM INSTITUCIONSUPERIOR WHERE Id_Institucion = ?",
        [id]
      );
      return Response.json(rows);
    }

    const [rows] = await db.query("SELECT * FROM INSTITUCIONSUPERIOR");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    await db.query(
      "INSERT INTO INSTITUCIONSUPERIOR (Id_Institucion, Nombre_Institucion) VALUES (?, ?)",
      [body.id, body.nombre]
    );

    return Response.json({ mensaje: "Institución insertada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();

    await db.query(
      "UPDATE INSTITUCIONSUPERIOR SET Nombre_Institucion = ? WHERE Id_Institucion = ?",
      [body.nombre, body.id]
    );

    return Response.json({ mensaje: "Institución actualizada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();

    await db.query(
      "DELETE FROM INSTITUCIONSUPERIOR WHERE Id_Institucion = ?",
      [body.id]
    );

    return Response.json({ mensaje: "Institución eliminada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}