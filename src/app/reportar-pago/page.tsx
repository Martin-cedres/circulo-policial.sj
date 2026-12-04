'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Container, Row, Col, Card, CardBody, Form, FormGroup, Label, Input, Button, Alert, Spinner } from 'reactstrap';
import { CheckCircle2, Upload, AlertCircle, Copy, Check, ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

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
        <div style={{ backgroundColor: '#F8FAFC', minHeight: '90vh', padding: '2.5rem 0 4rem 0' }}>
            <Container>
                <Row className="justify-content-center">
                    <Col xs={12} md={9} lg={7} xl={6}>
                        {/* Botón Volver */}
                        <div className="mb-3">
                            <Link href="/" className="text-decoration-none text-muted d-inline-flex align-items-center gap-1 small fw-bold">
                                <ArrowLeft size={16} /> Volver al Inicio
                            </Link>
                        </div>

                        {/* Encabezado */}
                        <div className="text-center mb-4">
                            <div 
                                className="d-inline-flex align-items-center justify-content-center rounded-circle mb-2"
                                style={{ width: '60px', height: '60px', backgroundColor: '#002B49', color: '#fff' }}
                            >
                                <ShieldCheck size={32} />
                            </div>
                            <h1 className="h3 fw-bold text-dark mb-1">Reportar Pago de Cuota Social</h1>
                            <p className="text-muted small mb-0">
                                Círculo Policial San José — Envío directo de comprobante BROU
                            </p>
                        </div>

                        {/* Tarjeta de Datos Bancarios BROU */}
                        <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: '1rem', backgroundColor: '#EFF6FF', borderLeft: '5px solid #2563EB' }}>
                            <CardBody className="p-3 p-md-4">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span className="badge bg-primary px-2.5 py-1.5" style={{ fontSize: '0.8rem' }}>
                                        🏛️ Datos BROU Oficiales
                                    </span>
                                    <span className="fw-bold text-primary" style={{ fontSize: '1.05rem' }}>
                                        Cuota mensual: $ 140
                                    </span>
                                </div>

                                <div className="bg-white p-3 rounded-3 border mb-2">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <div className="text-muted small">Caja de Ahorros en Pesos ($):</div>
                                            <div className="fw-bold font-monospace" style={{ fontSize: '1.1rem', letterSpacing: '0.5px' }}>
                                                001579728-00001
                                            </div>
                                            <div className="text-muted small" style={{ fontSize: '0.75rem' }}>
                                                (Formato sin guion: 0015579728)
                                            </div>
                                        </div>
                                        <Button
                                            color="light"
                                            size="sm"
                                            className="d-flex align-items-center gap-1 border shadow-sm text-nowrap"
                                            onClick={handleCopyAccount}
                                            title="Copiar número de cuenta"
                                        >
                                            {copiedAccount ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                                            <span style={{ fontSize: '0.75rem' }}>{copiedAccount ? '¡Copiado!' : 'Copiar'}</span>
                                        </Button>
                                    </div>
                                </div>

                                <div className="small text-secondary">
                                    <strong>Titular:</strong> CIRCULO POLICIAL GENERAL JOSE ARTIGAS
                                </div>
                            </CardBody>
                        </Card>

                        {/* Estado: Éxito */}
                        {successData ? (
                            <Card className="border-0 shadow-sm text-center p-4" style={{ borderRadius: '1rem' }}>
                                <CardBody>
                                    <CheckCircle2 size={64} className="text-success mb-3" />
                                    <h2 className="h4 fw-bold text-dark mb-2">¡Comprobante Recibido con Éxito!</h2>
                                    {successData.nombreSocio && successData.nombreSocio !== 'Socio No Registrado en Padrón' && (
                                        <div className="alert alert-light border d-inline-block px-3 py-2 my-2 text-primary fw-bold">
                                            Socio: {successData.nombreSocio}
                                        </div>
                                    )}
                                    <div className="bg-light border rounded-3 p-3 my-3 text-start small">
                                        <div className="mb-1">
                                            <strong>Cuotas declaradas:</strong> {successData.cantidadMeses || 1} {(successData.cantidadMeses || 1) === 1 ? 'mes' : 'meses'} ($ {successData.montoTotal || 140})
                                        </div>
                                        {successData.periodosDetalle && (
                                            <div className="mb-1">
                                                <strong>Período asignado:</strong> {successData.periodosDetalle}
                                            </div>
                                        )}
                                        <div>
                                            <strong>Estado:</strong> <span className="text-warning fw-bold" style={{ color: '#b45309' }}>Pendiente de confirmación administrativa</span>
                                        </div>
                                    </div>
                                    <p className="text-muted small mb-4">
                                        Muchas gracias. El comprobante fue enviado a la administración del Círculo Policial para su verificación y acreditación. Si abonaste varios meses juntos, no volverás a recibir recordatorios automáticos hasta tu próximo mes a vencer.
                                    </p>
                                    <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
                                        <Button color="primary" onClick={() => { setSuccessData(null); setFile(null); setPreviewUrl(null); setObservaciones(''); setCantidadMeses(1); }}>
                                            Reportar Otro Pago
                                        </Button>
                                        <Link href="/" className="btn btn-outline-secondary">
                                            Volver al Inicio
                                        </Link>
                                    </div>
                                </CardBody>
                            </Card>
                        ) : (
                            /* Formulario */
                            <Card className="border-0 shadow-sm" style={{ borderRadius: '1rem' }}>
                                <CardBody className="p-4">
                                    {errorMessage && (
                                        <Alert color="danger" className="d-flex align-items-center gap-2">
                                            <AlertCircle size={20} className="flex-shrink-0" />
                                            <div>{errorMessage}</div>
                                        </Alert>
                                    )}

                                    <Form onSubmit={handleSubmit}>
                                        {/* Cédula */}
                                        <FormGroup className="mb-3">
                                            <Label for="cedulaInput" className="fw-bold text-dark">
                                                Cédula de Identidad del Socio *
                                            </Label>
                                            <Input
                                                id="cedulaInput"
                                                type="text"
                                                placeholder="Ej: 1.234.567-8"
                                                value={cedula}
                                                onChange={(e) => setCedula(e.target.value)}
                                                required
                                                disabled={loading}
                                                className="form-control-lg"
                                                style={{ fontSize: '1.05rem' }}
                                            />
                                            <small className="text-muted">
                                                Ingresá tu cédula con o sin puntos y guion.
                                            </small>
                                        </FormGroup>

                                        {/* Selector de Cantidad de Meses */}
                                        <FormGroup className="mb-3">
                                            <Label for="mesesSelect" className="fw-bold text-dark">
                                                ¿Cuántos meses abonás en esta transferencia? *
                                            </Label>
                                            <Input
                                                id="mesesSelect"
                                                type="select"
                                                value={cantidadMeses}
                                                onChange={(e) => setCantidadMeses(Number(e.target.value) || 1)}
                                                disabled={loading}
                                                className="form-select-lg fw-semibold"
                                                style={{ fontSize: '1rem' }}
                                            >
                                                <option value={1}>1 mes — $ 140</option>
                                                <option value={2}>2 meses juntos — $ 280</option>
                                                <option value={3}>3 meses juntos — $ 420</option>
                                                <option value={4}>4 meses juntos — $ 560</option>
                                                <option value={5}>5 meses juntos — $ 700</option>
                                                <option value={6}>6 meses (Semestre) — $ 840</option>
                                                <option value={12}>12 meses (Año completo) — $ 1.680</option>
                                            </Input>
                                            <small className="text-muted">
                                                Si pagás 2 o más meses adelantados, el sistema registrará tu cobertura y no te enviará recordatorios durante esos meses.
                                            </small>
                                        </FormGroup>

                                        {/* Archivo Comprobante */}
                                        <FormGroup className="mb-3">
                                            <Label for="fileInput" className="fw-bold text-dark">
                                                Captura o Comprobante de Transferencia *
                                            </Label>
                                            <div 
                                                className="border rounded-3 p-3 text-center" 
                                                style={{ backgroundColor: '#F8FAFC', borderStyle: 'dashed' }}
                                            >
                                                <Upload size={32} className="text-muted mb-2" />
                                                <p className="small text-muted mb-2">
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
                                                    className="px-3"
                                                >
                                                    {compressing
                                                        ? 'Optimizando imagen...'
                                                        : file
                                                          ? 'Cambiar archivo seleccionado'
                                                          : 'Seleccionar Foto / Archivo'}
                                                </Button>

                                                {file && (
                                                    <div className="mt-3 p-2 bg-white rounded border text-start d-flex align-items-center justify-content-between">
                                                        <span className="small text-truncate" style={{ maxWidth: '240px' }}>
                                                            📎 <strong>{file.name}</strong> ({(file.size / 1024).toFixed(0)} KB)
                                                        </span>
                                                        <span className="badge bg-success">Listo</span>
                                                    </div>
                                                )}

                                                {previewUrl && (
                                                    <div className="mt-3 text-center">
                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                        <img
                                                            src={previewUrl}
                                                            alt="Vista previa del comprobante"
                                                            className="img-fluid rounded border shadow-sm"
                                                            style={{ maxHeight: '200px' }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </FormGroup>

                                        {/* Comentarios u Observaciones opcionales */}
                                        <FormGroup className="mb-4">
                                            <Label for="obsInput" className="text-muted small fw-bold">
                                                Observaciones adicionales (Opcional)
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

                                        {/* Botón de Enviar */}
                                        <Button
                                            type="submit"
                                            color="primary"
                                            size="lg"
                                            block
                                            disabled={loading || compressing || !file}
                                            className="fw-bold py-2.5 shadow-sm"
                                            style={{ backgroundColor: '#002B49', borderColor: '#002B49' }}
                                        >
                                            {loading ? (
                                                <span className="d-flex align-items-center justify-content-center gap-2">
                                                    <Spinner size="sm" /> Enviando comprobante...
                                                </span>
                                            ) : (
                                                `Enviar Comprobante ($ ${montoTotal})`
                                            )}
                                        </Button>

                                        <p className="text-muted text-center small mt-3 mb-0" style={{ fontSize: '0.8rem' }}>
                                            🔒 El comprobante se remite encriptado y seguro a la casilla oficial del Círculo Policial San José.
                                        </p>
                                    </Form>
                                </CardBody>
                            </Card>
                        )}
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default function ReportarPagoPage() {
    return (
        <Suspense fallback={
            <div className="text-center py-5">
                <Spinner color="primary" />
                <p className="mt-2 text-muted">Cargando formulario de pago...</p>
            </div>
        }>
            <ReportarPagoForm />
        </Suspense>
    );
}
