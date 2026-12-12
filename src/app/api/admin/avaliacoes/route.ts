
import { NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import db from "@/lib/db";

export const runtime = "nodejs";

type SessionData = {
  admin?: boolean;
};

const sessionOptions = {
  password: process.env.SESSION_PASSWORD!,
  cookieName: "rv-admin-session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
  },
};

async function isAdmin() {
  const session = await getIronSession<SessionData>(
    await cookies(),
    sessionOptions
  );

  return session.admin === true;
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json(
      { error: "Não autorizado." },
      { status: 401 }
    );
  }

  const reviews = db.prepare(`
    SELECT id, name, rating, comment, status, created_at
    FROM reviews
    ORDER BY created_at DESC
  `).all();

  return NextResponse.json(reviews);
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json(
      { error: "Não autorizado." },
      { status: 401 }
    );
  }

  const body = await request.json();
  const id = Number(body.id);
  const status = body.status;

  if (
    !Number.isInteger(id) ||
    !["approved", "rejected"].includes(status)
  ) {
    return NextResponse.json(
      { error: "Dados inválidos." },
      { status: 400 }
    );
  }

  const result = db.prepare(`
    UPDATE reviews
    SET status = ?
    WHERE id = ?
  `).run(status, id);

  if (result.changes === 0) {
    return NextResponse.json(
      { error: "Avaliação não encontrada." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Avaliação atualizada com sucesso.",
  });
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json(
      { error: "Não autorizado." },
      { status: 401 }
    );
  }

  const body = await request.json();
  const id = Number(body.id);

  if (!Number.isInteger(id)) {
    return NextResponse.json(
      { error: "ID inválido." },
      { status: 400 }
    );
  }

  const result = db.prepare(`
    DELETE FROM reviews
    WHERE id = ?
  `).run(id);

  if (result.changes === 0) {
    return NextResponse.json(
      { error: "Avaliação não encontrada." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Avaliação excluída com sucesso.",
  });
}
