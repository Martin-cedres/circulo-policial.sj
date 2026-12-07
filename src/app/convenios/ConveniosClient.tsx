'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { 
    Container, Row, Col, Card, CardBody, 
    Form, FormGroup, Label, Input, Button, Alert, Spinner,
    Modal, ModalBody
} from 'reactstrap';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { artiguistaColors } from '@/styles/colors';
import AnimatedSection from '@/components/AnimatedSection';
import CarnetSocioDigital from '@/components/home/CarnetSocioDigital';
import { 
    ShoppingBag, HeartPulse, GraduationCap, 
    Utensils, Wrench, Landmark, MapPin, Globe, 
    Phone, Instagram, MessageCircle, Send, CheckCircle,
    LayoutGrid, Map, Trophy
} from 'lucide-react';
import type { Convenio } from '@/lib/convenios';

const ConveniosMapa = dynamic(
    () => import('@/components/home/ConveniosMapa'),
    { 
        ssr: false,
        loading: () => (
            <div className="d-flex flex-column align-items-center justify-content-center py-5 bg-light rounded-4 shadow-inner" style={{ minHeight: '450px' }}>
                <Spinner color="primary" className="mb-3" />
                <h4 className="fw-bold text-muted">Cargando mapa interactivo...</h4>
            </div>
        )
    }
);

const getCategoryIcon = (category: string, size = 24, colorClass?: string) => {
    const cls = colorClass || '';
    switch (category.toLowerCase()) {
        case 'deporte':
        case 'deportes':
            return <Trophy className={cls || "text-success"} size={size} />;
        case 'salud':
            return <HeartPulse className={cls || "text-danger"} size={size} />;
        case 'gastronomía':
            return <Utensils className={cls || "text-warning"} size={size} />;
        case 'educación':
            return <GraduationCap className={cls || "text-primary"} size={size} />;
        case 'servicios':
            return <Wrench className={cls || "text-secondary"} size={size} />;
        case 'financiero':
            return <Landmark className={cls || "text-success"} size={size} />;
        case 'comercio':
        default:
            return <ShoppingBag className={cls || "text-info"} size={size} />;
    }
};

const formatCategoryLabel = (category: string) => {
    const trimmed = category.trim();
    if (!trimmed) return '';
    return trimmed === trimmed.toUpperCase()
        ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase()
        : trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
};

interface ConveniosClientProps {
    initialConvenios: Convenio[];
}

