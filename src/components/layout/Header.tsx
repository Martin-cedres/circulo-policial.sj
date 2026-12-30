'use client';

import { Container, Nav, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink, Collapse } from 'reactstrap';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { artiguistaColors } from '@/styles/colors';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === '/';
    const toggle = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
            if (isOpen && window.scrollY > 24) {
                setIsOpen(false);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isOpen]);

    const useTransparentHeader = isHome && !scrolled && !isOpen;

    return (
        <Navbar
            light={!useTransparentHeader}
            dark={useTransparentHeader}
            expand="lg"
            style={{
                position: isHome ? 'fixed' : 'sticky',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1030,
                backgroundColor: useTransparentHeader ? 'transparent' : 'rgba(255, 255, 255, 0.96)',
                backdropFilter: useTransparentHeader ? 'none' : 'blur(10px)',
                borderBottom: useTransparentHeader ? '1px solid transparent' : '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: useTransparentHeader ? 'none' : '0 4px 16px rgba(0, 0, 0, 0.06)',
                paddingTop: '0.75rem',
                paddingBottom: '0.75rem',
                minHeight: '76px',
                transition: 'background-color 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
        >
            <Container className="d-flex justify-content-between align-items-center flex-wrap">
                {/* Logo Principal */}
                <NavbarBrand
                    href="/"
                    tag={Link}
                    onClick={closeMenu}
                    className="d-flex align-items-center p-0 m-0"
                    style={{
                        transition: 'opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                >
                    <Image
                        src="/images/logo-circulo-policial.webp"
                        alt="Logo Círculo Policial San José"
                        width={52}
                        height={52}
                        priority
                        className="me-2"
                        style={{ width: 'auto', height: '48px' }}
                    />
                    <div className="d-none d-sm-block text-start">
                        <div
                            style={{
                                fontSize: '1.15rem',
                                fontWeight: 800,
                                color: useTransparentHeader ? '#FFFFFF' : artiguistaColors.azul,
                                lineHeight: 1.15,
                                letterSpacing: '-0.02em',
                                transition: 'color 200ms cubic-bezier(0.22, 1, 0.36, 1)',
                            }}
                        >
                            Círculo Policial San José
                        </div>
                    </div>
                </NavbarBrand>

                {/* Botón de móvil */}
                <NavbarToggler onClick={toggle} className="ms-auto border-0 shadow-none" aria-label="Abrir menú de navegación" />

                <Collapse isOpen={isOpen} navbar>
                    <Nav className="mx-auto" navbar style={{ gap: '0.85rem' }}>
                        {[
                            { name: 'Inicio', href: '/' },
                            { name: 'Nosotros', href: '/nosotros' },
                            { name: 'Beneficios', href: '/beneficios' },
                            { name: 'Cabañas', href: '/cabanas' },
                            { name: 'Convenios', href: '/convenios' },
                            { name: 'Galería', href: '/galeria' },
                            { name: 'Noticias', href: '/noticias' },
                            { name: 'Contacto', href: '/contacto' },
                        ].map((item) => {
                            const isActive = item.href === '/'
                                ? pathname === '/'
                                : pathname === item.href || pathname.startsWith(`${item.href}/`);
                            const linkColor = useTransparentHeader
                                ? '#FFFFFF'
                                : isActive
                                  ? artiguistaColors.azul
                                  : artiguistaColors.negro;

                            return (
                                <NavItem key={item.href}>
                                    <NavLink
                                        href={item.href}
                                        tag={Link}
                                        onClick={closeMenu}
                                        active={isActive}
                                        style={{
                                            color: linkColor,
                                            fontWeight: isActive ? 700 : 500,
                                            fontSize: '0.9375rem',
                                            position: 'relative',
                                            padding: '8px 6px',
                                            whiteSpace: 'nowrap',
                                            opacity: useTransparentHeader && !isActive ? 0.9 : 1,
                                            transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                        }}
                                        className={useTransparentHeader ? 'nav-link-transparent' : 'nav-link-custom'}
                                    >
                                        {item.name}
                                        {isActive && (
                                            <div
                                                style={{
                                                    position: 'absolute',
                                                    bottom: '0',
                                                    left: '10%',
                                                    width: '80%',
                                                    height: '2px',
                                                    backgroundColor: artiguistaColors.dorado,
                                                    borderRadius: '2px',
                                                }}
                                            />
                                        )}
                                    </NavLink>
                                </NavItem>
                            );
                        })}
                    </Nav>

                    {/* Botón en menú móvil (solo visible en colapso móvil) */}
                    <div className="d-lg-none mt-3 mb-2 px-3">
                        <Link
                            href="/asociarse"
                            className="btn w-100 py-2 text-white"
                            onClick={closeMenu}
                            style={{
                                backgroundColor: artiguistaColors.rojo,
                                borderRadius: '50px',
                                fontWeight: 700,
                                fontSize: '0.9375rem',
                            }}
                        >
                            Hacete socio
                        </Link>
                    </div>
                </Collapse>

                {/* Botón Desktop */}
                <div className="d-none d-lg-block">
                    <Link
                        href="/asociarse"
                        className="btn shadow-sm px-4 py-2 header-cta-btn"
                        onClick={closeMenu}
                        style={{
                            backgroundColor: artiguistaColors.rojo,
                            color: '#FFFFFF',
                            borderRadius: '50px',
                            fontWeight: 700,
                            fontSize: '0.875rem',
                            border: 'none',
                            whiteSpace: 'nowrap',
                            transition: 'background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                    >
                        Hacete socio
                    </Link>
                </div>
            </Container>

            <style jsx>{`
                :global(.nav-link-custom):hover {
                    color: ${artiguistaColors.azul} !important;
                }
                :global(.nav-link-transparent):hover {
                    opacity: 1 !important;
                    color: ${artiguistaColors.dorado} !important;
                }
                :global(.header-cta-btn):hover {
                    background-color: ${artiguistaColors.rojoOscuro} !important;
                    transform: translateY(-1px);
                }
            `}</style>
        </Navbar>
    );
}
