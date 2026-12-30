import type { Metadata } from 'next';
import { Container, Row, Col } from 'reactstrap';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';
import AnimatedSection from '@/components/AnimatedSection';
import PageMasthead from '@/components/layout/PageMasthead';

export const metadata: Metadata = {
    title: 'Beneficios | Círculo Policial San José, Uruguay',
    description:
        'Descubre los beneficios exclusivos para socios en todo Uruguay: turismo, convenios médicos, cabañas, salones y más. El mejor Círculo Policial del país a tu servicio.',
};

interface Servicio {
    titulo: string;
    descripcion: string;
    imagen: string;
    alt: string;
    items: string[];
    cta?: {
        label: string;
        href: string;
    };
}

const servicios: Servicio[] = [
    {
        titulo: 'Salones de Eventos Sede Central',
        descripcion:
            'Dos amplios salones sociales totalmente equipados para fiestas y reuniones, con tarifas preferenciales para socios y disponibilidad para público general.',
        imagen: '/images/salon-chico-circulo-policial-san-jose.webp',
        alt: 'Salones de Eventos Sede Central',
        items: [
            'Dos salones totalmente equipados',
            'Disponibles para fiestas y eventos',
            'Espacios climatizados',
            'Tarifas preferenciales para socios',
        ],
    },
    {
        titulo: 'Cabañas en Balneario Ordeig',
        descripcion:
            'Ubicadas sobre Camino Mauricio, a solo 2 cuadras de la playa. Disfrutá de un gran parque arbolado con sombra, juegos infantiles, estacionamiento interior y churrasqueras techadas en ambas cabañas.',
        imagen: '/images/cabanas/cabana-ordeig-01.webp',
        alt: 'Cabañas en Balneario Ordeig sobre Camino Mauricio',
        items: [
            'A 2 cuadras de la playa (Camino Mauricio)',
            'Gran patio con sombra y juegos infantiles',
            'Estacionamiento interior y churrasqueras techadas',
            'Precios preferenciales para socios y público general',
        ],
        cta: {
            label: 'Ver fotos, comodidades y reservar',
            href: '/cabanas',
        },
    },
    {
        titulo: 'Convenio Hogar Estudiantil',
        descripcion:
            'Facilitamos nuestras instalaciones mediante un convenio con la Intendencia para el funcionamiento del Hogar Estudiantil, un servicio de apoyo a jóvenes estudiantes.',
        imagen: '/images/hogar-estudiantil-san-jose-de-mayo-circulo-policial.webp',
        alt: 'Hogar Estudiantil',
        items: [
            'Apoyo directo a la educación',
            'Convenio con Intendencia',
            'Compromiso social institucional',
            'Infraestructura disponible',
        ],
    },
    {
        titulo: 'Canastas Navideñas Anuales',
        descripcion:
            'Reconocemos tu compromiso con la entrega de canastas navideñas, un presente especial de excelente calidad para compartir en familia durante las fiestas tradicionales.',
        imagen: '/images/canastas-circulo-policial-san-jose.webp',
        alt: 'Canastas Navideñas Anuales',
        items: [
            'Entrega anual garantizada',
            'Productos de primera calidad',
            'Reconocimiento al socio',
            'Para todos nuestros asociados',
        ],
    },
];

