'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import {
    Container,
    Row,
    Col,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Alert,
    Spinner,
} from 'reactstrap';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { artiguistaColors } from '@/styles/colors';
import AnimatedSection from '@/components/AnimatedSection';
import PageMasthead from '@/components/layout/PageMasthead';
import CarnetSocioDigital from '@/components/home/CarnetSocioDigital';
import ConvenioCard, { ConvenioItem, formatCategoryLabel } from '@/components/convenios/ConvenioCard';
import ConvenioModal from '@/components/convenios/ConvenioModal';
import {
    ShoppingBag,
    Send,
    CheckCircle,
    LayoutGrid,
    Map,
    X,
} from 'lucide-react';
import type { Convenio } from '@/lib/convenios';

const ConveniosMapa = dynamic(
    () => import('@/components/home/ConveniosMapa'),
    {
        ssr: false,
        loading: () => (
            <div
                className="d-flex flex-column align-items-center justify-content-center py-5 editorial-card-static"
                style={{ minHeight: '450px' }}
            >
                <Spinner color="primary" className="mb-3" />
                <p className="fw-bold text-muted mb-0" style={{ fontSize: 'var(--text-body)' }}>
                    Cargando mapa interactivo...
                </p>
            </div>
        ),
    }
);

interface ConveniosClientProps {
    initialConvenios: Convenio[];
}

