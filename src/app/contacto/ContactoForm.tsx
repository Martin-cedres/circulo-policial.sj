'use client';

import { useState } from 'react';
import { Row, Col, Form, FormGroup, Label, Input, Button, Alert } from 'reactstrap';
import { artiguistaColors } from '@/styles/colors';

export default function ContactoForm() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        asunto: '',
        mensaje: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const response = await fetch('/api/contacto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({
                    nombre: '',
                    email: '',
                    telefono: '',
                    asunto: '',
                    mensaje: '',
                });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                throw new Error('Error al enviar');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <div className="editorial-card-static p-4 p-md-5">
            {status === 'success' && (
                <Alert color="success" className="mb-4 border-0" style={{ borderRadius: '0.75rem' }}>
                    <h3 className="alert-heading fw-bold mb-1" style={{ fontSize: 'var(--text-body)' }}>
                        Mensaje enviado
                    </h3>
                    <p className="mb-0" style={{ fontSize: 'var(--text-sm)' }}>
                        Gracias por contactarnos. Te responderemos a la brevedad.
                    </p>
                </Alert>
            )}

            {status === 'error' && (
                <Alert color="danger" className="mb-4 border-0" style={{ borderRadius: '0.75rem' }}>
                    Error al enviar el mensaje. Por favor, intentá de nuevo.
                </Alert>
            )}

            <h2
                className="fw-bold mb-4"
                style={{ color: artiguistaColors.azul, fontSize: 'var(--text-heading)', letterSpacing: '-0.02em' }}
            >
                Envianos tu consulta
            </h2>

            <Form onSubmit={handleSubmit}>
                <FormGroup className="mb-3">
                    <Label for="nombre" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                        Nombre completo *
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

                <Row>
                    <Col md={6}>
                        <FormGroup className="mb-3">
                            <Label for="email" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Correo electrónico *
                            </Label>
                            <Input
                                type="email"
                                name="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </FormGroup>
                    </Col>
                    <Col md={6}>
                        <FormGroup className="mb-3">
                            <Label for="telefono" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                Teléfono
                            </Label>
                            <Input
                                type="tel"
                                name="telefono"
                                id="telefono"
                                placeholder="099 123 456"
                                value={formData.telefono}
                                onChange={handleChange}
                                className="tabular-nums"
                            />
                        </FormGroup>
                    </Col>
                </Row>

                <FormGroup className="mb-3">
                    <Label for="asunto" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                        Asunto
                    </Label>
                    <Input
                        type="text"
                        name="asunto"
                        id="asunto"
                        placeholder="¿Sobre qué querés consultarnos?"
                        value={formData.asunto}
                        onChange={handleChange}
                    />
                </FormGroup>

                <FormGroup className="mb-4">
                    <Label for="mensaje" className="fw-semibold" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                        Mensaje *
                    </Label>
                    <Input
                        type="textarea"
                        name="mensaje"
                        id="mensaje"
                        rows={5}
                        placeholder="Escribí tu consulta aquí..."
                        value={formData.mensaje}
                        onChange={handleChange}
                        required
                    />
                </FormGroup>

                <div className="d-grid">
                    <Button
                        type="submit"
                        size="lg"
                        disabled={status === 'sending'}
                        className="editorial-pill-btn text-white py-3"
                        style={{
                            backgroundColor: artiguistaColors.azul,
                            fontSize: 'var(--text-body)',
                        }}
                    >
                        {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
                    </Button>
                </div>
            </Form>
        </div>
    );
}
