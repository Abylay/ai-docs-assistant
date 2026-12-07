import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/db";

export async function GET() {
    await connection();
    try {
        const result = await db.execute(
            sql`select extversion from pg_extension where extname = 'vector'`,
        );
        const pgvector = result.rows[0]?.extversion ?? null;
        return Response.json({ ok:true, database: "connected", pgvector });
    } catch (error) {
        console.error(error);
        return Response.json({ ok:false, database: "error" }, { status: 500 });
    }
}