export default function ConveniosClient({ initialConvenios }: ConveniosClientProps) {
    const [convenios] = useState<Convenio[]>(initialConvenios || []);
    const [convenioSeleccionado, setConvenioSeleccionado] = useState<ConvenioItem | null>(null);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('todas');

    const [formSolicitud, setFormSolicitud] = useState({
        comercio_nombre: '',
        contacto_nombre: '',
        email: '',
        telefono: '',
        whatsapp: '',
        instagram: '',
        propuesta: '',
    });
    const [enviandoSolicitud, setEnviandoSolicitud] = useState(false);
    const [solicitudSuccess, setSolicitudSuccess] = useState(false);
    const [solicitudError, setSolicitudError] = useState('');
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [vista, setVista] = useState<'lista' | 'mapa'>('lista');

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setEnviandoSolicitud(true);
        setSolicitudError('');
        setSolicitudSuccess(false);

        try {
            const res = await fetch('/api/convenios', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formSolicitud),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                setSolicitudSuccess(true);
                setFormSolicitud({
                    comercio_nombre: '',
                    contacto_nombre: '',
                    email: '',
                    telefono: '',
                    whatsapp: '',
                    instagram: '',
                    propuesta: '',
                });
            } else {
                setSolicitudError(data.error || 'Error al enviar la propuesta. Revisá los datos.');
            }
        } catch {
            setSolicitudError('Error de red. Intentá nuevamente.');
        } finally {
            setEnviandoSolicitud(false);
        }
    };

    const categoriasUnicas = Array.from(
        new Set(convenios.map((c) => (c.categoria ? c.categoria.trim() : '')).filter(Boolean))
    ).map((cat) => ({
        id: cat,
        label: formatCategoryLabel(cat),
    }));

    const conveniosFiltrados = convenios.filter(
        (c) =>
            categoriaSeleccionada === 'todas' ||
            c.categoria.toLowerCase().includes(categoriaSeleccionada.toLowerCase())
    );

    const handleOpenConvenio = (convenio: ConvenioItem) => {
        setConvenioSeleccionado(convenio);
        setModalAbierto(true);
    };

    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <PageMasthead
                title="Convenios Comerciales"
                description="Presentá tu carnet de socio del Círculo Policial San José y accedé a beneficios exclusivos en comercios adheridos."
            />

            {/* Catálogo de Convenios */}
            <section className="py-4 py-md-5" id="listado">
                <Container>
                    {convenios.length === 0 ? (
                        <div className="editorial-card-static text-center py-5 px-4">
                            <ShoppingBag size={44} className="text-muted mb-3" />
                            <h2 className="fw-bold mb-2" style={{ fontSize: 'var(--text-body)', color: artiguistaColors.negro }}>
                                No hay convenios registrados
                            </h2>
                            <p className="text-muted mb-0" style={{ fontSize: 'var(--text-sm)' }}>
                                Pronto sumaremos más convenios con comercios.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Switcher de Vista y Filtro de Categorías */}
                            <div className="d-flex flex-column align-items-center mb-4 gap-3">
                                <div
                                    role="group"
                                    aria-label="Seleccionar vista de convenios"
                                    className="p-1 d-inline-flex rounded-pill"
                                    style={{
                                        backgroundColor: artiguistaColors.superficieSutil,
                                        border: `1px solid ${artiguistaColors.gris[200]}`,
                                    }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setVista('lista')}
                                        className="rounded-pill px-4 py-2 border-0 fw-semibold d-flex align-items-center gap-2"
                                        style={{
                                            backgroundColor: vista === 'lista' ? artiguistaColors.azul : 'transparent',
                                            color: vista === 'lista' ? '#FFFFFF' : artiguistaColors.gris[700],
                                            fontSize: 'var(--text-sm)',
                                            cursor: 'pointer',
                                            transition: 'background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                        }}
                                    >
                                        <LayoutGrid size={16} /> Vista de lista
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setVista('mapa')}
                                        className="rounded-pill px-4 py-2 border-0 fw-semibold d-flex align-items-center gap-2"
                                        style={{
                                            backgroundColor: vista === 'mapa' ? artiguistaColors.azul : 'transparent',
                                            color: vista === 'mapa' ? '#FFFFFF' : artiguistaColors.gris[700],
                                            fontSize: 'var(--text-sm)',
                                            cursor: 'pointer',
                                            transition: 'background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                        }}
                                    >
                                        <Map size={16} /> Mapa de alianzas
                                    </button>
                                </div>

                                {vista === 'lista' && (
                                    <div
                                        role="tablist"
                                        aria-label="Filtrar convenios por categoría"
                                        className="d-flex flex-wrap align-items-center gap-1 gap-md-2 w-100 justify-content-center border-bottom"
                                        style={{ borderColor: artiguistaColors.gris[200] }}
                                    >
                                        {[{ id: 'todas', label: 'Todas' }, ...categoriasUnicas].map((cat) => {
                                            const active = categoriaSeleccionada.toLowerCase() === cat.id.toLowerCase();
                                            return (
                                                <button
                                                    key={cat.id}
                                                    type="button"
                                                    role="tab"
                                                    aria-selected={active}
                                                    onClick={() => setCategoriaSeleccionada(cat.id)}
                                                    className="bg-transparent border-0 flex-shrink-0"
                                                    style={{
                                                        color: active ? artiguistaColors.azul : artiguistaColors.gris[600],
                                                        borderBottom: active ? `2px solid ${artiguistaColors.azul}` : '2px solid transparent',
                                                        fontSize: 'var(--text-sm)',
                                                        fontWeight: active ? 700 : 500,
                                                        padding: '0.625rem 1rem',
                                                        whiteSpace: 'nowrap',
                                                        cursor: 'pointer',
                                                        transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                                    }}
                                                >
                                                    {cat.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {vista === 'mapa' ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.25 }}
                                    className="mb-5"
                                >
                                    <ConveniosMapa convenios={convenios} />
                                </motion.div>
                            ) : (
                                <Row className="g-3 g-md-4 mb-5">
                                    <AnimatePresence mode="popLayout">
                                        {conveniosFiltrados.map((c) => (
                                            <Col xs={12} sm={6} lg={3} key={c.id} className="d-flex">
                                                <motion.div
                                                    layout
                                                    initial={{ opacity: 0, scale: 0.97 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.97 }}
                                                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                                    className="h-100 w-100 d-flex"
                                                >
                                                    <ConvenioCard
                                                        convenio={c}
                                                        onSelect={handleOpenConvenio}
                                                        sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 25vw"
                                                    />
                                                </motion.div>
                                            </Col>
                                        ))}
                                    </AnimatePresence>
                                </Row>
                            )}
                        </>
                    )}
                </Container>
            </section>

            {/* Sección del Carnet de Socio y Requisitos */}
            <section
                className="section-padding"
                style={{
                    backgroundColor: '#FFFFFF',
                    borderTop: `1px solid ${artiguistaColors.gris[200]}`,
                }}
            >
                <Container>
                    <Row className="align-items-center g-5">
                        <Col lg={6}>
                            <AnimatedSection direction="left">
                                <h2
                                    className="fw-bold mb-3"
                                    style={{
                                        color: artiguistaColors.azul,
                                        fontSize: 'var(--text-heading)',
                                        letterSpacing: '-0.025em',
                                    }}
                                >
                                    ¿Cómo acceder a los descuentos?
                                </h2>
                                <p
                                    className="mb-4 prose-limit"
                                    style={{
                                        color: artiguistaColors.gris[700],
                                        fontSize: 'var(--text-body)',
                                        lineHeight: 1.65,
                                    }}
                                >
                                    Para disfrutar de los beneficios en los comercios adheridos, presentá tu <strong>Carnet de Socio</strong> junto con tu <strong>Cédula de Identidad</strong> y mantené tu cuota social al día.
                                </p>

                                <div className="d-flex flex-column gap-3 mb-4">
                                    {[
                                        {
                                            num: '1',
                                            title: 'Asociate al Círculo Policial',
                                            desc: 'Adquirí tu carnet oficial de socio para formar parte de la red de beneficios.',
                                        },
                                        {
                                            num: '2',
                                            title: 'Presentá el Carnet y tu Cédula',
                                            desc: 'Al realizar tu compra en el comercio adherido, exhibí tu carnet junto a tu Cédula de Identidad.',
                                        },
                                        {
                                            num: '3',
                                            title: 'Accedé al descuento directo',
                                            desc: 'El comercio aplicará el beneficio correspondiente con tu cuota social al día.',
                                        },
                                    ].map((step) => (
                                        <div key={step.num} className="d-flex gap-3 align-items-start">
                                            <div
                                                className="rounded-circle d-flex align-items-center justify-content-center fw-bold tabular-nums flex-shrink-0"
                                                style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    backgroundColor: artiguistaColors.superficieSutil,
                                                    border: `1px solid ${artiguistaColors.gris[200]}`,
                                                    color: artiguistaColors.azul,
                                                    fontSize: 'var(--text-sm)',
                                                }}
                                            >
                                                {step.num}
                                            </div>
                                            <div>
                                                <h3
                                                    className="fw-bold mb-1"
                                                    style={{
                                                        color: artiguistaColors.negro,
                                                        fontSize: 'var(--text-body)',
                                                    }}
                                                >
                                                    {step.title}
                                                </h3>
                                                <p
                                                    className="mb-0 prose-limit"
                                                    style={{
                                                        color: artiguistaColors.gris[700],
                                                        fontSize: 'var(--text-sm)',
                                                        lineHeight: 1.55,
                                                    }}
                                                >
                                                    {step.desc}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <Link
                                        href="/asociarse"
                                        className="editorial-pill-btn text-white px-4 py-2.5"
                                        style={{
                                            backgroundColor: artiguistaColors.rojo,
                                            fontSize: 'var(--text-body)',
                                            padding: '0.8rem 1.75rem',
                                        }}
                                    >
                                        Asociarme y obtener mi carnet
                                    </Link>
                                </div>
                            </AnimatedSection>
                        </Col>
                        <Col lg={6} className="d-flex align-items-center justify-content-center">
                            <AnimatedSection direction="right" className="w-100">
                                <CarnetSocioDigital />
                            </AnimatedSection>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Registro de Alianzas B2B */}
            <section
                id="sumarse"
                className="section-padding text-white"
                style={{
                    backgroundColor: '#010B1A',
                    borderTop: `1px solid ${artiguistaColors.gris[800]}`,
                }}
            >
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={8} xl={7}>
                            <div className="text-center mb-4">
                                <h2
                                    className="fw-bold mb-3"
                                    style={{
                                        fontSize: 'var(--text-heading)',
                                        letterSpacing: '-0.025em',
                                        color: '#FFFFFF',
                                    }}
                                >
                                    ¿Querés sumar tu comercio o institución?
                                </h2>
                                <p
                                    className="mx-auto prose-limit mb-0"
                                    style={{
                                        fontSize: 'var(--text-body)',
                                        lineHeight: 1.6,
                                        color: 'rgba(255, 255, 255, 0.85)',
                                    }}
                                >
                                    Ofrecé un beneficio a nuestros asociados, dale presencia a tu comercio en nuestro directorio y conectá con toda la familia policial de San José.
                                </p>
                            </div>

                            {!mostrarFormulario ? (
                                <div className="text-center mt-4">
                                    <button
                                        type="button"
                                        onClick={() => setMostrarFormulario(true)}
                                        className="editorial-pill-btn"
                                        style={{
                                            backgroundColor: '#FFFFFF',
                                            color: artiguistaColors.azulOscuro,
                                            padding: '0.85rem 2rem',
                                            fontSize: 'var(--text-body)',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        <span>Proponer un convenio</span>
                                        <Send size={17} />
                                    </button>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, y: -12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <div className="editorial-card-static text-dark p-4 p-md-5">
                                        <div className="d-flex justify-content-between align-items-center mb-4">
                                            <h3
                                                className="fw-bold mb-0"
                                                style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                            >
                                                Enviar propuesta de convenio
                                            </h3>
                                            <button
                                                type="button"
                                                onClick={() => setMostrarFormulario(false)}
                                                className="btn border-0 p-1 text-muted"
                                                aria-label="Cerrar formulario"
                                            >
                                                <X size={20} />
                                            </button>
                                        </div>

                                        {solicitudSuccess ? (
                                            <div className="text-center py-4">
                                                <CheckCircle className="text-success mb-3" size={56} />
                                                <h4 className="fw-bold text-success mb-2" style={{ fontSize: 'var(--text-body)' }}>
                                                    Propuesta enviada con éxito
                                                </h4>
                                                <p className="text-muted prose-limit mx-auto mb-0" style={{ fontSize: 'var(--text-sm)' }}>
                                                    Agradecemos tu interés en colaborar con nosotros. Nuestro equipo administrativo revisará tu propuesta y se pondrá en contacto a la brevedad.
                                                </p>
                                            </div>
                                        ) : (
                                            <Form onSubmit={handleFormSubmit}>
                                                {solicitudError && <Alert color="danger">{solicitudError}</Alert>}

                                                <Row>
                                                    <Col md={6}>
                                                        <FormGroup className="mb-3">
                                                            <Label for="comercio_nombre" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                                                Nombre del comercio o institución *
                                                            </Label>
                                                            <Input
                                                                type="text"
                                                                id="comercio_nombre"
                                                                value={formSolicitud.comercio_nombre}
                                                                onChange={(e) => setFormSolicitud({ ...formSolicitud, comercio_nombre: e.target.value })}
                                                                required
                                                                disabled={enviandoSolicitud}
                                                                placeholder="Ej. Farmacia Central"
                                                            />
                                                        </FormGroup>
                                                    </Col>
                                                    <Col md={6}>
                                                        <FormGroup className="mb-3">
                                                            <Label for="contacto_nombre" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                                                Persona de contacto *
                                                            </Label>
                                                            <Input
                                                                type="text"
                                                                id="contacto_nombre"
                                                                value={formSolicitud.contacto_nombre}
                                                                onChange={(e) => setFormSolicitud({ ...formSolicitud, contacto_nombre: e.target.value })}
                                                                required
                                                                disabled={enviandoSolicitud}
                                                                placeholder="Ej. Juan Pérez"
                                                            />
                                                        </FormGroup>
                                                    </Col>
                                                </Row>

                                                <Row>
                                                    <Col md={6}>
                                                        <FormGroup className="mb-3">
                                                            <Label for="email" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                                                Correo electrónico *
                                                            </Label>
                                                            <Input
                                                                type="email"
                                                                id="email"
                                                                value={formSolicitud.email}
                                                                onChange={(e) => setFormSolicitud({ ...formSolicitud, email: e.target.value })}
                                                                required
                                                                disabled={enviandoSolicitud}
                                                                placeholder="Ej. contacto@comercio.com"
                                                            />
                                                        </FormGroup>
                                                    </Col>
                                                    <Col md={6}>
                                                        <FormGroup className="mb-3">
                                                            <Label for="telefono" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                                                Teléfono de contacto *
                                                            </Label>
                                                            <Input
                                                                type="tel"
                                                                id="telefono"
                                                                value={formSolicitud.telefono}
                                                                onChange={(e) => setFormSolicitud({ ...formSolicitud, telefono: e.target.value })}
                                                                required
                                                                disabled={enviandoSolicitud}
                                                                placeholder="Ej. 099 123 456"
                                                            />
                                                        </FormGroup>
                                                    </Col>
                                                </Row>

                                                <Row>
                                                    <Col md={6}>
                                                        <FormGroup className="mb-3">
                                                            <Label for="whatsapp" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                                                WhatsApp comercial (opcional)
                                                            </Label>
                                                            <Input
                                                                type="text"
                                                                id="whatsapp"
                                                                value={formSolicitud.whatsapp}
                                                                onChange={(e) => setFormSolicitud({ ...formSolicitud, whatsapp: e.target.value })}
                                                                disabled={enviandoSolicitud}
                                                                placeholder="Ej. 099123456"
                                                            />
                                                        </FormGroup>
                                                    </Col>
                                                    <Col md={6}>
                                                        <FormGroup className="mb-3">
                                                            <Label for="instagram" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                                                Instagram (opcional)
                                                            </Label>
                                                            <Input
                                                                type="text"
                                                                id="instagram"
                                                                value={formSolicitud.instagram}
                                                                onChange={(e) => setFormSolicitud({ ...formSolicitud, instagram: e.target.value })}
                                                                disabled={enviandoSolicitud}
                                                                placeholder="Ej. @mi.comercio"
                                                            />
                                                        </FormGroup>
                                                    </Col>
                                                </Row>

                                                <FormGroup className="mb-4">
                                                    <Label for="propuesta" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                                        Propuesta de beneficio y comentarios *
                                                    </Label>
                                                    <Input
                                                        type="textarea"
                                                        id="propuesta"
                                                        rows={4}
                                                        value={formSolicitud.propuesta}
                                                        onChange={(e) => setFormSolicitud({ ...formSolicitud, propuesta: e.target.value })}
                                                        required
                                                        disabled={enviandoSolicitud}
                                                        placeholder="Describí brevemente los beneficios que te gustaría ofrecer a los socios..."
                                                    />
                                                </FormGroup>

                                                <div className="text-end">
                                                    <Button
                                                        type="submit"
                                                        disabled={enviandoSolicitud}
                                                        className="editorial-pill-btn text-white px-4 py-2"
                                                        style={{
                                                            backgroundColor: artiguistaColors.azul,
                                                            fontSize: 'var(--text-sm)',
                                                        }}
                                                    >
                                                        {enviandoSolicitud ? (
                                                            <>
                                                                <Spinner size="sm" /> Enviando...
                                                            </>
                                                        ) : (
                                                            <>
                                                                Enviar propuesta <Send size={16} />
                                                            </>
                                                        )}
                                                    </Button>
                                                </div>
                                            </Form>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </Col>
                    </Row>
                </Container>
            </section>

            <ConvenioModal
                convenio={convenioSeleccionado}
                isOpen={modalAbierto}
                onClose={() => setModalAbierto(false)}
            />
        </main>
    );
}
