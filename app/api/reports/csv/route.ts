import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionsParam = searchParams.get("sessions");
    const profileName = searchParams.get("profile") || "Usuario";

    let sessions = [];
    if (sessionsParam) {
      try {
        sessions = JSON.parse(decodeURIComponent(sessionsParam));
      } catch (e) {
        console.error("Error parsing sessions", e);
      }
    }

    // Default mock data if no sessions provided (for API testing)
    if (sessions.length === 0) {
      sessions = [
        { id: "s-1", blockName: "Estudio de Algoritmos", durationMinutes: 25, completedAt: "2026-06-24T09:00:00Z", type: "study", category: "Programación", notes: "Análisis de complejidad Big O", syncedToGoogleCalendar: true },
        { id: "s-2", blockName: "Diseño de Interfaz", durationMinutes: 50, completedAt: "2026-06-24T10:15:00Z", type: "study", category: "Diseño", notes: "Creación de la paleta de colores premium", syncedToGoogleCalendar: true },
        { id: "s-3", blockName: "Pausa de Café", durationMinutes: 5, completedAt: "2026-06-24T11:05:00Z", type: "break", category: "Descanso", notes: "Estiramiento y agua", syncedToGoogleCalendar: false }
      ];
    }

    // Generate CSV contents with detailed professional headers
    const headers = [
      "ID de Sesión",
      "Perfil de Enfoque",
      "Nombre del Bloque",
      "Categoría",
      "Tipo de Bloque",
      "Duración (Minutos)",
      "Fecha y Hora de Finalización",
      "Notas Adicionales",
      "Sincronizado a Google Calendar"
    ];

    const escapeCsvValue = (val: any) => {
      if (val === undefined || val === null) return '""';
      const strVal = String(val);
      // Escape inner quotes by doubling them, then wrap in quotes if containing quotes, commas, or newlines
      if (strVal.includes('"') || strVal.includes(",") || strVal.includes("\n") || strVal.includes("\r")) {
        return `"${strVal.replace(/"/g, '""')}"`;
      }
      return `"${strVal}"`;
    };

    const rows = sessions.map((s: any) => [
      escapeCsvValue(s.id),
      escapeCsvValue(profileName),
      escapeCsvValue(s.blockName),
      escapeCsvValue(s.category || "General"),
      escapeCsvValue(s.type === "study" ? "Enfoque (Estudio)" : "Descanso"),
      escapeCsvValue(s.durationMinutes),
      escapeCsvValue(s.completedAt ? new Date(s.completedAt).toLocaleString("es-ES") : "N/A"),
      escapeCsvValue(s.notes || ""),
      escapeCsvValue(s.syncedToGoogleCalendar ? "Sí" : "No")
    ]);

    // Use standard CSV line endings and prepend UTF-8 Byte Order Mark (BOM) for perfect Excel rendering
    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((r: any) => r.join(","))].join("\r\n");

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="reporte_productividad_${profileName.toLowerCase().replace(/[^a-z0-9]/g, "_")}.csv"`
      }
    });
  } catch (err: any) {
    return NextResponse.json({ error: "No se pudo generar el reporte CSV", details: err.message }, { status: 500 });
  }
}
