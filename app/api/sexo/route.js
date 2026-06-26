import db from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (id) {
      const [rows] = await db.query("SELECT * FROM SEXO WHERE Id_Sex = ?", [id]);
      return Response.json(rows);
    }
    const [rows] = await db.query("SELECT * FROM SEXO");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await db.query("INSERT INTO SEXO (Id_Sex, Sexo) VALUES (?, ?)", [body.id, body.nombre]);
    return Response.json({ mensaje: "Sexo insertado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    await db.query("UPDATE SEXO SET Sexo = ? WHERE Id_Sex = ?", [body.nombre, body.id]);
    return Response.json({ mensaje: "Sexo actualizado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    await db.query("DELETE FROM SEXO WHERE Id_Sex = ?", [body.id]);
    return Response.json({ mensaje: "Sexo eliminado correctamente" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}