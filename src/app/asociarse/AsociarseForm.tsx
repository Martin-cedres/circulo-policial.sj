'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Row, Col, Form, FormGroup, Label, Input, Button, Alert } from 'reactstrap';
import { artiguistaColors } from '@/styles/colors';
import { ShieldCheck, CreditCard } from 'lucide-react';

export default function AsociarseForm() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        cedula: '',
        email: '',
        telefono: '',
        direccion: '',
        localidad: 'San José de Mayo',
        metodo_pago: 'haberes',
        autoriza_descuento: true,
        situacion: 'policia_actividad',
        pertenencia_presupuestal: 'jefatura_san_jose',
        jerarquia: '',
        unidad: '',
        mensaje: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const target = e.target as HTMLInputElement;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setErrorMessage('');

        if (!formData.direccion || formData.direccion.trim() === '') {
            setStatus('error');
            setErrorMessage('La dirección de domicilio es obligatoria.');
            return;
        }

        try {
            const response = await fetch('/api/socios', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({
                    nombre: '',
                    apellido: '',
                    cedula: '',
                    email: '',
                    telefono: '',
                    direccion: '',
                    localidad: 'San José de Mayo',
                    metodo_pago: 'haberes',
                    autoriza_descuento: true,
                    situacion: 'policia_actividad',
                    pertenencia_presupuestal: 'jefatura_san_jose',
                    jerarquia: '',
                    unidad: '',
                    mensaje: '',
                });
            } else {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Error al enviar formulario');
            }
        } catch (error: unknown) {
            setStatus('error');
            const message =
                error instanceof Error ? error.message : 'Ocurrió un error. Por favor, intentá de nuevo.';
            setErrorMessage(message);
        }
    };

    return (
        <div className="editorial-card-static p-4 p-md-5">
            {status === 'success' && (
                <Alert color="success" className="mb-4 border-0" style={{ borderRadius: '0.75rem' }}>
                    <h3 className="alert-heading fw-bold mb-1" style={{ fontSize: 'var(--text-body)' }}>
                        Solicitud enviada con éxito
                    </h3>
                    <p className="mb-0" style={{ fontSize: 'var(--text-sm)' }}>
                        Hemos recibido tu solicitud de inscripción. La Comisión Directiva revisará tus datos para dar el alta y te notificaremos cuando tu carnet físico institucional esté listo.
                    </p>
                </Alert>
            )}

            {status === 'error' && (
                <Alert color="danger" className="mb-4 border-0" style={{ borderRadius: '0.75rem' }}>
                    <h3 className="alert-heading fw-bold mb-1" style={{ fontSize: 'var(--text-body)' }}>
                        Error al enviar
                    </h3>
                    <p className="mb-0" style={{ fontSize: 'var(--text-sm)' }}>
                        {errorMessage}
                    </p>
                </Alert>
            )}

            <h2
                className="fw-bold mb-4"
                style={{ color: artiguistaColors.azul, fontSize: 'var(--text-heading)', letterSpacing: '-0.02em' }}
            >
                Formulario de inscripción
            </h2>

            {/* Control segmentado de Tipo de Socio */}
            <div className="mb-4">
                <Label
                    className="fw-semibold mb-2 d-block"
                    style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}
                >
                    Tipo de socio *
                </Label>
                <div
                    role="radiogroup"
                    aria-label="Tipo de socio"
                    className="d-inline-flex flex-wrap gap-1 w-100 w-sm-auto"
                    style={{
                        backgroundColor: artiguistaColors.superficieSutil,
                        border: `1px solid ${artiguistaColors.gris[200]}`,
                        borderRadius: '9999px',
                        padding: '4px',
                    }}
                >
                    {[
                        { id: 'policia_actividad', label: 'Policía en actividad' },
                        { id: 'policia_retirado', label: 'Policía retirado' },
                        { id: 'civil', label: 'Civil' },
                    ].map((t) => {
                        const selected = formData.situacion === t.id;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                className="border-0 rounded-pill px-3 py-2 fw-semibold flex-grow-1 flex-sm-grow-0"
                                style={{
                                    backgroundColor: selected ? artiguistaColors.azul : 'transparent',
                                    color: selected ? '#FFFFFF' : artiguistaColors.gris[700],
                                    fontSize: 'var(--text-sm)',
                                    cursor: 'pointer',
                                    transition:
                                        'background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                }}
                                onClick={() => {
                                    const newSituacion = t.id;
                                    setFormData((prev) => ({
                                        ...prev,
                                        situacion: newSituacion,
                                        metodo_pago:
                                            newSituacion === 'policia_actividad'
                                                ? 'haberes'
                                                : prev.metodo_pago === 'haberes'
                                                  ? 'transferencia'
                                                  : prev.metodo_pago,
                                    }));
                                }}
                            >
                                {t.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                    <Col md={6}>
                        <FormGroup className="mb-2">
                            <Label for="nombre" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Nombre *
                            </Label>
                            <Input
                                type="text"
                                name="nombre"
                                id="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                            />
                        </FormGroup>
                    </Col>
                    <Col md={6}>
                        <FormGroup className="mb-2">
                            <Label for="apellido" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Apellido *
                            </Label>
                            <Input
                                type="text"
                                name="apellido"
                                id="apellido"
                                value={formData.apellido}
                                onChange={handleChange}
                                required
                            />
                        </FormGroup>
                    </Col>

                    <Col md={6}>
                        <FormGroup className="mb-2">
                            <Label for="cedula" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Cédula de identidad *
                            </Label>
                            <Input
                                type="text"
                                name="cedula"
                                id="cedula"
                                placeholder="1.234.567-8"
                                value={formData.cedula}
                                onChange={handleChange}
                                className="tabular-nums"
                                required
                            />
                        </FormGroup>
                    </Col>
                    <Col md={6}>
                        <FormGroup className="mb-2">
                            <Label for="telefono" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Teléfono celular *
                            </Label>
                            <Input
                                type="tel"
                                name="telefono"
                                id="telefono"
                                placeholder="099 123 456"
                                value={formData.telefono}
                                onChange={handleChange}
                                className="tabular-nums"
                                required
                            />
                        </FormGroup>
                    </Col>

                    <Col xs={12}>
                        <FormGroup className="mb-2">
                            <Label for="email" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Correo electrónico *
                            </Label>
                            <Input
                                type="email"
                                name="email"
                                id="email"
                                placeholder="tu.email@ejemplo.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <small className="d-block mt-1" style={{ color: artiguistaColors.gris[600], fontSize: '0.8125rem' }}>
                                Utilizado para notificaciones oficiales y recordatorios.
                            </small>
                        </FormGroup>
                    </Col>

                    <Col xs={12}>
                        <div
                            className="p-3 my-2 rounded-3"
                            style={{
                                backgroundColor: artiguistaColors.superficieSutil,
                                border: `1px solid ${artiguistaColors.gris[200]}`,
                            }}
                        >
                            <Label
                                for="metodo_pago"
                                className="fw-bold mb-2 d-flex align-items-center gap-2 tabular-nums"
                                style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}
                            >
                                <CreditCard size={17} style={{ color: artiguistaColors.azul }} />
                                <span>Modalidad de pago de cuota social ($140/mes) *</span>
                            </Label>

                            <Input
                                type="select"
                                name="metodo_pago"
                                id="metodo_pago"
                                value={formData.metodo_pago}
                                onChange={handleChange}
                                className="fw-semibold mb-2"
                                required
                            >
                                {formData.situacion === 'policia_actividad' && (
                                    <option value="haberes">Descuento por recibo de sueldo (Jefatura de San José - UE 19)</option>
                                )}
                                <option value="transferencia">Transferencia bancaria mensual (BROU - $140)</option>
                                <option value="cobrador">Cobro a domicilio (Visita del cobrador en San José)</option>
                                <option value="alumno">Alumno Escuela Departamental de Policía (Provisorio)</option>
                            </Input>

                            {formData.metodo_pago === 'haberes' && (
                                <div className="form-check mt-3 pt-2 border-top">
                                    <Input
                                        type="checkbox"
                                        name="autoriza_descuento"
                                        id="autoriza_descuento"
                                        checked={formData.autoriza_descuento}
                                        onChange={handleChange}
                                        className="form-check-input"
                                        required
                                    />
                                    <Label
                                        for="autoriza_descuento"
                                        className="form-check-label fw-semibold tabular-nums"
                                        style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}
                                    >
                                        <ShieldCheck size={16} className="text-success me-1 d-inline" />
                                        Autorizo formalmente al Círculo Policial de San José a gestionar la retención mensual de $140 de mis haberes a través de la Jefatura de Policía de San José.
                                    </Label>
                                </div>
                            )}

                            {formData.metodo_pago === 'transferencia' && (
                                <p className="mb-0 mt-2" style={{ color: artiguistaColors.gris[700], fontSize: '0.8125rem' }}>
                                    Se te enviará el día 1° de cada mes el recordatorio con los datos de la cuenta BROU y un enlace para reportar la transferencia.
                                </p>
                            )}
                        </div>
                    </Col>

                    <Col md={5}>
                        <FormGroup className="mb-2">
                            <Label for="localidad" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Localidad o ciudad *
                            </Label>
                            <Input
                                type="select"
                                name="localidad"
                                id="localidad"
                                value={formData.localidad}
                                onChange={handleChange}
                                required
                            >
                                <option value="San José de Mayo">San José de Mayo</option>
                                <option value="Ciudad del Plata">Ciudad del Plata</option>
                                <option value="Libertad">Libertad</option>
                                <option value="Rodríguez">Rodríguez</option>
                                <option value="Ecilda Paullier">Ecilda Paullier</option>
                                <option value="Rafael Perazza">Rafael Perazza</option>
                                <option value="Puntas de Valdez">Puntas de Valdez</option>
                                <option value="Otra localidad">Otra localidad</option>
                            </Input>
                        </FormGroup>
                    </Col>

                    <Col md={7}>
                        <FormGroup className="mb-2">
                            <Label for="direccion" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Dirección de domicilio *
                            </Label>
                            <Input
                                type="text"
                                name="direccion"
                                id="direccion"
                                placeholder="Calle, número de puerta"
                                value={formData.direccion}
                                onChange={handleChange}
                                required
                            />
                        </FormGroup>
                    </Col>

                    {formData.situacion !== 'civil' && (
                        <>
                            <Col md={6}>
                                <FormGroup className="mb-2">
                                    <Label for="jerarquia" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                        Jerarquía o rango
                                    </Label>
                                    <Input
                                        type="text"
                                        name="jerarquia"
                                        id="jerarquia"
                                        placeholder="Ej: Agente, Cabo, Oficial..."
                                        value={formData.jerarquia}
                                        onChange={handleChange}
                                    />
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup className="mb-2">
                                    <Label for="unidad" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                        Dependencia o destino
                                    </Label>
                                    <Input
                                        type="text"
                                        name="unidad"
                                        id="unidad"
                                        placeholder="Ej: Seccional 1ª, PADO, etc."
                                        value={formData.unidad}
                                        onChange={handleChange}
                                    />
                                </FormGroup>
                            </Col>
                        </>
                    )}

                    <Col xs={12}>
                        <FormGroup className="mb-3">
                            <Label for="mensaje" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Comentarios u observaciones (opcional)
                            </Label>
                            <Input
                                type="textarea"
                                name="mensaje"
                                id="mensaje"
                                rows={2}
                                placeholder="¿Alguna aclaración o consulta?"
                                value={formData.mensaje}
                                onChange={handleChange}
                            />
                        </FormGroup>
                    </Col>

                    <Col xs={12}>
                        <div className="d-grid mt-2">
                            <Button
                                type="submit"
                                size="lg"
                                disabled={status === 'sending'}
                                className="editorial-pill-btn text-white py-3"
                                style={{
                                    backgroundColor: artiguistaColors.rojo,
                                    fontSize: 'var(--text-body)',
                                }}
                            >
                                {status === 'sending' ? 'Enviando solicitud...' : 'Enviar solicitud de inscripción'}
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Form>

            <div className="mt-4 text-center">
                <small style={{ color: artiguistaColors.gris[600], fontSize: '0.8125rem' }}>
                    * Campos obligatorios. Tus datos serán tratados con reserva según nuestra{' '}
                    <Link href="/privacidad" style={{ color: artiguistaColors.azul, textDecoration: 'underline' }}>
                        Política de Privacidad
                    </Link>
                    .
                </small>
            </div>
        </div>
    );
}
