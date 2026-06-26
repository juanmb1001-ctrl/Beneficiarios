import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const [rows] = await db.query(
        "SELECT * FROM LOCALIDAD WHERE Id_Localidad = ?",
        [id]
      );

      return Response.json(rows);
    }

    const [rows] = await db.query(
      "SELECT * FROM LOCALIDAD"
    );

    return Response.json(rows);
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    await db.query(
      "INSERT INTO LOCALIDAD (Id_Localidad, Nombre_Localidad) VALUES (?, ?)",
      [body.id, body.nombre]
    );

    return Response.json({ mensaje: "Insertado correctamente" });
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();

    await db.query(
      "UPDATE LOCALIDAD SET Nombre_Localidad = ? WHERE Id_Localidad = ?",
      [body.nombre, body.id]
    );

    return Response.json({ mensaje: "Actualizado correctamente" });
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();

    await db.query(
      "DELETE FROM LOCALIDAD WHERE Id_Localidad = ?",
      [body.id]
    );

    return Response.json({ mensaje: "Eliminado correctamente" });
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}