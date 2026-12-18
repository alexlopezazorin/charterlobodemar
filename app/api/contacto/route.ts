import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const TIPOS_SALIDA = new Set([
  "Atardecer Lobo de Mar Premium (3 horas)",
  "Escapada Katmandú (4 horas)",
  "Travesía Lobo de Mar (6 horas)",
  "Gran Travesía Lobo de Mar (8 horas)",
  "Salida a medida",
]);

function textoSeguro(valor: unknown, maximo: number) {
  return typeof valor === "string" ? valor.trim().slice(0, maximo) : "";
}

function escaparHtml(valor: string) {
  return valor.replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[caracter] ?? caracter);
}

export async function POST(req: Request) {
  let datos: Record<string, unknown>;
  try {
    datos = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Datos no válidos" }, { status: 400 });
  }

  const nombre = textoSeguro(datos.nombre, 100);
  const email = textoSeguro(datos.email, 254);
  const telefono = textoSeguro(datos.telefono, 30);
  const fecha = textoSeguro(datos.fecha, 10);
  const tipoSalida = textoSeguro(datos.tipoSalida, 50);
  const personas = Number(datos.personas);
  const mensaje = textoSeguro(datos.mensaje, 2000);

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const telefonoValido = /^[+()\d\s-]{6,30}$/.test(telefono);
  const fechaValida = /^\d{4}-\d{2}-\d{2}$/.test(fecha) && !Number.isNaN(Date.parse(fecha));

  if (
    !nombre ||
    !emailValido ||
    !telefonoValido ||
    !fechaValida ||
    !TIPOS_SALIDA.has(tipoSalida) ||
    !Number.isInteger(personas) ||
    personas < 1 ||
    personas > 6
  ) {
    return NextResponse.json({ ok: false, error: "Revisa los campos del formulario" }, { status: 400 });
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, GMAIL_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !GMAIL_TO) {
    return NextResponse.json({ ok: false, error: "Formulario no disponible" }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  const filas: Array<[string, string]> = [
    ["Nombre", nombre],
    ["Email", email],
    ["Teléfono", telefono],
    ["Fecha deseada", fecha],
    ["Tipo de salida", tipoSalida],
    ["Número de personas", String(personas)],
    ["Mensaje", mensaje || "Sin mensaje adicional"],
  ];

  try {
    await transporter.sendMail({
      from: `"Charter Lobo de Mar" <${GMAIL_USER}>`,
      to: GMAIL_TO,
      replyTo: email,
      subject: `Nueva consulta web: ${tipoSalida} · ${fecha}`,
      text: filas.map(([campo, valor]) => `${campo}: ${valor}`).join("\n"),
      html: `<h2>Nueva consulta desde la web</h2>${filas
        .map(([campo, valor]) => `<p><strong>${campo}:</strong> ${escaparHtml(valor).replace(/\n/g, "<br>")}</p>`)
        .join("")}`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "No se pudo enviar la consulta" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
