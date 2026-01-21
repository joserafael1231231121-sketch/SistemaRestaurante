import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// GET - Listar ingredientes
export async function GET(request) {
  try {
    const ingredients = await sql`
      SELECT * FROM ingredients
      ORDER BY name
    `;

    return Response.json({ ingredients });
  } catch (error) {
    console.error("Error fetching ingredients:", error);
    return Response.json(
      { error: "Error al obtener ingredientes" },
      { status: 500 },
    );
  }
}

// POST - Crear ingrediente
export async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "No autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const { name, available } = body;

    if (!name) {
      return Response.json({ error: "Nombre es requerido" }, { status: 400 });
    }

    const [ingredient] = await sql`
      INSERT INTO ingredients (name, available)
      VALUES (${name}, ${available !== undefined ? available : true})
      RETURNING *
    `;

    return Response.json({ ingredient }, { status: 201 });
  } catch (error) {
    console.error("Error creating ingredient:", error);
    return Response.json(
      { error: "Error al crear ingrediente" },
      { status: 500 },
    );
  }
}
