import fs from 'fs';
import path from 'path';
import { jsPDF } from 'jspdf';
import autoTable, { CellHookData } from 'jspdf-autotable';
import {
    formatearCedulaUY,
    formatearNombreApellidoPrimero,
} from '@/lib/cedula';
import {
    AlturaRenglonCanasta,
    getConfigListaCanasta,
    SocioCanasta,
    TipoListaCanasta,
} from '@/lib/canastas';

let cachedLogoDataUri: string | null | undefined;

function getLogoDataUri(): string | null {
    if (cachedLogoDataUri !== undefined) {
        return cachedLogoDataUri;
    }

    const candidates = [
        path.join(process.cwd(), 'public', 'images', 'logo-email.png'),
        path.join(process.cwd(), 'public', 'images', 'logo-circulo-policial.png'),
    ];

    for (const filePath of candidates) {
        try {
            if (fs.existsSync(filePath)) {
                const buffer = fs.readFileSync(filePath);
                cachedLogoDataUri = `data:image/png;base64,${buffer.toString('base64')}`;
                return cachedLogoDataUri;
            }
        } catch {
            // Intentar siguiente alternativa
        }
    }

    cachedLogoDataUri = null;
    return null;
}

export interface BuildCanastasPdfParams {
    lista: TipoListaCanasta;
    socios: SocioCanasta[];
    anio: number;
    altura: AlturaRenglonCanasta;
}

/**
 * Genera el PDF A4 apaisado de una lista de entrega de canastas navideñas
 * con renglones amplios para escritura manuscrita y firma presencial.
 */
