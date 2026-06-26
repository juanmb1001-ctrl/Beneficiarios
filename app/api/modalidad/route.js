import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (id) {
      const [rows] = await db.query("SELECT * FROM MODALIDAD WHERE Id_Modalidad = ?", [id]);
      return Response.json(rows);
    }
    const [rows] = await db.query("SELECT * FROM MODALIDAD");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await db.query("INSERT INTO MODALIDAD (Id_Modalidad, Nombre_Modalidad) VALUES (?, ?)", [body.id, body.nombre]);
    return Response.json({ mensaje: "Modalidad insertada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    await db.query("UPDATE MODALIDAD SET Nombre_Modalidad = ? WHERE Id_Modalidad = ?", [body.nombre, body.id]);
    return Response.json({ mensaje: "Modalidad actualizada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    await db.query("DELETE FROM MODALIDAD WHERE Id_Modalidad = ?", [body.id]);
    return Response.json({ mensaje: "Modalidad eliminada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}