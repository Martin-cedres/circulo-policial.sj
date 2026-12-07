'use client';

import Image from 'next/image';
import { Modal, ModalBody } from 'reactstrap';
import { Globe, Instagram, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';
import { ConvenioItem, formatCategoryLabel, getCategoryIcon } from './ConvenioCard';

interface ConvenioModalProps {
    convenio: ConvenioItem | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ConvenioModal({ convenio, isOpen, onClose }: ConvenioModalProps) {
    if (!convenio) return null;

    const categoryLabel = formatCategoryLabel(convenio.categoria || 'Comercio');
    const hasWhatsapp = Boolean(convenio.whatsapp);
    const hasWebsite = Boolean(convenio.sitio_web);
    const hasInstagram = Boolean(convenio.instagram);
    const hasPhone = Boolean(convenio.telefono);
    const hasContacts = hasWhatsapp || hasWebsite || hasInstagram || hasPhone;

    const websiteHref = convenio.sitio_web
        ? convenio.sitio_web.startsWith('http')
            ? convenio.sitio_web
            : `https://${convenio.sitio_web}`
        : '';

    const instagramHref = convenio.instagram
        ? convenio.instagram.startsWith('http')
            ? convenio.instagram
            : `https://instagram.com/${convenio.instagram.replace('@', '')}`
        : '';

    return (
        <Modal
            isOpen={isOpen}
            toggle={onClose}
            centered
            size="md"
            className="border-0 shadow-lg"
            contentClassName="rounded-3 overflow-hidden border-0"
        >
            {/* Cabecera limpia */}
            <div
                className="p-4 text-white d-flex align-items-center justify-content-between gap-3"
                style={{
                    backgroundColor: artiguistaColors.azulOscuro,
                }}
            >
                <div className="d-flex align-items-center gap-3 min-w-0">
                    <div
                        className="d-flex align-items-center justify-content-center bg-white position-relative flex-shrink-0"
                        style={{
                            width: '52px',
                            height: '52px',
                            borderRadius: '0.5rem',
                            overflow: 'hidden',
                        }}
                    >
                        {convenio.logo_url ? (
                            <Image
                                src={convenio.logo_url}
                                alt={convenio.nombre}
                                fill
                                unoptimized
                                style={{ objectFit: 'contain', padding: '6px' }}
                            />
                        ) : (
                            getCategoryIcon(convenio.categoria || 'Comercio', 26, 'text-primary')
                        )}
                    </div>
                    <div className="min-w-0">
                        <span
                            className="d-block fw-semibold"
                            style={{
                                fontSize: 'var(--text-sm)',
                                color: 'rgba(255, 255, 255, 0.8)',
                            }}
                        >
                            {categoryLabel}
                        </span>
                        <h4
                            className="m-0 fw-bold text-white lh-sm"
                            style={{ fontSize: 'var(--text-body)' }}
                        >
                            {convenio.nombre}
                        </h4>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="btn border-0 text-white p-2 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                        width: '36px',
                        height: '36px',
                        backgroundColor: 'rgba(255, 255, 255, 0.14)',
                        transition: 'background-color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    aria-label="Cerrar"
                >
                    <X size={18} />
                </button>
            </div>

            <ModalBody className="p-4 bg-white">
                {/* Beneficio destacado */}
                <div className="mb-4">
                    <span
                        className="d-block mb-1 fw-semibold"
                        style={{ color: artiguistaColors.gris[600], fontSize: 'var(--text-sm)' }}
                    >
                        Beneficio para socios
                    </span>
                    <div
                        className="fw-bold px-3 py-2 rounded-2 tabular-nums"
                        style={{
                            color: artiguistaColors.rojo,
                            backgroundColor: artiguistaColors.superficieSutil,
                            borderLeft: `3px solid ${artiguistaColors.rojo}`,
                            fontSize: 'var(--text-body)',
                        }}
                    >
                        {convenio.beneficio}
                    </div>
                </div>

                {/* Descripción completa */}
                {convenio.descripcion && (
                    <div className="mb-4">
                        <span
                            className="d-block mb-1 fw-semibold"
                            style={{ color: artiguistaColors.gris[600], fontSize: 'var(--text-sm)' }}
                        >
                            Detalles del convenio
                        </span>
                        <p
                            className="m-0 prose-limit"
                            style={{
                                color: artiguistaColors.negro,
                                fontSize: 'var(--text-body)',
                                lineHeight: 1.6,
                                whiteSpace: 'pre-wrap',
                            }}
                        >
                            {convenio.descripcion}
                        </p>
                    </div>
                )}

                {/* Dirección */}
                {convenio.direccion && (
                    <div
                        className="mb-4 p-3 rounded-2 d-flex align-items-start gap-2"
                        style={{
                            backgroundColor: artiguistaColors.superficieSutil,
                            border: `1px solid ${artiguistaColors.gris[200]}`,
                        }}
                    >
                        <MapPin size={18} className="flex-shrink-0 mt-1" style={{ color: artiguistaColors.rojo }} />
                        <div>
                            <span
                                className="d-block fw-semibold"
                                style={{ color: artiguistaColors.gris[600], fontSize: 'var(--text-sm)' }}
                            >
                                Dirección
                            </span>
                            <span
                                className="fw-medium"
                                style={{ color: artiguistaColors.negro, fontSize: 'var(--text-sm)' }}
                            >
                                {convenio.direccion}
                            </span>
                        </div>
                    </div>
                )}

                {/* Opciones de contacto */}
                {hasContacts && (
                    <div
                        className="d-flex flex-column gap-2 pt-3"
                        style={{ borderTop: `1px solid ${artiguistaColors.gris[200]}` }}
                    >
                        <span
                            className="d-block mb-1 fw-semibold"
                            style={{ color: artiguistaColors.gris[600], fontSize: 'var(--text-sm)' }}
                        >
                            Contacto
                        </span>

                        {convenio.whatsapp && (
                            <a
                                href={`https://wa.me/${convenio.whatsapp.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="editorial-pill-btn text-white py-2 px-3 w-100"
                                style={{
                                    backgroundColor: artiguistaColors.azul,
                                    fontSize: 'var(--text-sm)',
                                }}
                            >
                                <MessageCircle size={16} />
                                <span>Contactar por WhatsApp</span>
                            </a>
                        )}

                        {convenio.sitio_web && (
                            <a
                                href={websiteHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={
                                    hasWhatsapp
                                        ? 'd-flex align-items-center justify-content-center gap-2 py-2 px-3 rounded-pill fw-semibold text-decoration-none w-100'
                                        : 'editorial-pill-btn text-white py-2 px-3 w-100'
                                }
                                style={
                                    hasWhatsapp
                                        ? {
                                              backgroundColor: '#FFFFFF',
                                              border: `1px solid ${artiguistaColors.gris[200]}`,
                                              color: artiguistaColors.negro,
                                              fontSize: 'var(--text-sm)',
                                              transition: 'border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                          }
                                        : {
                                              backgroundColor: artiguistaColors.azul,
                                              fontSize: 'var(--text-sm)',
                                          }
                                }
                            >
                                <Globe size={16} />
                                <span>Visitar sitio web</span>
                            </a>
                        )}

                        {convenio.instagram && (
                            <a
                                href={instagramHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="d-flex align-items-center justify-content-center gap-2 py-2 px-3 rounded-pill fw-semibold text-decoration-none w-100"
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    border: `1px solid ${artiguistaColors.gris[200]}`,
                                    color: artiguistaColors.negro,
                                    fontSize: 'var(--text-sm)',
                                    transition: 'border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                }}
                            >
                                <Instagram size={16} />
                                <span>Seguir en Instagram</span>
                            </a>
                        )}

                        {convenio.telefono && (
                            <a
                                href={`tel:${convenio.telefono.replace(/[^0-9+]/g, '')}`}
                                className="d-flex align-items-center justify-content-center gap-2 py-2 px-3 rounded-pill fw-semibold text-decoration-none w-100 tabular-nums"
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    border: `1px solid ${artiguistaColors.gris[200]}`,
                                    color: artiguistaColors.negro,
                                    fontSize: 'var(--text-sm)',
                                    transition: 'border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                }}
                            >
                                <Phone size={16} />
                                <span>Llamar al {convenio.telefono}</span>
                            </a>
                        )}
                    </div>
                )}
            </ModalBody>
        </Modal>
    );
}
