'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Container, Row, Col, Form, FormGroup, Label, Input, Button, Alert, Spinner } from 'reactstrap';
import { CheckCircle2, Upload, AlertCircle, Copy, Check, Landmark } from 'lucide-react';
import Link from 'next/link';
import { artiguistaColors } from '@/styles/colors';
import PageMasthead from '@/components/layout/PageMasthead';

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const MAX_INPUT_IMAGE_BYTES = 20 * 1024 * 1024;

async function canvasToJpegFile(
    bitmap: ImageBitmap,
    originalName: string,
    maxDimension: number,
    quality: number
): Promise<File | null> {
    const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
    const targetWidth = Math.max(1, Math.round(bitmap.width * scale));
    const targetHeight = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/jpeg', quality)
    );
    if (!blob) return null;

    const baseName = originalName.replace(/\.[^.]+$/, '') || 'comprobante';
    return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' });
}

async function compressReceiptImage(file: File): Promise<File> {
    if (!file.type.startsWith('image/') || file.size <= 400 * 1024) {
        return file;
    }

    try {
        const bitmap = await createImageBitmap(file);
        try {
            const firstPass = await canvasToJpegFile(bitmap, file.name, 1600, 0.82);
            if (firstPass && firstPass.size <= 3.8 * 1024 * 1024) {
                return firstPass.size < file.size ? firstPass : file;
            }
            const secondPass = await canvasToJpegFile(bitmap, file.name, 1280, 0.72);
            if (secondPass) {
                return secondPass.size < file.size ? secondPass : file;
            }
            return firstPass || file;
        } finally {
            bitmap.close();
        }
    } catch {
        return file;
    }
}

