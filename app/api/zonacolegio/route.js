import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (id) {
      const [rows] = await db.query("SELECT * FROM ZONACOLEGIO WHERE Id_Zona = ?", [id]);
      return Response.json(rows);
    }
    const [rows] = await db.query("SELECT * FROM ZONACOLEGIO");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await db.query("INSERT INTO ZONACOLEGIO (Id_Zona, Nombre_Zona) VALUES (?, ?)", [body.id, body.nombre]);
    return Response.json({ mensaje: "Zona insertada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    await db.query("UPDATE ZONACOLEGIO SET Nombre_Zona = ? WHERE Id_Zona = ?", [body.nombre, body.id]);
    return Response.json({ mensaje: "Zona actualizada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    await db.query("DELETE FROM ZONACOLEGIO WHERE Id_Zona = ?", [body.id]);
    return Response.json({ mensaje: "Zona eliminada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}