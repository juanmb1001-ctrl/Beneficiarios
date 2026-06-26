import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await db.query(
        "SELECT * FROM PROGRAMAS WHERE Id_Programa = ?",
        [id]
      );
      return Response.json(rows);
    }

    const [rows] = await db.query("SELECT * FROM PROGRAMAS");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await db.query(
      "INSERT INTO PROGRAMAS (Id_Programa, Nombre_Programa) VALUES (?, ?)",
      [body.id, body.nombre]
    );
    return Response.json({ mensaje: "Programa insertado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    await db.query(
      "UPDATE PROGRAMAS SET Nombre_Programa = ? WHERE Id_Programa = ?",
      [body.nombre, body.id]
    );
    return Response.json({ mensaje: "Programa actualizado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    await db.query(
      "DELETE FROM PROGRAMAS WHERE Id_Programa = ?",
      [body.id]
    );
    return Response.json({ mensaje: "Programa eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}