export default function ConveniosClient({ initialConvenios }: ConveniosClientProps) {
    const [convenios] = useState<Convenio[]>(initialConvenios || []);
    const [convenioSeleccionado, setConvenioSeleccionado] = useState<Convenio | null>(null);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('todas');

    // Estado para el formulario de solicitudes
    const [formSolicitud, setFormSolicitud] = useState({
        comercio_nombre: '',
        contacto_nombre: '',
        email: '',
        telefono: '',
        whatsapp: '',
        instagram: '',
        propuesta: ''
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
                body: JSON.stringify(formSolicitud)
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
                    propuesta: ''
                });
            } else {
                setSolicitudError(data.error || 'Error al enviar la propuesta. Revisa los datos.');
            }
        } catch (err) {
            setSolicitudError('Error de red. Intenta nuevamente.');
        } finally {
            setEnviandoSolicitud(false);
        }
    };

    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            {/* Encabezado compacto del directorio */}
            <section
                style={{
                    backgroundColor: '#FFFFFF',
                    borderBottom: '1px solid #E5E7EB',
                    padding: '2.5rem 0 2rem',
                }}
            >
                <Container>
                    <h1
                        className="fw-bold mb-2"
                        style={{
                            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                            letterSpacing: '-0.025em',
                            color: artiguistaColors.azul,
                        }}
                    >
                        Convenios Comerciales
                    </h1>
                    <p
                        className="text-muted mb-0 prose-limit"
                        style={{ fontSize: 'var(--text-body)', lineHeight: '1.6' }}
                    >
                        Ahorrá y disfrutá. Presentá tu carnet de socio del Círculo Policial San José y accedé a beneficios exclusivos.
                    </p>
                </Container>
            </section>

            {/* Listado de Convenios (abre directo al catálogo) */}
            <section className="py-4 py-md-5" id="listado">
                <Container>
                    {convenios.length === 0 ? (
                        <div className="text-center py-5 bg-white rounded-4 shadow-sm border p-5">
                            <ShoppingBag size={48} className="text-muted mb-3" />
                            <h3 className="h5 fw-bold text-dark">No hay convenios registrados</h3>
                            <p className="text-muted">Pronto sumaremos más convenios con comercios.</p>
                        </div>
                    ) : (
                        <>
                            {/* Switcher de Vista y Filtro de Categorías */}
                            <div className="d-flex flex-column align-items-center mb-4 gap-3">
                                <div 
                                    className="p-1 d-inline-flex bg-light rounded-pill shadow-sm"
                                    style={{ border: `1px solid ${artiguistaColors.gris[200]}` }}
                                >
                                    <Button
                                        size="sm"
                                        onClick={() => setVista('lista')}
                                        className="rounded-pill px-4 py-2 border-0 fw-semibold d-flex align-items-center gap-2"
                                        style={{
                                            backgroundColor: vista === 'lista' ? artiguistaColors.azul : 'transparent',
                                            color: vista === 'lista' ? '#ffffff' : artiguistaColors.gris[700],
                                            boxShadow: vista === 'lista' ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                                            fontSize: 'var(--text-sm)',
                                            transition: 'background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1)'
                                        }}
                                    >
                                        <LayoutGrid size={16} /> Vista de Lista
                                    </Button>
                                    <Button
                                        size="sm"
                                        onClick={() => setVista('mapa')}
                                        className="rounded-pill px-4 py-2 border-0 fw-semibold d-flex align-items-center gap-2"
                                        style={{
                                            backgroundColor: vista === 'mapa' ? artiguistaColors.azul : 'transparent',
                                            color: vista === 'mapa' ? '#ffffff' : artiguistaColors.gris[700],
                                            boxShadow: vista === 'mapa' ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                                            fontSize: 'var(--text-sm)',
                                            transition: 'background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1)'
                                        }}
                                    >
                                        <Map size={16} /> Mapa de Alianzas
                                    </Button>
                                </div>

                                {/* Filtro por Categorías en barra de pestañas horizontal */}
                                {vista === 'lista' && (
                                    <div
                                        role="tablist"
                                        aria-label="Filtrar convenios por categoría"
                                        className="d-flex align-items-center gap-1 overflow-x-auto hide-scrollbar w-100 justify-content-start justify-content-md-center border-bottom"
                                        style={{ borderColor: artiguistaColors.gris[200] }}
                                    >
                                        {[
                                            { id: 'todas', label: 'Todas' },
                                            ...Array.from(new Set(convenios.map(c => c.categoria ? c.categoria.trim() : '').filter(Boolean)))
                                                .map(cat => ({
                                                    id: cat,
                                                    label: formatCategoryLabel(cat)
                                                }))
                                        ].map(cat => {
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

                            {/* Contenido según vista */}
                            {vista === 'mapa' ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                    className="mb-5"
                                >
                                    <ConveniosMapa convenios={convenios} />
                                </motion.div>
                            ) : (
                                <Row className="g-3 g-md-4 mb-5">
                                    <AnimatePresence mode="popLayout">
                                        {convenios
                                            .filter(c => categoriaSeleccionada === 'todas' || c.categoria.toLowerCase().includes(categoriaSeleccionada.toLowerCase()))
                                            .map((c) => (
                                            <Col xs={12} sm={6} lg={3} key={c.id} className="d-flex">
                                                <motion.div
                                                    layout
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.95 }}
                                                    whileHover={{ y: -6 }}
                                                    transition={{ 
                                                        type: "spring", 
                                                        stiffness: 300, 
                                                        damping: 20 
                                                    }}
                                                    className="h-100 w-100 d-flex flex-column"
                                                >
                                                    <Card 
                                                        className="h-100 w-100 border-0 overflow-hidden d-flex flex-column shadow-sm"
                                                        style={{ 
                                                            borderRadius: '1rem', 
                                                            backgroundColor: '#ffffff', 
                                                            boxShadow: '0 4px 18px rgba(0, 36, 79, 0.06)',
                                                            border: `1px solid ${artiguistaColors.gris[200]}`,
                                                            transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1)'
                                                        }}
                                                    >
                                                        {/* Foto / Banner del Comercio */}
                                                        <div 
                                                            className="position-relative w-100 overflow-hidden bg-white" 
                                                            style={{ 
                                                                aspectRatio: '1/1', 
                                                                borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                                                                borderTopLeftRadius: '1rem',
                                                                borderTopRightRadius: '1rem'
                                                            }}
                                                        >
                                                            {c.logo_url ? (
                                                                <Image
                                                                  src={c.logo_url}
                                                                  alt={c.nombre}
                                                                  fill
                                                                  unoptimized
                                                                  className="p-2 p-sm-3 p-md-4"
                                                                  style={{ 
                                                                      objectFit: 'contain',
                                                                      borderTopLeftRadius: '1rem',
                                                                      borderTopRightRadius: '1rem'
                                                                  }}
                                                                />
                                                            ) : (
                                                                <div 
                                                                    className="w-100 h-100 d-flex align-items-center justify-content-center"
                                                                    style={{
                                                                        background: `linear-gradient(135deg, ${artiguistaColors.azulOscuro} 0%, ${artiguistaColors.azul} 100%)`,
                                                                        borderTopLeftRadius: '1rem',
                                                                        borderTopRightRadius: '1rem'
                                                                    }}
                                                                >
                                                                    <div className="d-none d-sm-block">
                                                                        {getCategoryIcon(c.categoria, 44, 'text-white')}
                                                                    </div>
                                                                    <div className="d-block d-sm-none">
                                                                        {getCategoryIcon(c.categoria, 30, 'text-white')}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        <CardBody 
                                                            className="d-flex flex-column flex-grow-1" 
                                                            style={{ padding: '1.25rem' }}
                                                        >
                                                             <h3 
                                                                 className="fw-bold text-dark mb-2 lh-sm" 
                                                                 title={c.nombre}
                                                                 style={{
                                                                     fontSize: 'var(--text-body)',
                                                                     display: '-webkit-box',
                                                                     WebkitLineClamp: 2,
                                                                     WebkitBoxOrient: 'vertical',
                                                                     overflow: 'hidden',
                                                                     minHeight: '2.5em'
                                                                 }}
                                                             >
                                                                 {c.nombre}
                                                             </h3>
                                                             
                                                             <div 
                                                                 className="fw-bold mb-2 px-2 py-1 rounded text-truncate" 
                                                                 style={{ 
                                                                     color: artiguistaColors.rojo, 
                                                                     backgroundColor: `${artiguistaColors.rojo}10`,
                                                                     width: 'fit-content',
                                                                     fontSize: 'var(--text-sm)',
                                                                     maxWidth: '100%'
                                                                 }}
                                                                 title={c.beneficio}
                                                             >
                                                                 {c.beneficio}
                                                             </div>

                                                             {c.descripcion && (
                                                                 <p 
                                                                     className="text-muted mb-2 flex-grow-1" 
                                                                     style={{ 
                                                                         fontSize: 'var(--text-sm)', 
                                                                         lineHeight: '1.45',
                                                                         display: '-webkit-box',
                                                                         WebkitLineClamp: 2,
                                                                         WebkitBoxOrient: 'vertical',
                                                                         overflow: 'hidden'
                                                                     }}
                                                                 >
                                                                     {c.descripcion}
                                                                 </p>
                                                             )}

                                                             {c.direccion && (
                                                                 <div 
                                                                     className="d-flex align-items-center gap-1 text-muted mb-3 mt-auto"
                                                                     style={{ fontSize: 'var(--text-sm)' }}
                                                                 >
                                                                     <MapPin size={14} className="text-danger flex-shrink-0" />
                                                                     <span className="text-truncate" title={c.direccion}>{c.direccion}</span>
                                                                 </div>
                                                             )}

                                                             <div className="pt-2 border-top w-100 mt-auto">
                                                                 <Button 
                                                                     className="btn-sm text-white d-flex align-items-center justify-content-center gap-2 py-2 shadow-sm w-100 border-0"
                                                                     style={{ 
                                                                         backgroundColor: artiguistaColors.azul, 
                                                                         fontSize: 'var(--text-sm)', 
                                                                         borderRadius: '8px', 
                                                                         color: '#ffffff',
                                                                         fontWeight: 'bold',
                                                                         transition: 'background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1)'
                                                                     }}
                                                                     onClick={() => {
                                                                         setConvenioSeleccionado(c);
                                                                         setModalAbierto(true);
                                                                     }}
                                                                 >
                                                                     <span>Ver Convenio</span>
                                                                 </Button>
                                                             </div>
                                                        </CardBody>
                                                    </Card>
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
            <section className="py-5" style={{ backgroundColor: '#ffffff', borderTop: `1px solid ${artiguistaColors.gris[200]}` }}>
                <Container>
                    <Row className="align-items-center g-5">
                        <Col lg={6}>
                            <AnimatedSection direction="left">
                                <h2
                                    className="fw-bold mb-4"
                                    style={{
                                        color: artiguistaColors.azul,
                                        fontSize: 'var(--text-heading)',
                                        letterSpacing: '-0.025em',
                                    }}
                                >
                                    ¿Cómo acceder a los descuentos?
                                </h2>
                                <p className="text-muted mb-4 prose-limit" style={{ fontSize: 'var(--text-body)', lineHeight: '1.7' }}>
                                    Para disfrutar de los beneficios en los comercios adheridos, solo tenés que presentar tu <strong>Carnet de Socio</strong> junto con tu <strong>Cédula de Identidad</strong> y mantener tu cuota social al día.
                                </p>
                                
                                {/* Pasos */}
                                <div className="d-flex flex-column gap-3 mb-5">
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white shadow-sm tabular-nums" style={{ width: '32px', height: '32px', backgroundColor: artiguistaColors.azul, flexShrink: 0, fontSize: 'var(--text-sm)' }}>1</div>
                                        <div>
                                            <h4 className="fw-bold text-dark mb-1" style={{ fontSize: 'var(--text-body)' }}>Asociate al Círculo Policial</h4>
                                            <p className="text-muted mb-0" style={{ fontSize: 'var(--text-sm)' }}>Adquirí tu carnet oficial de socio para formar parte de la red de beneficios.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white shadow-sm tabular-nums" style={{ width: '32px', height: '32px', backgroundColor: artiguistaColors.doradoTexto, flexShrink: 0, fontSize: 'var(--text-sm)' }}>2</div>
                                        <div>
                                            <h4 className="fw-bold text-dark mb-1" style={{ fontSize: 'var(--text-body)' }}>Presentá el Carnet + tu C.I.</h4>
                                            <p className="text-muted mb-0" style={{ fontSize: 'var(--text-sm)' }}>Al realizar tu compra en el comercio adherido, presentá tu carnet de socio junto a tu Cédula de Identidad.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white shadow-sm tabular-nums" style={{ width: '32px', height: '32px', backgroundColor: artiguistaColors.azul, flexShrink: 0, fontSize: 'var(--text-sm)' }}>3</div>
                                        <div>
                                            <h4 className="fw-bold text-dark mb-1" style={{ fontSize: 'var(--text-body)' }}>Disfrutá del Beneficio</h4>
                                            <p className="text-muted mb-0" style={{ fontSize: 'var(--text-sm)' }}>El comercio te aplicará el descuento directo correspondiente (con la cuota social al día).</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <Link
                                        href="/asociarse"
                                        className="btn fw-bold border-0 shadow-sm d-inline-flex align-items-center"
                                        style={{
                                            backgroundColor: artiguistaColors.azul,
                                            color: '#FFFFFF',
                                            borderRadius: '50px',
                                            padding: '0.875rem 1.75rem',
                                            fontSize: 'var(--text-body)',
                                            transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                        }}
                                    >
                                        Quiero Asociarme y Obtener mi Carnet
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

            {/* Formulario de Marketing y Registro B2B */}
            <section 
                id="sumarse"
                className="py-5 text-white"
                style={{
                    background: `linear-gradient(135deg, ${artiguistaColors.azul} 0%, ${artiguistaColors.azulOscuro} 100%)`
                }}
            >
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={8} xl={7}>
                            <div className="text-center mb-5">
                                <h2 className="fw-bold mb-3" style={{ fontSize: 'var(--text-heading)', letterSpacing: '-0.025em' }}>¿Querés sumar tu comercio o institución?</h2>
                                <p className="opacity-90 mx-auto prose-limit" style={{ fontSize: 'var(--text-body)', lineHeight: '1.6' }}>
                                    Es un excelente canal de promoción. Ofrecé un descuento o beneficio a nuestros afiliados, dale presencia digital a tu marca en nuestra web y atraé nuevos clientes.
                                </p>
                            </div>

                            {!mostrarFormulario ? (
                                <div className="text-center">
                                    <Button
                                        onClick={() => setMostrarFormulario(true)}
                                        size="lg"
                                        className="fw-bold px-5 py-3"
                                        style={{
                                            backgroundColor: '#ffffff',
                                            color: artiguistaColors.azul,
                                            borderColor: '#ffffff',
                                            borderRadius: '50px',
                                            fontSize: 'var(--text-body)',
                                            boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                                            transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1)'
                                        }}
                                    >
                                        Comenzar Registro de Alianza <Send size={18} className="ms-2" />
                                    </Button>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <Card className="border-0 shadow-lg text-dark overflow-hidden" style={{ borderRadius: '1.5rem' }}>
                                        <CardBody className="p-4 p-md-5">
                                            <div className="d-flex justify-content-between align-items-center mb-4">
                                                <h3 className="h5 fw-bold mb-0" style={{ color: artiguistaColors.azul }}>
                                                    Enviar propuesta de convenio
                                                </h3>
                                                <Button
                                                    close
                                                    onClick={() => setMostrarFormulario(false)}
                                                    title="Cerrar Formulario"
                                                />
                                            </div>

                                            {solicitudSuccess ? (
                                                <div className="text-center py-4">
                                                    <CheckCircle className="text-success mb-3" size={64} />
                                                    <h4 className="fw-bold text-success">¡Propuesta enviada con éxito!</h4>
                                                    <p className="text-muted">
                                                        Agradecemos tu interés en colaborar con nosotros. Nuestro equipo administrativo revisará tu propuesta y se pondrá en contacto a la brevedad.
                                                    </p>
                                                </div>
                                            ) : (
                                                <Form onSubmit={handleFormSubmit}>
                                                    {solicitudError && <Alert color="danger">{solicitudError}</Alert>}
                                                    
                                                    <Row>
                                                        <Col md={6}>
                                                            <FormGroup className="mb-3">
                                                                <Label for="comercio_nombre" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>Nombre del comercio o institución *</Label>
                                                                <Input
                                                                    type="text"
                                                                    id="comercio_nombre"
                                                                    value={formSolicitud.comercio_nombre}
                                                                    onChange={e => setFormSolicitud({...formSolicitud, comercio_nombre: e.target.value})}
                                                                    required
                                                                    disabled={enviandoSolicitud}
                                                                    placeholder="Ej. Farmacia Central"
                                                                />
                                                            </FormGroup>
                                                        </Col>
                                                        <Col md={6}>
                                                            <FormGroup className="mb-3">
                                                                <Label for="contacto_nombre" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>Nombre de contacto (responsable) *</Label>
                                                                <Input
                                                                    type="text"
                                                                    id="contacto_nombre"
                                                                    value={formSolicitud.contacto_nombre}
                                                                    onChange={e => setFormSolicitud({...formSolicitud, contacto_nombre: e.target.value})}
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
                                                                <Label for="email" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>Correo electrónico *</Label>
                                                                <Input
                                                                    type="email"
                                                                    id="email"
                                                                    value={formSolicitud.email}
                                                                    onChange={e => setFormSolicitud({...formSolicitud, email: e.target.value})}
                                                                    required
                                                                    disabled={enviandoSolicitud}
                                                                    placeholder="Ej. contacto@comercio.com"
                                                                />
                                                            </FormGroup>
                                                        </Col>
                                                        <Col md={6}>
                                                            <FormGroup className="mb-3">
                                                                <Label for="telefono" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>Teléfono de contacto *</Label>
                                                                <Input
                                                                    type="tel"
                                                                    id="telefono"
                                                                    value={formSolicitud.telefono}
                                                                    onChange={e => setFormSolicitud({...formSolicitud, telefono: e.target.value})}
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
                                                                <Label for="whatsapp" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>WhatsApp comercial (opcional)</Label>
                                                                <Input
                                                                    type="text"
                                                                    id="whatsapp"
                                                                    value={formSolicitud.whatsapp}
                                                                    onChange={e => setFormSolicitud({...formSolicitud, whatsapp: e.target.value})}
                                                                    disabled={enviandoSolicitud}
                                                                    placeholder="Ej. 099123456"
                                                                />
                                                            </FormGroup>
                                                        </Col>
                                                        <Col md={6}>
                                                            <FormGroup className="mb-3">
                                                                <Label for="instagram" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>Instagram (opcional)</Label>
                                                                <Input
                                                                    type="text"
                                                                    id="instagram"
                                                                    value={formSolicitud.instagram}
                                                                    onChange={e => setFormSolicitud({...formSolicitud, instagram: e.target.value})}
                                                                    disabled={enviandoSolicitud}
                                                                    placeholder="Ej. @mi.comercio"
                                                                />
                                                            </FormGroup>
                                                        </Col>
                                                    </Row>

                                                    <FormGroup className="mb-4">
                                                        <Label for="propuesta" className="fw-semibold text-muted" style={{ fontSize: 'var(--text-sm)' }}>Propuesta de beneficio / comentarios *</Label>
                                                        <Input
                                                            type="textarea"
                                                            id="propuesta"
                                                            rows={4}
                                                            value={formSolicitud.propuesta}
                                                            onChange={e => setFormSolicitud({...formSolicitud, propuesta: e.target.value})}
                                                            required
                                                            disabled={enviandoSolicitud}
                                                            placeholder="Describí brevemente los beneficios que te gustaría ofrecer a los socios..."
                                                        />
                                                    </FormGroup>

                                                    <div className="text-end">
                                                        <Button
                                                            type="submit"
                                                            disabled={enviandoSolicitud}
                                                            className="px-4 py-2 hover-scale shadow-sm border-0"
                                                            style={{ 
                                                                backgroundColor: artiguistaColors.azul, 
                                                                borderColor: artiguistaColors.azul, 
                                                                fontWeight: 'bold',
                                                                borderRadius: '50px' 
                                                            }}
                                                        >
                                                            {enviandoSolicitud ? (
                                                                <>
                                                                    <Spinner size="sm" className="me-2" /> Enviando...
                                                                </>
                                                            ) : (
                                                                <>
                                                                    Enviar Propuesta <Send size={18} className="ms-2" />
                                                                </>
                                                            )}
                                                        </Button>
                                                    </div>
                                                </Form>
                                            )}
                                        </CardBody>
                                    </Card>
                                </motion.div>
                            )}
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Modal de Detalle de Convenio */}
            {convenioSeleccionado && (
                <Modal 
                    isOpen={modalAbierto} 
                    toggle={() => setModalAbierto(false)} 
                    centered 
                    size="md"
                    className="border-0 shadow-lg"
                    contentClassName="rounded-4 overflow-hidden border-0"
                >
                    <div 
                        className="p-4 text-white d-flex align-items-center justify-content-between position-relative border-0"
                        style={{
                            background: `linear-gradient(135deg, ${artiguistaColors.azulOscuro} 0%, ${artiguistaColors.azul} 100%)`,
                        }}
                    >
                        <div className="d-flex align-items-center gap-3">
                            <div 
                                className="d-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm position-relative"
                                style={{ width: '56px', height: '56px', flexShrink: 0, overflow: 'hidden', position: 'relative' }}
                            >
                                {convenioSeleccionado.logo_url ? (
                                    <Image 
                                        src={convenioSeleccionado.logo_url} 
                                        alt={convenioSeleccionado.nombre} 
                                        fill
                                        unoptimized
                                        style={{ objectFit: 'contain', padding: '6px' }}
                                    />
                                ) : (
                                    getCategoryIcon(convenioSeleccionado.categoria, 28, 'text-primary')
                                )}
                            </div>
                            <div>
                                <span className="text-white-50 fw-semibold d-block mb-1" style={{ fontSize: 'var(--text-sm)' }}>
                                    Convenio · {convenioSeleccionado.categoria}
                                </span>
                                <h4 className="m-0 fw-bold text-white lh-sm" style={{ fontSize: 'var(--text-body)' }}>{convenioSeleccionado.nombre}</h4>
                            </div>
                        </div>
                        <button 
                            onClick={() => setModalAbierto(false)}
                            className="btn border-0 text-white p-2 bg-white bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
                            style={{ width: '36px', height: '36px' }}
                            aria-label="Cerrar"
                        >
                            <span style={{ fontSize: '20px', fontWeight: 'bold', lineHeight: '0' }}>&times;</span>
                        </button>
                    </div>

                    <ModalBody className="p-4 bg-white">
                        {/* Beneficio destacado */}
                        <div className="mb-4">
                            <span className="text-muted d-block mb-1 fw-semibold" style={{ fontSize: 'var(--text-sm)' }}>Beneficio especial</span>
                            <div 
                                className="fw-bold px-3 py-2 rounded-3 text-center" 
                                style={{ 
                                    color: artiguistaColors.rojo, 
                                    backgroundColor: `${artiguistaColors.rojo}10`,
                                    border: `1px solid ${artiguistaColors.rojo}20`,
                                    fontSize: 'var(--text-body)'
                                }}
                            >
                                {convenioSeleccionado.beneficio}
                            </div>
                        </div>

                        {/* Descripción completa */}
                        {convenioSeleccionado.descripcion && (
                            <div className="mb-4">
                                <span className="text-muted d-block mb-1 fw-semibold" style={{ fontSize: 'var(--text-sm)' }}>Detalles del convenio</span>
                                <p className="text-dark m-0 prose-limit" style={{ fontSize: 'var(--text-body)', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                                    {convenioSeleccionado.descripcion}
                                </p>
                            </div>
                        )}

                        {/* Dirección */}
                        {convenioSeleccionado.direccion && (
                            <div className="mb-4 p-3 bg-light rounded-3 d-flex align-items-start gap-2">
                                <MapPin size={18} className="text-danger flex-shrink-0 mt-0.5" />
                                <div>
                                    <span className="text-muted d-block fw-semibold" style={{ fontSize: 'var(--text-sm)' }}>Ubicación / Dirección</span>
                                    <span className="text-dark fw-medium" style={{ fontSize: 'var(--text-sm)' }}>{convenioSeleccionado.direccion}</span>
                                </div>
                            </div>
                        )}

                        {/* Botones de contacto */}
                        <div className="d-flex flex-column gap-2 pt-3 border-top w-100">
                            <span className="text-muted d-block mb-1 fw-semibold" style={{ fontSize: 'var(--text-sm)' }}>Opciones de contacto</span>
                            
                            {convenioSeleccionado.whatsapp && (
                                <a 
                                    href={`https://wa.me/${convenioSeleccionado.whatsapp.replace(/[^0-9]/g, '')}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-success text-white d-flex align-items-center justify-content-center gap-2 py-2.5 shadow-sm w-100"
                                    style={{ 
                                        backgroundColor: '#25D366', 
                                        borderColor: '#25D366', 
                                        fontSize: 'var(--text-sm)', 
                                        borderRadius: '8px', 
                                        color: '#ffffff',
                                        fontWeight: 'bold',
                                        textDecoration: 'none'
                                    }}
                                >
                                    <MessageCircle size={16} style={{ stroke: '#ffffff' }} />
                                    <span>Contactar por WhatsApp</span>
                                </a>
                            )}

                            {convenioSeleccionado.sitio_web && (
                                <a 
                                    href={convenioSeleccionado.sitio_web.startsWith('http') ? convenioSeleccionado.sitio_web : `https://${convenioSeleccionado.sitio_web}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn text-white d-flex align-items-center justify-content-center gap-2 py-2.5 shadow-sm w-100"
                                    style={{ 
                                        backgroundColor: artiguistaColors.azul, 
                                        borderColor: artiguistaColors.azul, 
                                        fontSize: 'var(--text-sm)', 
                                        borderRadius: '8px', 
                                        color: '#ffffff',
                                        fontWeight: 'bold',
                                        textDecoration: 'none'
                                    }}
                                >
                                    <Globe size={16} style={{ stroke: '#ffffff' }} />
                                    <span>Visitar Sitio Web</span>
                                </a>
                            )}

                            {convenioSeleccionado.instagram && (
                                <a 
                                    href={convenioSeleccionado.instagram.startsWith('http') ? convenioSeleccionado.instagram : `https://instagram.com/${convenioSeleccionado.instagram.replace('@', '')}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn text-white d-flex align-items-center justify-content-center gap-2 py-2.5 shadow-sm w-100"
                                    style={{ 
                                        backgroundColor: '#E1306C', 
                                        borderColor: '#E1306C', 
                                        fontSize: 'var(--text-sm)', 
                                        borderRadius: '8px', 
                                        color: '#ffffff',
                                        fontWeight: 'bold',
                                        textDecoration: 'none'
                                    }}
                                >
                                    <Instagram size={16} style={{ stroke: '#ffffff' }} />
                                    <span>Seguir en Instagram</span>
                                </a>
                            )}

                            {convenioSeleccionado.telefono && (
                                <a 
                                    href={`tel:${convenioSeleccionado.telefono.replace(/[^0-9+]/g, '')}`} 
                                    className="btn text-white d-flex align-items-center justify-content-center gap-2 py-2.5 shadow-sm w-100"
                                    style={{ 
                                        backgroundColor: artiguistaColors.azulOscuro, 
                                        borderColor: artiguistaColors.azulOscuro, 
                                        fontSize: 'var(--text-sm)', 
                                        borderRadius: '8px', 
                                        color: '#ffffff',
                                        fontWeight: 'bold',
                                        textDecoration: 'none'
                                    }}
                                >
                                    <Phone size={16} style={{ stroke: '#ffffff' }} />
                                    <span>Llamar al {convenioSeleccionado.telefono}</span>
                                </a>
                            )}
                        </div>
                    </ModalBody>
                </Modal>
            )}
        </main>
    );
}