export function buildCanastasPdfBuffer({
    lista,
    socios,
    anio,
    altura,
}: BuildCanastasPdfParams): Uint8Array {
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
    });

    const config = getConfigListaCanasta(lista, anio);
    const totalBajas = socios.filter((s) => s.estado === 'baja').length;
    const faltanDatos = socios.filter(
        (s) => !s.telefono?.trim() || !s.email?.trim() || !s.direccion?.trim()
    ).length;

    const fechaEmision = new Date().toLocaleString('es-UY', {
        timeZone: 'America/Montevideo',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    const logoDataUri = getLogoDataUri();

    if (socios.length === 0) {
        doc.setDrawColor(203, 213, 225);
        doc.setFillColor(248, 250, 252);
        doc.roundedRect(10, 40, 277, 26, 2, 2, 'FD');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(11);
        doc.setTextColor(71, 85, 105);
        doc.text('No hay socios registrados en esta lista.', 148.5, 55, {
            align: 'center',
        });
    } else {
        const bodyRows = socios.map((socio, index) => {
            const cedula = formatearCedulaUY(socio.cedula, socio.digito_verificador);
            const nombreBase = formatearNombreApellidoPrimero(socio.nombre).toUpperCase();
            const nombre =
                socio.estado === 'baja' ? `${nombreBase}\n[BAJA ${anio}]` : nombreBase;
            const tel = socio.telefono?.trim() || 'Completar tel.:';
            const mail = socio.email?.trim() || 'Completar correo:';
            const dir =
                [socio.direccion?.trim(), socio.localidad?.trim()]
                    .filter(Boolean)
                    .join(' - ') || 'Completar dirección:';

            return [String(index + 1), cedula, nombre, tel, mail, dir, ''];
        });

        const minCellHeight = altura === 'extra' ? 32 : 26;

        autoTable(doc, {
            startY: 34,
            margin: { top: 34, right: 10, bottom: 14, left: 10 },
            showHead: 'everyPage',
            rowPageBreak: 'avoid',
            theme: 'grid',
            head: [
                [
                    '#',
                    'CÉDULA',
                    'NOMBRE Y APELLIDO',
                    'TELÉFONO / CELULAR',
                    'CORREO ELECTRÓNICO',
                    'DIRECCIÓN Y LOCALIDAD',
                    'FIRMA RETIRO CANASTA',
                ],
            ],
            body: bodyRows,
            styles: {
                font: 'helvetica',
                fontSize: 12.5,
                textColor: [15, 23, 42],
                lineColor: [71, 85, 105],
                lineWidth: 0.25,
                valign: 'top',
                overflow: 'linebreak',
                cellPadding: { top: 2.4, right: 2.2, bottom: 6, left: 2.2 },
                minCellHeight,
            },
            headStyles: {
                fillColor: [0, 43, 73],
                textColor: [255, 255, 255],
                fontStyle: 'bold',
                fontSize: 10.5,
                minCellHeight: 11,
                valign: 'middle',
                cellPadding: { top: 2.2, right: 2, bottom: 2.2, left: 2 },
            },
            columnStyles: {
                0: { cellWidth: 11, halign: 'center', valign: 'middle', fontStyle: 'bold', textColor: [100, 116, 139] },
                1: { cellWidth: 33, halign: 'center', fontStyle: 'bold' },
                2: { cellWidth: 56, halign: 'left', fontStyle: 'bold' },
                3: { cellWidth: 36, halign: 'left' },
                4: { cellWidth: 52, halign: 'left', fontSize: 10.5 },
                5: { cellWidth: 53, halign: 'left', fontSize: 11.5 },
                6: { cellWidth: 36, halign: 'center' },
            },
            didParseCell: (data: CellHookData) => {
                if (data.section === 'head') {
                    if (
                        data.column.index === 0 ||
                        data.column.index === 1 ||
                        data.column.index === 6
                    ) {
                        data.cell.styles.halign = 'center';
                    }
                    return;
                }

                if (data.section !== 'body') return;

                const socio = socios[data.row.index];
                if (!socio) return;

                if (data.column.index === 2 && socio.estado === 'baja') {
                    data.cell.styles.textColor = [153, 27, 27];
                }

                const telFalta = !socio.telefono?.trim();
                const mailFalta = !socio.email?.trim();
                const dirFalta = ![socio.direccion?.trim(), socio.localidad?.trim()]
                    .filter(Boolean)
                    .join(' - ');

                if (
                    (data.column.index === 3 && telFalta) ||
                    (data.column.index === 4 && mailFalta) ||
                    (data.column.index === 5 && dirFalta)
                ) {
                    data.cell.styles.fillColor = [255, 251, 235];
                    data.cell.styles.textColor = [180, 83, 9];
                    data.cell.styles.fontStyle = 'italic';
                    data.cell.styles.fontSize = 10.5;
                }
            },
            didDrawCell: (data: CellHookData) => {
                if (data.section !== 'body' || data.column.index === 0) return;

                const lineY = data.cell.y + data.cell.height - 3.5;
                const startX = data.cell.x + 2;
                const endX = data.cell.x + data.cell.width - 2;

                if (endX > startX) {
                    doc.setDrawColor(148, 163, 184);
                    doc.setLineWidth(0.2);
                    doc.setLineDashPattern([0.8, 1.2], 0);
                    doc.line(startX, lineY, endX, lineY);
                    doc.setLineDashPattern([], 0);
                }
            },
        });
    }

    const totalPages = doc.getNumberOfPages();
    const resumenTotal =
        totalBajas > 0
            ? `Total en lista: ${socios.length} (incluye ${totalBajas} baja${totalBajas === 1 ? '' : 's'} ${anio})`
            : `Total en lista: ${socios.length}`;

    for (let page = 1; page <= totalPages; page++) {
        doc.setPage(page);

        const textStartX = logoDataUri ? 29 : 10;
        if (logoDataUri) {
            try {
                doc.addImage(logoDataUri, 'PNG', 10, 7, 16, 16);
            } catch {
                // Continuar sin logo si fallara la decodificación de imagen
            }
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14.5);
        doc.setTextColor(0, 43, 73);
        doc.text('CÍRCULO POLICIAL GENERAL JOSÉ ARTIGAS — SAN JOSÉ', textStartX, 12);

        doc.setFontSize(12);
        doc.setTextColor(139, 0, 0);
        doc.text(config.titulo, textStartX, 18.2);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(71, 85, 105);
        doc.text('Ordenado por Cédula de Identidad (menor a mayor)', textStartX, 24);

        // Bloque derecho de resumen
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(15, 23, 42);
        doc.text(resumenTotal, 287, 12, { align: 'right' });

        doc.setTextColor(180, 83, 9);
        doc.text(`Con datos a completar: ${faltanDatos}`, 287, 17.8, { align: 'right' });

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text(`Emisión: ${fechaEmision}`, 287, 23.5, { align: 'right' });

        // Línea divisoria dorada institucional
        doc.setDrawColor(212, 175, 55);
        doc.setLineWidth(0.7);
        doc.line(10, 28.5, 287, 28.5);

        // Pie de página
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(100, 116, 139);
        doc.text(
            `Círculo Policial San José · ${config.nombreCorto} · Canastas Navideñas ${anio} · Celdas sombreadas = dato faltante`,
            10,
            202
        );
        doc.text(`Página ${page} de ${totalPages}`, 287, 202, { align: 'right' });
    }

    return new Uint8Array(doc.output('arraybuffer'));
}
