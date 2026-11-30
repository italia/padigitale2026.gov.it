import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const revalidateToken = request.headers.get("x-revalidate-token");
    const expectedToken = process.env.X_REVALIDATE_TOKEN;

    if (
      !expectedToken ||
      !revalidateToken ||
      revalidateToken !== expectedToken
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();
    const slug = data.entity.attributes.slug;

    if (slug) {
      revalidatePath(`/${slug}`);

      // Gestione caso speciale. Dal momento che le notizie sono usate come
      // reference, se queste vengono pubblicate andrà rivalidata anche la
      // pagina che le referenzia.
      if (slug.includes("notizie")) {
        revalidatePath("/novita");
      }

      return NextResponse.json({
        revalidate: true,
        slug: `/${slug}`,
        timestamp: Date.now(),
      });
    }

    return NextResponse.json({
      revalidate: false,
      slug: null,
      timestamp: Date.now(),
    });
  } catch {
    return NextResponse.json({
      revalidate: false,
      slug: null,
      timestamp: Date.now(),
    });
  }
}
