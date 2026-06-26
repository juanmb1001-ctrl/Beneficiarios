import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await db.query(
        "SELECT * FROM DISCAPACIDAD WHERE Id_Discapacidad = ?",
        [id]
      );
      return Response.json(rows);
    }

    const [rows] = await db.query("SELECT * FROM DISCAPACIDAD");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    await db.query(
      "INSERT INTO DISCAPACIDAD (Id_Discapacidad, Discapacidad) VALUES (?, ?)",
      [body.id, body.discapacidad]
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
      "UPDATE DISCAPACIDAD SET Discapacidad = ? WHERE Id_Discapacidad = ?",
      [body.discapacidad, body.id]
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
      "DELETE FROM DISCAPACIDAD WHERE Id_Discapacidad = ?",
      [body.id]
    );

    return Response.json({ mensaje: "Eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}