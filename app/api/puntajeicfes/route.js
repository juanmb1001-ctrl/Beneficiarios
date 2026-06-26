import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (id) {
      const [rows] = await db.query("SELECT * FROM PUNTAJEICFES WHERE Id_Categoria = ?", [id]);
      return Response.json(rows);
    }
    const [rows] = await db.query("SELECT * FROM PUNTAJEICFES");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await db.query("INSERT INTO PUNTAJEICFES (Id_Categoria, Rango) VALUES (?, ?)", [body.id, body.rango]);
    return Response.json({ mensaje: "Categoría insertada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    await db.query("UPDATE PUNTAJEICFES SET Rango = ? WHERE Id_Categoria = ?", [body.rango, body.id]);
    return Response.json({ mensaje: "Categoría actualizada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    await db.query("DELETE FROM PUNTAJEICFES WHERE Id_Categoria = ?", [body.id]);
    return Response.json({ mensaje: "Categoría eliminada correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}