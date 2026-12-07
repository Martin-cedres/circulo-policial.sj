export const revalidate = 86400; // 24 hours

import { Metadata } from 'next';
import { artiguistaColors } from '@/styles/colors';
import { getPosts } from '@/lib/blog';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';
import NewsImage from './NewsImage';

export async function generateMetadata(): Promise<Metadata> {
    const posts = await getPosts(100);
    const sortedPosts = [...posts].sort((a, b) => {
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
    let featuredPost = sortedPosts.find(post => post.isFeatured);
    if (!featuredPost && sortedPosts.length > 0) {
        featuredPost = sortedPosts[0];
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.circulopolicialsj.org.uy';
    const cleanSiteUrl = siteUrl.endsWith('/') ? siteUrl.slice(0, -1) : siteUrl;

    const ogImageUrl = featuredPost?.id
        ? `${cleanSiteUrl}/api/og/noticia?id=${featuredPost.id}`
        : `${cleanSiteUrl}/images/og-circulo-policial.jpg`;

    const ogImage = {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: featuredPost?.title || 'Noticias | Círculo Policial San José',
    };

    return {
        title: 'Noticias Policiales San José | Últimas novedades de Uruguay',
        description: 'Mantente informado sobre las últimas noticias del Círculo Policial San José y novedades policiales de Uruguay. Comunicados, beneficios y eventos de la Jefatura de Policía de San José.',
        openGraph: {
            title: 'Noticias | Círculo Policial San José',
            description: 'Todas las noticias y comunicados del Círculo Policial San José',
            url: `${cleanSiteUrl}/noticias`,
            siteName: 'Círculo Policial San José',
            images: [ogImage],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Noticias | Círculo Policial San José',
            description: 'Todas las noticias y comunicados del Círculo Policial San José',
            images: [ogImageUrl],
        }
    };
}

// Server Component (sin 'use client')
export default async function NoticiasPage() {
    // Fetch directo en el servidor
    const posts = await getPosts(100);

    // 1. Ordenar todos los posts por fecha descendente
    const sortedPosts = [...posts].sort((a, b) => {
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });

    // 2. Buscar la noticia marcada como destacada (la más reciente si hay varias)
    let featuredPost = sortedPosts.find(post => post.isFeatured);

    // 3. Si no hay ninguna marcada como destacada, tomar la más reciente
    if (!featuredPost && sortedPosts.length > 0) {
        featuredPost = sortedPosts[0];
    }

    // 4. Filtrar la noticia destacada de la lista secundaria
    const otherPosts = sortedPosts.filter(post => post.id !== featuredPost?.id);

    const getCategoryColor = (category?: string) => {
        switch (category) {
            case 'Eventos': return artiguistaColors.rojo;
            case 'Beneficios': return artiguistaColors.doradoTexto;
            case 'Comunicado': return artiguistaColors.negro;
            default: return artiguistaColors.azul;
        }
    };

    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh', paddingBottom: '5rem' }}>
            {/* Masthead editorial compacto */}
            <section
                style={{
                    backgroundColor: '#FFFFFF',
                    borderBottom: '1px solid #E5E7EB',
                    padding: '2.5rem 0 2rem',
                }}
            >
                <div className="container">
                    <h1
                        className="fw-bold mb-2"
                        style={{
                            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                            letterSpacing: '-0.025em',
                            color: artiguistaColors.azul,
                        }}
                    >
                        Novedades y Noticias
                    </h1>
                    <p
                        className="text-muted mb-0 prose-limit"
                        style={{ fontSize: 'var(--text-body)', lineHeight: '1.6' }}
                    >
                        Mantente informado sobre todas las actividades, comunicados y eventos del Círculo Policial de San José.
                    </p>
                </div>
            </section>

            <div className="container py-4 py-md-5">
                {posts.length === 0 ? (
                    <div className="bg-white rounded-4 shadow-sm text-center py-5">
                        <div className="mb-3 text-muted opacity-50 d-inline-block">
                            <Calendar size={64} strokeWidth={1} />
                        </div>
                        <h3 className="fw-bold text-muted" style={{ fontSize: 'var(--text-body)' }}>No hay noticias publicadas aún</h3>
                        <p className="text-muted mb-0" style={{ fontSize: 'var(--text-sm)' }}>Pronto compartiremos las últimas novedades de la institución.</p>
                    </div>
                ) : (
                    <>
                        {/* Noticia Destacada */}
                        {featuredPost && (
                            <div className="col-12 mb-5">
                                <div className="card border-0 shadow-lg" style={{ borderRadius: '1.25rem', overflow: 'hidden', isolation: 'isolate' }}>
                                    <div className="row g-0">
                                        <div className="col-lg-7">
                                            <div className="position-relative w-100 h-100" style={{
                                                aspectRatio: '16/9',
                                                minHeight: '300px',
                                                overflow: 'hidden',
                                                backgroundColor: '#f8f9fa'
                                            }}>
                                                <NewsImage
                                                    src={featuredPost.imageUrl || '/images/placeholder-news.jpg'}
                                                    alt={featuredPost.title}
                                                    contain={false}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-lg-5 d-flex align-items-center">
                                            <div className="card-body p-4 p-md-5">
                                                <div className="d-flex align-items-center flex-wrap gap-2 mb-3">
                                                    <span className="fw-semibold" style={{ color: getCategoryColor(featuredPost.category), fontSize: 'var(--text-sm)' }}>
                                                        {featuredPost.category || 'Institucional'}
                                                    </span>
                                                    {/* Control manual: isNew */}
                                                    {featuredPost.isNew && (
                                                        <>
                                                            <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>•</span>
                                                            <span className="text-danger fw-semibold" style={{ fontSize: 'var(--text-sm)' }}>
                                                                Nuevo
                                                            </span>
                                                        </>
                                                    )}
                                                </div>

                                                <h2 className="fw-bold mb-3" style={{ fontSize: 'var(--text-heading)', color: artiguistaColors.negro, letterSpacing: '-0.02em', lineHeight: '1.2' }}>
                                                    <Link href={`/noticias/${featuredPost.slug || featuredPost.id}`} className="text-decoration-none text-dark hover-text-blue">
                                                        {featuredPost.title}
                                                    </Link>
                                                </h2>

                                                <div className="d-flex align-items-center gap-2 text-muted tabular-nums mb-4" style={{ fontSize: 'var(--text-sm)' }}>
                                                    <Calendar size={14} />
                                                    <span>
                                                        {featuredPost.createdAt ? new Date(featuredPost.createdAt).toLocaleDateString('es-UY', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Reciente'}
                                                    </span>
                                                </div>

                                                <p className="text-muted mb-4 line-clamp-4 prose-limit" style={{ fontSize: 'var(--text-body)', lineHeight: '1.6' }}>
                                                    {featuredPost.subtitle || (featuredPost.content.replace(/<[^>]*>/g, '').length > 300 ? featuredPost.content.replace(/<[^>]*>/g, '').substring(0, 300) + '...' : featuredPost.content.replace(/<[^>]*>/g, ''))}
                                                </p>

                                                <Link href={`/noticias/${featuredPost.slug || featuredPost.id}`} className="btn btn-primary rounded-pill px-4 shadow-sm" style={{ backgroundColor: artiguistaColors.azul, borderColor: artiguistaColors.azul, fontSize: 'var(--text-sm)' }}>
                                                    Continuar leyendo
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Grilla de Otras Noticias */}
                        <div className="row g-4">
                            {otherPosts.map((post) => (
                                <div className="col-md-6 col-lg-4" key={post.id}>
                                    <div className="card h-100 border-0 shadow-sm hover-lift" style={{ borderRadius: '1.25rem', overflow: 'hidden', isolation: 'isolate' }}>
                                        <div style={{ aspectRatio: '16/9', position: 'relative', overflow: 'hidden', backgroundColor: '#f8f9fa' }}>
                                            <NewsImage
                                                src={post.imageUrl || '/images/placeholder-news.jpg'}
                                                alt={post.title}
                                                contain={true}
                                            />
                                        </div>
                                        <div className="card-body p-4 d-flex flex-column">

                                            <div className="d-flex align-items-center flex-wrap gap-2 mb-2">
                                                <span className="fw-semibold" style={{ color: getCategoryColor(post.category), fontSize: 'var(--text-sm)' }}>
                                                    {post.category || 'Institucional'}
                                                </span>
                                                {/* Control manual: isNew */}
                                                {post.isNew && (
                                                    <>
                                                        <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>•</span>
                                                        <span className="text-danger fw-semibold" style={{ fontSize: 'var(--text-sm)' }}>
                                                            Nuevo
                                                        </span>
                                                    </>
                                                )}
                                            </div>

                                            <h3 className="fw-bold mb-3" style={{ fontSize: 'var(--text-body)', color: artiguistaColors.negro, lineHeight: '1.4' }}>
                                                <Link href={`/noticias/${post.slug || post.id}`} className="text-decoration-none text-dark stretched-link hover-text-blue">
                                                    {post.title}
                                                </Link>
                                            </h3>

                                            <p className="text-muted mb-0 line-clamp-3 mb-4" style={{ fontSize: 'var(--text-sm)', lineHeight: '1.55' }}>
                                                {post.subtitle || post.content.substring(0, 80).replace(/<[^>]*>/g, '') + '...'}
                                            </p>

                                            <div className="mt-auto d-flex align-items-center justify-content-between border-top pt-3">
                                                <div className="d-flex align-items-center gap-2 text-muted tabular-nums" style={{ fontSize: 'var(--text-sm)' }}>
                                                    <Calendar size={14} />
                                                    <span>
                                                        {post.createdAt ? new Date(post.createdAt).toLocaleDateString('es-UY', { day: 'numeric', month: 'short' }) : 'Reciente'}
                                                    </span>
                                                </div>
                                                <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                                    <User size={14} />
                                                    <span>{post.author || 'Admin'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .hover-lift {
                    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .hover-lift:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 10px 25px rgba(0,0,0,0.05) !important;
                }
                .hover-text-blue:hover {
                    color: ${artiguistaColors.azul} !important;
                }
                .line-clamp-3 {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .line-clamp-4 {
                    display: -webkit-box;
                    -webkit-line-clamp: 4;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                @media (prefers-reduced-motion: reduce) {
                    .hover-lift {
                        transition: none;
                    }
                    .hover-lift:hover {
                        transform: none;
                    }
                }
            `}} />
        </main>
    );
}