function ReportarPagoForm() {
    const searchParams = useSearchParams();
    const ciParam = searchParams.get('ci') || '';

    const [cedula, setCedula] = useState(ciParam);
    const initializedCiRef = useRef(Boolean(ciParam));
    const [cantidadMeses, setCantidadMeses] = useState<number>(1);
    const [observaciones, setObservaciones] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [compressing, setCompressing] = useState(false);

    const [loading, setLoading] = useState(false);
    const [successData, setSuccessData] = useState<{
        message: string;
        nombreSocio?: string;
        cantidadMeses?: number;
        montoTotal?: number;
        periodosDetalle?: string;
    } | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [copiedAccount, setCopiedAccount] = useState(false);

    useEffect(() => {
        if (!initializedCiRef.current && ciParam) {
            setCedula(ciParam);
            initializedCiRef.current = true;
        }
    }, [ciParam]);

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const montoTotal = cantidadMeses * 140;

    const handleCopyAccount = () => {
        navigator.clipboard.writeText('00157972800001');
        setCopiedAccount(true);
        setTimeout(() => setCopiedAccount(false), 2500);
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (!selected) {
            setFile(null);
            setPreviewUrl(null);
            return;
        }

        const isImage = selected.type.startsWith('image/');
        if (!isImage && selected.size > MAX_UPLOAD_BYTES) {
            setErrorMessage('El archivo PDF supera los 4 MB. Por favor subí un PDF más liviano o una captura de pantalla.');
            setFile(null);
            setPreviewUrl(null);
            return;
        }

        if (isImage && selected.size > MAX_INPUT_IMAGE_BYTES) {
            setErrorMessage('La imagen seleccionada supera los 20 MB.');
            setFile(null);
            setPreviewUrl(null);
            return;
        }

        setErrorMessage(null);
        let readyFile = selected;

        if (isImage) {
            setCompressing(true);
            try {
                readyFile = await compressReceiptImage(selected);
            } finally {
                setCompressing(false);
            }
        }

        if (readyFile.size > MAX_UPLOAD_BYTES) {
            setErrorMessage('El comprobante sigue superando los 4 MB tras optimizarlo. Probá con una captura de pantalla más liviana.');
            setFile(null);
            setPreviewUrl(null);
            return;
        }

        setFile(readyFile);
        if (readyFile.type.startsWith('image/')) {
            const url = URL.createObjectURL(readyFile);
            setPreviewUrl(url);
        } else {
            setPreviewUrl(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);

        const cleanCedula = cedula.replace(/\D/g, '');
        if (!cleanCedula || cleanCedula.length < 6) {
            setErrorMessage('Por favor ingresá tu cédula de identidad completa.');
            return;
        }

        if (!file) {
            setErrorMessage('Por favor adjuntá la foto o PDF del comprobante de transferencia.');
            return;
        }

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('cedula', cleanCedula);
            formData.append('cantidad_meses', String(cantidadMeses));
            formData.append('observaciones', observaciones);
            formData.append('comprobante', file);

            const res = await fetch('/api/pagos/reportar', {
                method: 'POST',
                body: formData,
            });

            if (res.status === 413) {
                throw new Error('El archivo es demasiado pesado para enviarse. Probá con una captura más liviana o un PDF menor a 4 MB.');
            }

            const contentType = res.headers.get('content-type') || '';
            if (!contentType.includes('application/json')) {
                throw new Error('El servidor devolvió una respuesta inesperada. Por favor reintentá en unos instantes.');
            }

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(data.error || 'Ocurrió un error al enviar el comprobante.');
            }

            setSuccessData({
                message: data.message,
                nombreSocio: data.nombreSocio,
                cantidadMeses: data.cantidadMeses,
                montoTotal: data.montoTotal,
                periodosDetalle: data.periodosDetalle,
            });
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Error de conexión. Por favor reintentá.';
            setErrorMessage(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <PageMasthead
                backLink={{ href: '/', label: 'Volver al inicio' }}
                title="Reportar pago de cuota social"
                description="Enviá el comprobante de tu transferencia BROU para su acreditación."
            />

            <section className="py-4 py-md-5">
                <Container>
                    <Row className="justify-content-center">
                        <Col xs={12} md={9} lg={7} xl={6}>
                            {/* Datos bancarios BROU */}
                            <div
                                className="editorial-card-static p-3 p-md-4 mb-4"
                                style={{ borderLeft: `3px solid ${artiguistaColors.azul}` }}
                            >
                                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                                    <div className="d-flex align-items-center gap-2 fw-bold" style={{ color: artiguistaColors.azul, fontSize: 'var(--text-sm)' }}>
                                        <Landmark size={17} />
                                        <span>Datos BROU oficiales</span>
                                    </div>
                                    <span className="fw-bold tabular-nums" style={{ color: artiguistaColors.negro, fontSize: 'var(--text-body)' }}>
                                        Cuota mensual: $ 140
                                    </span>
                                </div>

                                <div
                                    className="p-3 rounded-2 mb-2"
                                    style={{
                                        backgroundColor: artiguistaColors.superficieSutil,
                                        border: `1px solid ${artiguistaColors.gris[200]}`,
                                    }}
                                >
                                    <div className="d-flex justify-content-between align-items-center gap-2">
                                        <div>
                                            <div style={{ color: artiguistaColors.gris[600], fontSize: 'var(--text-sm)' }}>
                                                Caja de Ahorros en Pesos ($):
                                            </div>
                                            <div
                                                className="fw-bold tabular-nums"
                                                style={{
                                                    color: artiguistaColors.negro,
                                                    fontSize: 'var(--text-body)',
                                                    letterSpacing: '0.02em',
                                                }}
                                            >
                                                001579728-00001
                                            </div>
                                            <div className="tabular-nums" style={{ color: artiguistaColors.gris[600], fontSize: '0.8125rem' }}>
                                                Formato sin guion: 0015579728
                                            </div>
                                        </div>
                                        <Button
                                            color="light"
                                            size="sm"
                                            className="d-flex align-items-center gap-1 border text-nowrap"
                                            onClick={handleCopyAccount}
                                            title="Copiar número de cuenta"
                                            style={{ fontSize: '0.8125rem' }}
                                        >
                                            {copiedAccount ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                                            <span>{copiedAccount ? 'Copiado' : 'Copiar'}</span>
                                        </Button>
                                    </div>
                                </div>

                                <div style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                    <strong>Titular:</strong> CIRCULO POLICIAL GENERAL JOSE ARTIGAS
                                </div>
                            </div>

                            {successData ? (
                                <div className="editorial-card-static text-center p-4 p-md-5">
                                    <CheckCircle2 size={56} className="text-success mb-3" />
                                    <h2 className="fw-bold mb-2" style={{ color: artiguistaColors.negro, fontSize: 'var(--text-heading)' }}>
                                        Comprobante recibido con éxito
                                    </h2>
                                    {successData.nombreSocio && successData.nombreSocio !== 'Socio No Registrado en Padrón' && (
                                        <p className="fw-bold mb-3" style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}>
                                            Socio: {successData.nombreSocio}
                                        </p>
                                    )}
                                    <div
                                        className="rounded-2 p-3 my-3 text-start tabular-nums"
                                        style={{
                                            backgroundColor: artiguistaColors.superficieSutil,
                                            border: `1px solid ${artiguistaColors.gris[200]}`,
                                            fontSize: 'var(--text-sm)',
                                        }}
                                    >
                                        <div className="mb-1">
                                            <strong>Cuotas declaradas:</strong> {successData.cantidadMeses || 1}{' '}
                                            {(successData.cantidadMeses || 1) === 1 ? 'mes' : 'meses'} ($ {successData.montoTotal || 140})
                                        </div>
                                        {successData.periodosDetalle && (
                                            <div className="mb-1">
                                                <strong>Período asignado:</strong> {successData.periodosDetalle}
                                            </div>
                                        )}
                                        <div>
                                            <strong>Estado:</strong>{' '}
                                            <span className="fw-bold" style={{ color: artiguistaColors.doradoTexto }}>
                                                Pendiente de confirmación administrativa
                                            </span>
                                        </div>
                                    </div>
                                    <p className="mb-4 prose-limit mx-auto" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                        Muchas gracias. El comprobante fue enviado a la administración del Círculo Policial para su verificación y acreditación. Si abonaste varios meses juntos, no volverás a recibir recordatorios automáticos hasta tu próximo mes a vencer.
                                    </p>
                                    <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
                                        <Button
                                            type="button"
                                            className="editorial-pill-btn text-white px-4 py-2"
                                            style={{ backgroundColor: artiguistaColors.azul, fontSize: 'var(--text-sm)' }}
                                            onClick={() => {
                                                setSuccessData(null);
                                                setFile(null);
                                                setPreviewUrl(null);
                                                setObservaciones('');
                                                setCantidadMeses(1);
                                            }}
                                        >
                                            Reportar otro pago
                                        </Button>
                                        <Link
                                            href="/"
                                            className="btn rounded-pill px-4 py-2 fw-semibold"
                                            style={{
                                                border: `1px solid ${artiguistaColors.gris[200]}`,
                                                backgroundColor: '#FFFFFF',
                                                color: artiguistaColors.negro,
                                                fontSize: 'var(--text-sm)',
                                            }}
                                        >
                                            Volver al inicio
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <div className="editorial-card-static p-4 p-md-5">
                                    {errorMessage && (
                                        <Alert color="danger" className="d-flex align-items-center gap-2 border-0" style={{ borderRadius: '0.75rem' }}>
                                            <AlertCircle size={20} className="flex-shrink-0" />
                                            <div style={{ fontSize: 'var(--text-sm)' }}>{errorMessage}</div>
                                        </Alert>
                                    )}

                                    <Form onSubmit={handleSubmit}>
                                        <FormGroup className="mb-3">
                                            <Label for="cedulaInput" className="fw-bold" style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}>
                                                Cédula de identidad del socio *
                                            </Label>
                                            <Input
                                                id="cedulaInput"
                                                type="text"
                                                placeholder="Ej: 1.234.567-8"
                                                value={cedula}
                                                onChange={(e) => setCedula(e.target.value)}
                                                required
                                                disabled={loading}
                                                className="tabular-nums"
                                            />
                                            <small style={{ color: artiguistaColors.gris[600], fontSize: '0.8125rem' }}>
                                                Ingresá tu cédula con o sin puntos y guion.
                                            </small>
                                        </FormGroup>

                                        <FormGroup className="mb-3">
                                            <Label for="mesesSelect" className="fw-bold" style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}>
                                                ¿Cuántos meses abonás en esta <span className="text-nowrap">transferencia? *</span>
                                            </Label>
                                            <Input
                                                id="mesesSelect"
                                                type="select"
                                                value={cantidadMeses}
                                                onChange={(e) => setCantidadMeses(Number(e.target.value) || 1)}
                                                disabled={loading}
                                                className="fw-semibold tabular-nums"
                                            >
                                                <option value={1}>1 mes: $ 140</option>
                                                <option value={2}>2 meses juntos: $ 280</option>
                                                <option value={3}>3 meses juntos: $ 420</option>
                                                <option value={4}>4 meses juntos: $ 560</option>
                                                <option value={5}>5 meses juntos: $ 700</option>
                                                <option value={6}>6 meses (Semestre): $ 840</option>
                                                <option value={12}>12 meses (Año completo): $ 1.680</option>
                                            </Input>
                                            <small style={{ color: artiguistaColors.gris[600], fontSize: '0.8125rem' }}>
                                                Si pagás 2 o más meses adelantados, el sistema registrará tu cobertura y no te enviará recordatorios durante esos meses.
                                            </small>
                                        </FormGroup>

                                        <FormGroup className="mb-3">
                                            <Label for="fileInput" className="fw-bold" style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}>
                                                Captura o comprobante de transferencia *
                                            </Label>
                                            <div
                                                className="rounded-3 p-3 text-center"
                                                style={{
                                                    backgroundColor: artiguistaColors.superficieSutil,
                                                    border: `1px dashed ${artiguistaColors.gris[300]}`,
                                                }}
                                            >
                                                <Upload size={28} className="text-muted mb-2" />
                                                <p className="mb-2" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                                    Subí la foto o captura de pantalla desde tu celular, o el archivo PDF generado por la app del banco.
                                                </p>
                                                <Input
                                                    id="fileInput"
                                                    type="file"
                                                    accept="image/*,application/pdf"
                                                    onChange={handleFileChange}
                                                    disabled={loading || compressing}
                                                    className="d-none"
                                                />
                                                <Button
                                                    type="button"
                                                    color="primary"
                                                    outline
                                                    size="sm"
                                                    onClick={() => document.getElementById('fileInput')?.click()}
                                                    disabled={loading || compressing}
                                                    className="rounded-pill px-3"
                                                    style={{ fontSize: 'var(--text-sm)' }}
                                                >
                                                    {compressing
                                                        ? 'Optimizando imagen...'
                                                        : file
                                                          ? 'Cambiar archivo seleccionado'
                                                          : 'Seleccionar foto o archivo'}
                                                </Button>

                                                {file && (
                                                    <div
                                                        className="mt-3 p-2 bg-white rounded border text-start d-flex align-items-center justify-content-between gap-2 tabular-nums"
                                                        style={{ fontSize: 'var(--text-sm)' }}
                                                    >
                                                        <span className="text-truncate" style={{ maxWidth: '280px' }}>
                                                            <strong>{file.name}</strong> ({(file.size / 1024).toFixed(0)} KB)
                                                        </span>
                                                        <span className="fw-bold" style={{ color: artiguistaColors.verde }}>
                                                            Listo
                                                        </span>
                                                    </div>
                                                )}

                                                {previewUrl && (
                                                    <div className="mt-3 text-center">
                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                        <img
                                                            src={previewUrl}
                                                            alt="Vista previa del comprobante"
                                                            className="img-fluid rounded border"
                                                            style={{ maxHeight: '200px' }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </FormGroup>

                                        <FormGroup className="mb-4">
                                            <Label for="obsInput" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                                Observaciones adicionales (opcional)
                                            </Label>
                                            <Input
                                                id="obsInput"
                                                type="textarea"
                                                rows={2}
                                                placeholder="Ej: Pago de noviembre y diciembre..."
                                                value={observaciones}
                                                onChange={(e) => setObservaciones(e.target.value)}
                                                disabled={loading}
                                            />
                                        </FormGroup>

                                        <Button
                                            type="submit"
                                            size="lg"
                                            block
                                            disabled={loading || compressing || !file}
                                            className="editorial-pill-btn text-white py-3 w-100 tabular-nums"
                                            style={{
                                                backgroundColor: artiguistaColors.azul,
                                                fontSize: 'var(--text-body)',
                                            }}
                                        >
                                            {loading ? (
                                                <span className="d-flex align-items-center justify-content-center gap-2">
                                                    <Spinner size="sm" /> Enviando comprobante...
                                                </span>
                                            ) : (
                                                `Enviar comprobante ($ ${montoTotal})`
                                            )}
                                        </Button>

                                        <p className="text-center mt-3 mb-0" style={{ color: artiguistaColors.gris[600], fontSize: '0.8125rem' }}>
                                            El comprobante se remite de forma segura a la casilla oficial del Círculo Policial San José.
                                        </p>
                                    </Form>
                                </div>
                            )}
                        </Col>
                    </Row>
                </Container>
            </section>
        </main>
    );
}

export default function ReportarPagoPage() {
    return (
        <Suspense
            fallback={
                <div className="text-center py-5">
                    <Spinner color="primary" />
                    <p className="mt-2 text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                        Cargando formulario de pago...
                    </p>
                </div>
            }
        >
            <ReportarPagoForm />
        </Suspense>
    );
}
