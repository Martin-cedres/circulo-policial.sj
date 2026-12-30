'use client';

import { Container, Row, Col, Card, CardBody } from 'reactstrap';
import Image from 'next/image';
import Link from 'next/link';
import { artiguistaColors } from '@/styles/colors';
import { motion, useReducedMotion } from 'framer-motion';

interface Beneficio {
    titulo: string;
    descripcion: string;
    imagen: string;
    alt: string;
    href?: string;
}

const beneficiosSanJose: Beneficio[] = [
    {
        titulo: 'Salones de Eventos Sede Central',
        descripcion: 'Dos amplios salones sociales totalmente equipados para fiestas y reuniones, con tarifas preferenciales para socios y disponibilidad para público general.',
        imagen: '/images/salon-chico-circulo-policial-san-jose.webp',
        alt: 'Salones de eventos en sede central Ituzaingó',
    },
    {
        titulo: 'Cabañas en Balneario Ordeig',
        descripcion: 'Instalaciones recreativas sobre Camino Mauricio, a 2 cuadras de la playa, con gran patio arbolado, estacionamiento interior y churrasqueras techadas.',
        imagen: '/images/cabanas/cabana-ordeig-01.webp',
        alt: 'Cabañas del Círculo Policial en Balneario Ordeig',
        href: '/cabanas',
    },
    {
        titulo: 'Convenio Hogar Estudiantil',
        descripcion: 'Facilitamos nuestras instalaciones mediante un convenio con la Intendencia para el funcionamiento del Hogar Estudiantil, un servicio de apoyo a jóvenes estudiantes.',
        imagen: '/images/hogar-estudiantil-san-jose-de-mayo-circulo-policial.webp',
        alt: 'Fachada del Hogar Estudiantil San José de Mayo',
    },
    {
        titulo: 'Canastas Navideñas Anuales',
        descripcion: 'Reconocemos tu compromiso con la entrega de canastas navideñas, un presente especial de excelente calidad para compartir en familia durante las fiestas tradicionales.',
        imagen: '/images/canastas-circulo-policial-san-jose.webp',
        alt: 'Entrega de canastas navideñas para socios',
    },
];

export default function BeneficiosSanJoseSection() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            className="section-padding"
            style={{
                backgroundColor: artiguistaColors.gris[50],
                overflow: 'hidden',
            }}
        >
            <style>{`
                .beneficio-editorial-card {
                    border-radius: 1rem;
                    overflow: hidden;
                    background-color: #FFFFFF;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
                    transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .beneficio-editorial-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.1);
                }
                @media (prefers-reduced-motion: reduce) {
                    .beneficio-editorial-card {
                        transition-duration: 0.01ms;
                    }
                    .beneficio-editorial-card:hover {
                        transform: none;
                    }
                }
            `}</style>

            <Container>
                <motion.div
                    initial={shouldReduceMotion ? false : { y: 14 }}
                    whileInView={shouldReduceMotion ? undefined : { y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={
                        shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="text-start mb-4 mb-md-5"
                >
                    <h2
                        className="fw-bold mb-0"
                        style={{
                            color: artiguistaColors.azul,
                            fontSize: 'var(--text-heading)',
                            letterSpacing: '-0.025em',
                            lineHeight: 1.15,
                        }}
                    >
                        Servicios y Beneficios
                    </h2>
                </motion.div>

                <Row className="g-4 g-lg-5">
                    {beneficiosSanJose.map((beneficio, index) => (
                        <Col xs={12} md={6} key={beneficio.titulo} className="d-flex">
                            <motion.div
                                initial={shouldReduceMotion ? false : { y: 16 }}
                                whileInView={shouldReduceMotion ? undefined : { y: 0 }}
                                viewport={{ once: true, amount: 'some' }}
                                transition={
                                    shouldReduceMotion
                                        ? { duration: 0 }
                                        : { duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }
                                }
                                className="h-100 w-100 d-flex flex-column"
                            >
                                <Card className="h-100 w-100 border-0 d-flex flex-column beneficio-editorial-card">
                                    <div
                                        style={{
                                            position: 'relative',
                                            width: '100%',
                                            aspectRatio: '16/9',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        <Image
                                            src={beneficio.imagen}
                                            alt={beneficio.alt}
                                            fill
                                            style={{
                                                objectFit: 'cover',
                                            }}
                                            sizes="(max-width: 767px) 100vw, 50vw"
                                        />
                                    </div>
                                    <CardBody
                                        className="d-flex flex-column flex-grow-1"
                                        style={{ padding: 'clamp(1.25rem, 2.5vw, 1.75rem)' }}
                                    >
                                        <h3
                                            className="fw-bold mb-2"
                                            style={{
                                                color: artiguistaColors.azul,
                                                fontSize: 'var(--text-body)',
                                                lineHeight: 1.35,
                                            }}
                                        >
                                            {beneficio.titulo}
                                        </h3>
                                        <p
                                            className="mb-0"
                                            style={{
                                                fontSize: 'var(--text-sm)',
                                                lineHeight: 1.6,
                                                color: artiguistaColors.gris[700],
                                                maxWidth: '60ch',
                                            }}
                                        >
                                            {beneficio.descripcion}
                                        </p>
                                        {beneficio.href && (
                                            <Link
                                                href={beneficio.href}
                                                className="fw-bold mt-3 align-self-start text-decoration-none"
                                                style={{
                                                    color: artiguistaColors.azul,
                                                    fontSize: 'var(--text-sm)',
                                                }}
                                            >
                                                Ver fotos y reservar →
                                            </Link>
                                        )}
                                    </CardBody>
                                </Card>
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}
