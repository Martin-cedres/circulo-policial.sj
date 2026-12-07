'use client';

import { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Card, CardBody } from 'reactstrap';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { artiguistaColors } from '@/styles/colors';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ConvenioCard, { ConvenioItem } from '@/components/convenios/ConvenioCard';
import ConvenioModal from '@/components/convenios/ConvenioModal';

interface ConveniosSectionProps {
    initialConvenios?: ConvenioItem[];
}

export default function ConveniosSection({ initialConvenios }: ConveniosSectionProps = {}) {
    const [convenios, setConvenios] = useState<ConvenioItem[]>(initialConvenios || []);
    const [loading, setLoading] = useState(!initialConvenios);
    const [convenioSeleccionado, setConvenioSeleccionado] = useState<ConvenioItem | null>(null);
    const [modalAbierto, setModalAbierto] = useState(false);
    const sliderRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    // Estados del carrusel animado
    const [activeIndex, setActiveIndex] = useState(0);
    const [cardWidth, setCardWidth] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(3);
    const [isAutoScrolling, setIsAutoScrolling] = useState(true);

    useEffect(() => {
        if (initialConvenios === undefined) {
            fetch('/api/convenios?destacado=true')
                .then((res) => res.json())
                .then((data) => {
                    if (data.success) {
                        setConvenios(data.convenios || []);
                    }
                })
                .catch((err) => console.error('Error fetching destacados:', err))
                .finally(() => setLoading(false));
        }
    }, [initialConvenios]);

    const displayedConvenios: ConvenioItem[] =
        convenios.length > 0
            ? convenios
            : [
                  {
                      id: 1,
                      nombre: 'Óptica San José',
                      categoria: 'Salud',
                      beneficio: '20% de Descuento',
                      descripcion: 'Beneficio exclusivo en cristales y armazones para socios y su núcleo familiar directo.',
                      logo_url: null,
                  },
                  {
                      id: 2,
                      nombre: 'Tienda Deportiva El Campeón',
                      categoria: 'Comercio',
                      beneficio: '15% OFF los miércoles',
                      descripcion: 'Descuento especial en calzado y vestimenta deportiva abonando en efectivo o tarjeta de débito.',
                      logo_url: null,
                  },
                  {
                      id: 3,
                      nombre: 'Instituto de Idiomas Oxford',
                      categoria: 'Educación',
                      beneficio: 'Matrícula gratis + 10% mensual',
                      descripcion: 'Cursos de inglés presenciales y virtuales para todas las edades.',
                      logo_url: null,
                  },
                  {
                      id: 4,
                      nombre: 'Odontología Integral Mayo',
                      categoria: 'Salud',
                      beneficio: 'Limpieza dental sin costo',
                      descripcion: 'Descuentos del 30% en tratamientos de ortodoncia e implantes dentales.',
                      logo_url: null,
                  },
                  {
                      id: 5,
                      nombre: 'Gimnasio Atenas',
                      categoria: 'Servicios',
                      beneficio: '25% de Descuento en pase libre',
                      descripcion: 'Acceso a sala de musculación y clases dirigidas de lunes a sábado.',
                      logo_url: null,
                  },
              ];

    const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });

    useEffect(() => {
        if (sliderRef.current) {
            const sliderWidth = sliderRef.current.scrollWidth;
            const containerWidth = sliderRef.current.offsetWidth;
            setDragConstraints({
                left: -Math.max(0, sliderWidth - containerWidth - 10),
                right: 10,
            });
        }
    }, [displayedConvenios, loading, cardWidth, itemsPerPage]);

    useEffect(() => {
        const updateLayout = () => {
            if (typeof window === 'undefined') return;

            let visibleItems = 4;
            if (window.innerWidth < 768) {
                visibleItems = 1;
            } else if (window.innerWidth < 992) {
                visibleItems = 2;
            } else if (window.innerWidth < 1200) {
                visibleItems = 3;
            }
            setItemsPerPage(visibleItems);

            if (sliderRef.current) {
                const firstChild = sliderRef.current.children[0] as HTMLElement;
                if (firstChild) {
                    setCardWidth(firstChild.offsetWidth + 24);
                }
            }
        };

        const timer = setTimeout(updateLayout, 100);
        window.addEventListener('resize', updateLayout);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', updateLayout);
        };
    }, [displayedConvenios, loading]);

    const maxIndex = Math.max(0, displayedConvenios.length - itemsPerPage);

    useEffect(() => {
        if (!isAutoScrolling || maxIndex === 0 || shouldReduceMotion) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
        }, 4000);

        return () => clearInterval(interval);
    }, [maxIndex, isAutoScrolling, shouldReduceMotion]);

    const handlePrev = () => {
        setIsAutoScrolling(false);
        setActiveIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
        setTimeout(() => setIsAutoScrolling(true), 10000);
    };

    const handleNext = () => {
        setIsAutoScrolling(false);
        setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
        setTimeout(() => setIsAutoScrolling(true), 10000);
    };

    const handleOpenConvenio = (convenio: ConvenioItem) => {
        setConvenioSeleccionado(convenio);
        setModalAbierto(true);
    };

    return (
        <section
            className="section-padding position-relative overflow-hidden"
            style={{
                backgroundColor: '#FFFFFF',
                borderTop: `1px solid ${artiguistaColors.gris[200]}`,
            }}
        >
            <Container>
                {/* Cabecera Sección */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end gap-3 mb-4"
                >
                    <h2
                        className="fw-bold m-0"
                        style={{
                            color: artiguistaColors.azul,
                            fontSize: 'var(--text-heading)',
                            letterSpacing: '-0.025em',
                        }}
                    >
                        Nuestros Convenios
                    </h2>
                    <Link
                        href="/convenios"
                        className="text-decoration-none fw-bold d-inline-flex align-items-center gap-2 hover-text-blue"
                        style={{
                            color: artiguistaColors.azul,
                            fontSize: 'var(--text-sm)',
                            transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                    >
                        Ver todos los convenios <ArrowRight size={16} />
                    </Link>
                </motion.div>

                {/* Slider Animado */}
                <div className="position-relative px-md-4 mb-2">
                    {!loading && maxIndex > 0 && (
                        <>
                            <button
                                type="button"
                                onClick={handlePrev}
                                className="d-none d-md-flex position-absolute start-0 top-50 translate-middle-y z-3 shadow-sm rounded-circle align-items-center justify-content-center"
                                style={{
                                    width: '44px',
                                    height: '44px',
                                    backgroundColor: '#FFFFFF',
                                    color: artiguistaColors.azul,
                                    left: '-10px',
                                    transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                    border: `1px solid ${artiguistaColors.gris[200]}`,
                                }}
                                aria-label="Anterior"
                            >
                                <ChevronLeft size={22} />
                            </button>

                            <button
                                type="button"
                                onClick={handleNext}
                                className="d-none d-md-flex position-absolute end-0 top-50 translate-middle-y z-3 shadow-sm rounded-circle align-items-center justify-content-center"
                                style={{
                                    width: '44px',
                                    height: '44px',
                                    backgroundColor: '#FFFFFF',
                                    color: artiguistaColors.azul,
                                    right: '-10px',
                                    transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                    border: `1px solid ${artiguistaColors.gris[200]}`,
                                }}
                                aria-label="Siguiente"
                            >
                                <ChevronRight size={22} />
                            </button>
                        </>
                    )}

                    <div className="overflow-hidden py-3 px-1" style={{ width: '100%' }}>
                        {loading ? (
                            <Row className="g-4 px-1">
                                {[1, 2, 3].map((n) => (
                                    <Col key={n} xs={12} md={6} lg={4}>
                                        <Card
                                            className="border-0 overflow-hidden"
                                            style={{
                                                borderRadius: '0.75rem',
                                                border: `1px solid ${artiguistaColors.gris[200]}`,
                                                backgroundColor: '#FFFFFF',
                                            }}
                                        >
                                            <div
                                                className="w-100 placeholder-glow"
                                                style={{
                                                    aspectRatio: '16/10',
                                                    backgroundColor: artiguistaColors.superficieSutil,
                                                }}
                                            >
                                                <div className="placeholder w-100 h-100" />
                                            </div>
                                            <CardBody className="p-4 d-flex flex-column gap-3">
                                                <div className="placeholder-glow">
                                                    <span className="placeholder col-4 rounded mb-2" style={{ height: '0.85rem', display: 'block' }} />
                                                    <span className="placeholder col-8 rounded" style={{ height: '1.25rem', display: 'block' }} />
                                                </div>
                                                <div className="placeholder-glow">
                                                    <span className="placeholder col-6 rounded" style={{ height: '1rem', display: 'block' }} />
                                                </div>
                                                <div className="placeholder-glow">
                                                    <span className="placeholder col-12 rounded mb-1" style={{ height: '0.85rem', display: 'block' }} />
                                                    <span className="placeholder col-9 rounded" style={{ height: '0.85rem', display: 'block' }} />
                                                </div>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        ) : (
                            <motion.div
                                ref={sliderRef}
                                className="d-flex gap-4"
                                drag="x"
                                dragConstraints={dragConstraints}
                                dragElastic={0.15}
                                onDragStart={() => setIsAutoScrolling(false)}
                                onDragEnd={(_, info) => {
                                    setIsAutoScrolling(false);
                                    setTimeout(() => setIsAutoScrolling(true), 15000);

                                    const swipe = info.offset.x;
                                    const swipeThreshold = 50;

                                    if (swipe < -swipeThreshold) {
                                        setActiveIndex((prev) => Math.min(maxIndex, prev + 1));
                                    } else if (swipe > swipeThreshold) {
                                        setActiveIndex((prev) => Math.max(0, prev - 1));
                                    }
                                }}
                                animate={{ x: -activeIndex * cardWidth }}
                                transition={
                                    shouldReduceMotion
                                        ? { duration: 0 }
                                        : {
                                              type: 'spring',
                                              stiffness: 70,
                                              damping: 16,
                                              mass: 0.6,
                                          }
                                }
                                style={{
                                    width: '100%',
                                    cursor: 'grab',
                                }}
                                whileTap={{ cursor: 'grabbing' }}
                            >
                                {displayedConvenios.map((convenio) => (
                                    <div
                                        key={convenio.id}
                                        className="slider-card-width d-flex"
                                        style={{ height: 'auto' }}
                                    >
                                        <ConvenioCard
                                            convenio={convenio}
                                            onSelect={handleOpenConvenio}
                                        />
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </div>
                </div>
            </Container>

            <ConvenioModal
                convenio={convenioSeleccionado}
                isOpen={modalAbierto}
                onClose={() => setModalAbierto(false)}
            />
        </section>
    );
}