export default function BeneficiosPage() {
    return (
        <main style={{ backgroundColor: '#F9FAFB' }}>
            <PageMasthead
                title="Beneficios para Socios"
                description="Instalaciones y servicios diseñados para el bienestar, el descanso y el acompañamiento de la familia policial."
            />

            {/* Bloques editoriales alternados */}
            <section className="section-padding">
                <Container>
                    <div className="d-flex flex-column gap-5">
                        {servicios.map((servicio, idx) => {
                            const imageRight = idx % 2 === 1;
                            const isLast = idx === servicios.length - 1;

                            return (
                                <AnimatedSection key={servicio.titulo} delay={idx * 0.05}>
                                    <div
                                        className={isLast ? '' : 'pb-5'}
                                        style={{
                                            borderBottom: isLast ? 'none' : `1px solid ${artiguistaColors.gris[200]}`,
                                        }}
                                    >
                                        <Row className="g-4 g-lg-5 align-items-center">
                                            <Col lg={6} className={imageRight ? 'order-lg-2' : ''}>
                                                <div
                                                    className="overflow-hidden"
                                                    style={{
                                                        position: 'relative',
                                                        aspectRatio: '16/10',
                                                        borderRadius: '0.75rem',
                                                        border: `1px solid ${artiguistaColors.gris[200]}`,
                                                        backgroundColor: artiguistaColors.superficieSutil,
                                                    }}
                                                >
                                                    <Image
                                                        src={servicio.imagen}
                                                        alt={servicio.alt}
                                                        fill
                                                        style={{ objectFit: 'cover' }}
                                                        sizes="(max-width: 991px) 100vw, 50vw"
                                                    />
                                                </div>
                                            </Col>

                                            <Col lg={6} className={imageRight ? 'order-lg-1' : ''}>
                                                <h2
                                                    className="fw-bold mb-3"
                                                    style={{
                                                        color: artiguistaColors.azul,
                                                        fontSize: 'var(--text-heading)',
                                                        letterSpacing: '-0.025em',
                                                        lineHeight: 1.2,
                                                    }}
                                                >
                                                    {servicio.titulo}
                                                </h2>

                                                <p
                                                    className="mb-4 prose-limit"
                                                    style={{
                                                        color: artiguistaColors.gris[700],
                                                        fontSize: 'var(--text-body)',
                                                        lineHeight: 1.65,
                                                    }}
                                                >
                                                    {servicio.descripcion}
                                                </p>

                                                <Row className="g-2">
                                                    {servicio.items.map((item) => (
                                                        <Col sm={6} key={item}>
                                                            <div
                                                                className="d-flex align-items-start gap-2 py-1"
                                                                style={{
                                                                    color: artiguistaColors.negro,
                                                                    fontSize: 'var(--text-sm)',
                                                                }}
                                                            >
                                                                <Check
                                                                    size={16}
                                                                    className="flex-shrink-0 mt-1"
                                                                    style={{ color: artiguistaColors.azul }}
                                                                />
                                                                <span>{item}</span>
                                                            </div>
                                                        </Col>
                                                    ))}
                                                </Row>

                                                {servicio.cta && (
                                                    <div className="mt-4">
                                                        <Link
                                                            href={servicio.cta.href}
                                                            className="editorial-pill-btn text-white d-inline-flex align-items-center gap-2"
                                                            style={{
                                                                backgroundColor: artiguistaColors.azul,
                                                                padding: '0.7rem 1.5rem',
                                                                fontSize: 'var(--text-sm)',
                                                            }}
                                                        >
                                                            {servicio.cta.label}
                                                            <ArrowRight size={16} aria-hidden="true" />
                                                        </Link>
                                                    </div>
                                                )}
                                            </Col>
                                        </Row>
                                    </div>
                                </AnimatedSection>
                            );
                        })}
                    </div>
                </Container>
            </section>

            {/* Cierre limpio */}
            <section
                className="section-padding text-white text-center"
                style={{
                    backgroundColor: '#010B1A',
                    borderTop: `1px solid ${artiguistaColors.gris[800]}`,
                }}
            >
                <Container>
                    <AnimatedSection direction="up">
                        <h2
                            className="fw-bold mb-3"
                            style={{
                                fontSize: 'var(--text-heading)',
                                letterSpacing: '-0.025em',
                                color: '#FFFFFF',
                            }}
                        >
                            Accedé a todos estos beneficios
                        </h2>
                        <p
                            className="mb-4 mx-auto prose-limit"
                            style={{
                                fontSize: 'var(--text-body)',
                                lineHeight: 1.6,
                                color: 'rgba(255, 255, 255, 0.85)',
                            }}
                        >
                            Sumate hoy y comenzá a disfrutar de los servicios exclusivos para socios.
                        </p>
                        <Link
                            href="/asociarse"
                            className="editorial-pill-btn text-white"
                            style={{
                                backgroundColor: artiguistaColors.rojo,
                                padding: '0.85rem 2.25rem',
                                fontSize: 'var(--text-body)',
                            }}
                        >
                            Hacete socio
                        </Link>
                    </AnimatedSection>
                </Container>
            </section>
        </main>
    );
}
