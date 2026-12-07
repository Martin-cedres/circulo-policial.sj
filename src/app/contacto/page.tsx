import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Row, Col } from 'reactstrap';
import { artiguistaColors } from '@/styles/colors';
import { MapPin, User, Clock, ArrowRight, Mail } from 'lucide-react';
import ContactoForm from './ContactoForm';
import AnimatedSection from '@/components/AnimatedSection';
import PageMasthead from '@/components/layout/PageMasthead';

export const metadata: Metadata = {
    title: 'Contacto | Círculo Policial San José, Uruguay',
    description:
        'Contactá al Círculo Policial San José. Estamos en San José de Mayo, disponibles para recibir consultas de la familia policial de todo Uruguay.',
    openGraph: {
        title: 'Contacto | Círculo Policial San José - Uruguay',
        description:
            'Dejanos tu consulta o visitanos en nuestra sede central en San José. Atención a todos los policías del país.',
        url: 'https://www.circulopolicialsj.org.uy/contacto',
        siteName: 'Círculo Policial San José',
        images: [
            {
                url: 'https://www.circulopolicialsj.org.uy/images/og-circulo-policial.jpg',
                secureUrl: 'https://www.circulopolicialsj.org.uy/images/og-circulo-policial.jpg',
                width: 1200,
                height: 630,
                type: 'image/jpeg',
                alt: 'Contacto Círculo Policial San José - Uruguay',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Contacto | Círculo Policial San José - Uruguay',
        description: 'Dejanos tu consulta o visitanos en nuestra sede central en San José.',
        images: ['https://www.circulopolicialsj.org.uy/images/og-circulo-policial.jpg'],
    },
};

export default function ContactoPage() {
    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <PageMasthead
                title="Contacto"
                description="Escribinos ante cualquier consulta sobre trámites, salones, cabañas o convenios."
            />

            <section className="py-4 py-md-5">
                <Container>
                    <Row className="g-4 g-lg-5 align-items-start">
                        {/* Información de Contacto */}
                        <Col lg={4}>
                            <AnimatedSection direction="left">
                                <div className="editorial-card-static p-4">
                                    <h2
                                        className="fw-bold mb-4"
                                        style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                    >
                                        Información de contacto
                                    </h2>

                                    <div
                                        className="pb-3 mb-3"
                                        style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
                                    >
                                        <h3
                                            className="fw-bold mb-1 d-flex align-items-center gap-2"
                                            style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}
                                        >
                                            <MapPin size={16} style={{ color: artiguistaColors.azul }} /> Dirección
                                        </h3>
                                        <p className="mb-0" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)', lineHeight: 1.55 }}>
                                            Calle Ituzaingó N° 441<br />
                                            San José de Mayo, Uruguay
                                        </p>
                                    </div>

                                    <div
                                        className="pb-3 mb-3"
                                        style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
                                    >
                                        <h3
                                            className="fw-bold mb-1 d-flex align-items-center gap-2"
                                            style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}
                                        >
                                            <User size={16} style={{ color: artiguistaColors.azul }} /> Presidente
                                        </h3>
                                        <p className="mb-0" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)' }}>
                                            Comisario Mayor (R) Darcy Gonzalez
                                        </p>
                                    </div>

                                    <div
                                        className="pb-3 mb-3"
                                        style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
                                    >
                                        <h3
                                            className="fw-bold mb-1 d-flex align-items-center gap-2"
                                            style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}
                                        >
                                            <Clock size={16} style={{ color: artiguistaColors.azul }} /> Horarios
                                        </h3>
                                        <p className="mb-0" style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-sm)', lineHeight: 1.55 }}>
                                            Consultar disponibilidad mediante el formulario de contacto.
                                        </p>
                                    </div>

                                    <div
                                        className="pb-3 mb-3"
                                        style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
                                    >
                                        <h3
                                            className="fw-bold mb-1 d-flex align-items-center gap-2"
                                            style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}
                                        >
                                            <Mail size={16} style={{ color: artiguistaColors.azul }} /> Correo electrónico
                                        </h3>
                                        <a
                                            href="mailto:sanjosecirculopolicial@gmail.com"
                                            className="text-decoration-none text-break fw-semibold"
                                            style={{ color: artiguistaColors.azul, fontSize: 'var(--text-sm)' }}
                                        >
                                            sanjosecirculopolicial@gmail.com
                                        </a>
                                    </div>

                                    <div>
                                        <h3
                                            className="fw-bold mb-2"
                                            style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}
                                        >
                                            Enlaces rápidos
                                        </h3>
                                        <div className="d-flex flex-column gap-2" style={{ fontSize: 'var(--text-sm)' }}>
                                            <Link
                                                href="/nosotros"
                                                className="d-inline-flex align-items-center gap-2 text-decoration-none fw-semibold hover-text-blue"
                                                style={{ color: artiguistaColors.azul }}
                                            >
                                                <ArrowRight size={15} /> Sobre nosotros
                                            </Link>
                                            <Link
                                                href="/beneficios"
                                                className="d-inline-flex align-items-center gap-2 text-decoration-none fw-semibold hover-text-blue"
                                                style={{ color: artiguistaColors.azul }}
                                            >
                                                <ArrowRight size={15} /> Beneficios
                                            </Link>
                                            <Link
                                                href="/asociarse"
                                                className="d-inline-flex align-items-center gap-2 text-decoration-none fw-semibold hover-text-blue"
                                                style={{ color: artiguistaColors.azul }}
                                            >
                                                <ArrowRight size={15} /> Hacerse socio
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </Col>

                        {/* Formulario */}
                        <Col lg={8}>
                            <AnimatedSection direction="right" delay={0.1}>
                                <ContactoForm />
                            </AnimatedSection>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Mapa de Google Maps */}
            <section
                className="py-5"
                style={{
                    backgroundColor: '#FFFFFF',
                    borderTop: `1px solid ${artiguistaColors.gris[200]}`,
                }}
            >
                <Container>
                    <AnimatedSection>
                        <div
                            className="editorial-card-static overflow-hidden"
                            style={{
                                height: '420px',
                                position: 'relative',
                                backgroundColor: artiguistaColors.superficieSutil,
                            }}
                        >
                            <iframe
                                src="https://maps.google.com/maps?hl=es&q=Ituzaing%C3%B3%20441,%20San%20Jos%C3%A9%20de%20Mayo,%20Uruguay&t=m&z=17&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="eager"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ubicación Círculo Policial San José"
                            />
                        </div>
                    </AnimatedSection>
                    <div className="mt-3">
                        <a
                            href="https://maps.app.goo.gl/uX7RzC5N3H1P5KZA9"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-none fw-bold d-inline-flex align-items-center gap-2 hover-text-blue"
                            style={{ color: artiguistaColors.azul, fontSize: 'var(--text-sm)' }}
                        >
                            <span>Abrir en Google Maps</span>
                            <ArrowRight size={15} />
                        </a>
                    </div>
                </Container>
            </section>
        </main>
    );
}
