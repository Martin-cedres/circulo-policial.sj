import type { Metadata } from 'next';
import { Container, Row, Col } from 'reactstrap';
import Image from 'next/image';
import Link from 'next/link';
import { artiguistaColors } from '@/styles/colors';
import { Target, Eye, Star, TrendingUp, Home, Handshake, PartyPopper, Globe } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import PageMasthead from '@/components/layout/PageMasthead';

export const revalidate = 86400; // 24 hours

export const metadata: Metadata = {
    title: 'Nuestra Historia | Círculo Policial San José, Uruguay',
    description:
        'Conoce los 82 años de compromiso institucional del Círculo Policial San José, brindando servicios y beneficios a toda la familia policial de Uruguay. Fundado el 15 de abril de 1944. Neutralidad política y defensa del policía.',
};

export default function NosotrosPage() {
    return (
        <main style={{ backgroundColor: '#F9FAFB' }}>
            <PageMasthead
                title="Nuestra Historia"
                description="82 años fortaleciendo la familia policial de San José con neutralidad y vocación de servicio."
            />

            {/* Sección: Fundación 1944 */}
            <section className="section-padding overflow-hidden">
                <Container>
                    <Row className="align-items-center g-4 g-lg-5">
                        <Col lg={5}>
                            <AnimatedSection direction="none">
                                <div
                                    className="editorial-card-static overflow-hidden"
                                    style={{
                                        position: 'relative',
                                        aspectRatio: '4/3',
                                        backgroundColor: '#FFFFFF',
                                    }}
                                >
                                    <Image
                                        src="/images/logo-circulo-policial.png"
                                        alt="Escudo Oficial - Fundado 15-4-1944"
                                        fill
                                        style={{ objectFit: 'contain', padding: '2.5rem' }}
                                        sizes="(max-width: 991px) 100vw, 42vw"
                                    />
                                </div>
                            </AnimatedSection>
                        </Col>
                        <Col lg={7}>
                            <AnimatedSection direction="none">
                                <div className="ps-lg-3">
                                    <h2
                                        className="fw-bold mb-3 text-start"
                                        style={{
                                            color: artiguistaColors.azul,
                                            fontSize: 'var(--text-heading)',
                                            letterSpacing: '-0.025em',
                                        }}
                                    >
                                        Fundación y Trayectoria
                                    </h2>
                                    <p
                                        className="mb-3 text-start prose-limit"
                                        style={{
                                            fontSize: 'var(--text-body)',
                                            lineHeight: 1.7,
                                            color: artiguistaColors.gris[800],
                                        }}
                                    >
                                        El Círculo Policial &ldquo;Gral. José Artigas&rdquo; de San José fue fundado el <strong>15 de abril de 1944</strong>, con el propósito inalterable de unir y apoyar a la familia policial en nuestro departamento.
                                    </p>
                                    <p
                                        className="mb-0 text-start prose-limit"
                                        style={{
                                            fontSize: 'var(--text-body)',
                                            lineHeight: 1.7,
                                            color: artiguistaColors.gris[800],
                                        }}
                                    >
                                        Desde la obtención de nuestra <strong>Personería Jurídica en 1948</strong>, hemos trabajado incansablemente bajo una estricta <strong>neutralidad política, racial y religiosa</strong>, garantizando un espacio de respeto para todos.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Sección: Misión, Visión y Valores */}
            <section
                className="section-padding"
                style={{
                    backgroundColor: '#FFFFFF',
                    borderTop: `1px solid ${artiguistaColors.gris[200]}`,
                    borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                }}
            >
                <Container>
                    <AnimatedSection>
                        <div className="mb-4 mb-md-5">
                            <h2
                                className="fw-bold mb-0"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-heading)',
                                    letterSpacing: '-0.025em',
                                }}
                            >
                                Misión, Visión y Valores
                            </h2>
                        </div>
                    </AnimatedSection>
                    <Row className="g-4">
                        <Col md={4} className="d-flex">
                            <AnimatedSection delay={0.05} className="w-100 h-100">
                                <div
                                    className="editorial-card-static p-4 h-100"
                                    style={{ borderTop: `3px solid ${artiguistaColors.azul}` }}
                                >
                                    <h3
                                        className="fw-bold mb-3 d-flex align-items-center gap-2"
                                        style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                    >
                                        <Target size={20} /> Misión
                                    </h3>
                                    <p
                                        className="prose-limit mb-0"
                                        style={{
                                            fontSize: 'var(--text-body)',
                                            lineHeight: 1.65,
                                            color: artiguistaColors.gris[700],
                                        }}
                                    >
                                        Promover la solidaridad y el bienestar integral de la familia policial, brindando servicios de excelencia y manteniendo instalaciones de primer nivel para el beneficio recreativo y social de todos nuestros asociados.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </Col>
                        <Col md={4} className="d-flex">
                            <AnimatedSection delay={0.1} className="w-100 h-100">
                                <div
                                    className="editorial-card-static p-4 h-100"
                                    style={{ borderTop: `3px solid ${artiguistaColors.rojo}` }}
                                >
                                    <h3
                                        className="fw-bold mb-3 d-flex align-items-center gap-2"
                                        style={{ color: artiguistaColors.rojo, fontSize: 'var(--text-body)' }}
                                    >
                                        <Eye size={20} /> Visión
                                    </h3>
                                    <p
                                        className="prose-limit mb-0"
                                        style={{
                                            fontSize: 'var(--text-body)',
                                            lineHeight: 1.65,
                                            color: artiguistaColors.gris[700],
                                        }}
                                    >
                                        Ser la institución líder y referente en San José, reconocida por su compromiso con el desarrollo personal y profesional de sus socios, impulsando una gestión moderna que fortalezca los lazos institucionales.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </Col>
                        <Col md={4} className="d-flex">
                            <AnimatedSection delay={0.15} className="w-100 h-100">
                                <div
                                    className="editorial-card-static p-4 h-100"
                                    style={{ borderTop: `3px solid ${artiguistaColors.dorado}` }}
                                >
                                    <h3
                                        className="fw-bold mb-3 d-flex align-items-center gap-2"
                                        style={{ color: artiguistaColors.doradoTexto, fontSize: 'var(--text-body)' }}
                                    >
                                        <Star size={20} /> Valores
                                    </h3>
                                    <p
                                        className="prose-limit mb-0"
                                        style={{
                                            fontSize: 'var(--text-body)',
                                            lineHeight: 1.65,
                                            color: artiguistaColors.gris[700],
                                        }}
                                    >
                                        Sustentar nuestra labor en la neutralidad absoluta, el respeto mutuo y la transparencia. Estos pilares garantizan un ambiente de tolerancia y solidaridad constante en beneficio del crecimiento de nuestra comunidad.
                                    </p>
                                </div>
                            </AnimatedSection>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Comisión Directiva */}
            <section className="section-padding">
                <Container>
                    <AnimatedSection>
                        <div className="mb-4 mb-md-5">
                            <h2
                                className="fw-bold mb-0 tabular-nums"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-heading)',
                                    letterSpacing: '-0.025em',
                                }}
                            >
                                Comisión Directiva Periodo 2026
                            </h2>
                        </div>
                    </AnimatedSection>

                    <div style={{ maxWidth: '880px' }}>
                        {/* Mesa Ejecutiva */}
                        <AnimatedSection direction="up" delay={0.05}>
                            <div className="editorial-card-static mb-4 overflow-hidden">
                                <div
                                    className="px-4 py-3"
                                    style={{
                                        backgroundColor: artiguistaColors.superficieSutil,
                                        borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                                    }}
                                >
                                    <h3
                                        className="mb-0 fw-bold"
                                        style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                    >
                                        Mesa Ejecutiva
                                    </h3>
                                </div>
                                <div>
                                    {[
                                        { cargo: 'Presidente', nombre: 'Crio. Mayor (R) Darcy González' },
                                        { cargo: 'Vicepresidente', nombre: 'Crio. (R) Juan Silva' },
                                        { cargo: 'Secretario', nombre: 'Crio. Mayor (R) Jorge Carrato' },
                                        { cargo: 'Prosecretario', nombre: 'Sgto. Martín Cedrés' },
                                        { cargo: 'Tesorero', nombre: 'Crio. P.A. Gabriel López' },
                                        { cargo: 'Protesorero', nombre: 'S.O.M. (R) Sergio López' },
                                    ].map((item, index) => (
                                        <div
                                            key={item.cargo}
                                            className="d-flex flex-column flex-sm-row align-items-sm-center px-4 py-3"
                                            style={{
                                                borderBottom: index !== 5 ? `1px solid ${artiguistaColors.gris[200]}` : 'none',
                                            }}
                                        >
                                            <div
                                                className="fw-semibold"
                                                style={{
                                                    color: artiguistaColors.gris[600],
                                                    fontSize: 'var(--text-sm)',
                                                    width: '35%',
                                                    minWidth: '150px',
                                                }}
                                            >
                                                {item.cargo}
                                            </div>
                                            <div
                                                className="fw-bold"
                                                style={{
                                                    color: artiguistaColors.negro,
                                                    fontSize: 'var(--text-body)',
                                                }}
                                            >
                                                {item.nombre}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Vocales */}
                        <AnimatedSection direction="up" delay={0.1}>
                            <div className="editorial-card-static mb-4 overflow-hidden">
                                <div
                                    className="px-4 py-3"
                                    style={{
                                        backgroundColor: artiguistaColors.superficieSutil,
                                        borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                                    }}
                                >
                                    <h3
                                        className="mb-0 fw-bold"
                                        style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                    >
                                        Vocales
                                    </h3>
                                </div>
                                <div className="p-3 p-md-4">
                                    <div className="row g-3">
                                        {[
                                            'Crio. Mayor (R) Jorge Rielo',
                                            'Sub Crio. (R) Luis Reyes',
                                            'Of. Ppal. (R) Alejandro López',
                                            'S.O.M. Ricardo Cardozo',
                                            'S.O.M. (R) Atilio Berrueta',
                                            'S.O.M. (R) Juan Jara',
                                            'Cabo (R) Gilberto Sellanes',
                                            'Cabo (R) Robinson Marta',
                                            'Cabo (R) Miguel Rodríguez',
                                            'Cabo (R) Rosmary Dutruel',
                                            'Agte. 1ra. (R) Rubén Petre',
                                        ].map((vocal) => (
                                            <div key={vocal} className="col-12 col-sm-6">
                                                <div className="d-flex align-items-center gap-2">
                                                    <div
                                                        style={{
                                                            width: '6px',
                                                            height: '6px',
                                                            borderRadius: '50%',
                                                            backgroundColor: artiguistaColors.dorado,
                                                            flexShrink: 0,
                                                        }}
                                                    />
                                                    <span
                                                        className="fw-semibold lh-sm"
                                                        style={{
                                                            color: artiguistaColors.negro,
                                                            fontSize: 'var(--text-sm)',
                                                        }}
                                                    >
                                                        {vocal}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Comisión Fiscal */}
                        <AnimatedSection direction="up" delay={0.15}>
                            <div className="editorial-card-static overflow-hidden">
                                <div
                                    className="px-4 py-3"
                                    style={{
                                        backgroundColor: artiguistaColors.superficieSutil,
                                        borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                                    }}
                                >
                                    <h3
                                        className="mb-0 fw-bold"
                                        style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                    >
                                        Comisión Fiscal
                                    </h3>
                                </div>
                                <div>
                                    {[
                                        'Comisario P.A. (R) Raúl Castro',
                                        'S.O.M. (R) Walter Dotta',
                                        'Cabo Mariano Brum',
                                    ].map((fiscal, index) => (
                                        <div
                                            key={fiscal}
                                            className="px-4 py-3"
                                            style={{
                                                borderBottom: index !== 2 ? `1px solid ${artiguistaColors.gris[200]}` : 'none',
                                            }}
                                        >
                                            <p
                                                className="mb-0 fw-bold"
                                                style={{ color: artiguistaColors.negro, fontSize: 'var(--text-body)' }}
                                            >
                                                {fiscal}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </Container>
            </section>

            {/* Sección: Objetivos Actuales */}
            <section
                className="section-padding"
                style={{
                    backgroundColor: '#FFFFFF',
                    borderTop: `1px solid ${artiguistaColors.gris[200]}`,
                }}
            >
                <Container>
                    <AnimatedSection>
                        <div className="mb-4 mb-md-5">
                            <h2
                                className="fw-bold mb-2 tabular-nums"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-heading)',
                                    letterSpacing: '-0.025em',
                                }}
                            >
                                Objetivos 2026
                            </h2>
                            <p
                                className="mb-0 prose-limit"
                                style={{ color: artiguistaColors.gris[700], fontSize: 'var(--text-body)' }}
                            >
                                Renovación y crecimiento institucional
                            </p>
                        </div>
                    </AnimatedSection>

                    <Row className="g-4">
                        {[
                            {
                                color: artiguistaColors.azul,
                                icon: <Globe size={24} />,
                                title: 'Presencia Digital Oficial',
                                desc: 'Habiendo concretado el sitio web como meta de gestión, nos enfocamos en afianzar esta plataforma como el canal oficial y permanente para el acceso a beneficios, trámites y comunicación en tiempo real.',
                            },
                            {
                                color: artiguistaColors.azul,
                                icon: <TrendingUp size={24} />,
                                title: 'Captación de Socios',
                                desc: 'Potenciar el crecimiento de nuestra comunidad mediante una estrategia de comunicación clara y beneficios mejorados.',
                            },
                            {
                                color: artiguistaColors.rojo,
                                icon: <Home size={24} />,
                                title: 'Mejoras en Infraestructura',
                                desc: 'Acondicionamiento continuo de nuestros dos Salones de Eventos y las Cabañas Ordeig para el festejo y disfrute de la familia policial.',
                            },
                            {
                                color: artiguistaColors.doradoTexto,
                                icon: <Handshake size={24} />,
                                title: 'Fortalecimiento de Convenios',
                                desc: 'Ampliar la red de servicios y beneficios a través de nuevos acuerdos comerciales y sociales.',
                            },
                            {
                                color: artiguistaColors.verde,
                                icon: <PartyPopper size={24} />,
                                title: 'Recuperación de Actividad Social',
                                desc: 'Organización de eventos, celebraciones y actividades que fortalezcan el vínculo entre asociados.',
                            },
                        ].map((obj, i) => (
                            <Col md={6} key={obj.title}>
                                <AnimatedSection delay={i * 0.05}>
                                    <div
                                        className="pt-4 d-flex align-items-start gap-3"
                                        style={{ borderTop: `1px solid ${artiguistaColors.gris[200]}` }}
                                    >
                                        <div
                                            className="flex-shrink-0 mt-1"
                                            style={{ color: obj.color }}
                                        >
                                            {obj.icon}
                                        </div>
                                        <div>
                                            <h3
                                                className="fw-bold mb-2"
                                                style={{
                                                    color: artiguistaColors.negro,
                                                    fontSize: 'var(--text-body)',
                                                }}
                                            >
                                                {obj.title}
                                            </h3>
                                            <p
                                                className="mb-0 prose-limit"
                                                style={{
                                                    color: artiguistaColors.gris[700],
                                                    fontSize: 'var(--text-sm)',
                                                    lineHeight: 1.6,
                                                }}
                                            >
                                                {obj.desc}
                                            </p>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* CTA Final */}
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
                            ¿Querés ser parte de nuestra historia?
                        </h2>
                        <p
                            className="mb-4 mx-auto prose-limit"
                            style={{
                                fontSize: 'var(--text-body)',
                                lineHeight: 1.6,
                                color: 'rgba(255, 255, 255, 0.85)',
                            }}
                        >
                            Sumate a nuestra comunidad y disfrutá de todos los beneficios del Círculo Policial.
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
