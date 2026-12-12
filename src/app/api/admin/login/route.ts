
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";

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

export async function POST(request: Request) {
  try {
    if (!process.env.SESSION_PASSWORD || !process.env.ADMIN_PASSWORD_HASH) {
      return NextResponse.json(
        { error: "Login administrativo não configurado." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const password = String(body.password ?? "");

    if (!password || password.length > 200) {
      return NextResponse.json(
        { error: "Senha inválida." },
        { status: 400 }
      );
    }

    const valid = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH
    );

    if (!valid) {
      return NextResponse.json(
        { error: "Senha incorreta." },
        { status: 401 }
      );
    }

    const session = await getIronSession<SessionData>(
      await cookies(),
      sessionOptions
    );

    session.admin = true;
    await session.save();

    return NextResponse.json({ message: "Login realizado com sucesso!" });
  } catch {
    return NextResponse.json(
      { error: "Não foi possível realizar o login." },
      { status: 500 }
    );
  }
}
