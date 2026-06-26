import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (id) {
      const [rows] = await db.query("SELECT * FROM TIPOCOLEGIO WHERE Id_Tipo = ?", [id]);
      return Response.json(rows);
    }
    const [rows] = await db.query("SELECT * FROM TIPOCOLEGIO");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await db.query("INSERT INTO TIPOCOLEGIO (Id_Tipo, Nombre_Tipo) VALUES (?, ?)", [body.id, body.nombre]);
    return Response.json({ mensaje: "Tipo de colegio insertado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    await db.query("UPDATE TIPOCOLEGIO SET Nombre_Tipo = ? WHERE Id_Tipo = ?", [body.nombre, body.id]);
    return Response.json({ mensaje: "Tipo de colegio actualizado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    await db.query("DELETE FROM TIPOCOLEGIO WHERE Id_Tipo = ?", [body.id]);
    return Response.json({ mensaje: "Tipo de colegio eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}