export const revalidate = 86400; // 24 hours

import { Metadata } from 'next';
import { artiguistaColors } from '@/styles/colors';
import { getPosts } from '@/lib/blog';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';
import NewsImage from './NewsImage';
import PageMasthead from '@/components/layout/PageMasthead';

export async function generateMetadata(): Promise<Metadata> {
    const posts = await getPosts(100);
    const sortedPosts = [...posts].sort((a, b) => {
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
    let featuredPost = sortedPosts.find((post) => post.isFeatured);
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
        description:
            'Mantente informado sobre las últimas noticias del Círculo Policial San José y novedades policiales de Uruguay. Comunicados, beneficios y eventos de la Jefatura de Policía de San José.',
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
        },
    };
}

export default async function NoticiasPage() {
    const posts = await getPosts(100);

    const sortedPosts = [...posts].sort((a, b) => {
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });

    let featuredPost = sortedPosts.find((post) => post.isFeatured);
    if (!featuredPost && sortedPosts.length > 0) {
        featuredPost = sortedPosts[0];
    }

    const otherPosts = sortedPosts.filter((post) => post.id !== featuredPost?.id);

    const getCategoryColor = (category?: string) => {
        switch (category) {
            case 'Eventos':
                return artiguistaColors.rojo;
            case 'Beneficios':
                return artiguistaColors.doradoTexto;
            case 'Comunicado':
                return artiguistaColors.negro;
            default:
                return artiguistaColors.azul;
        }
    };

    const getExcerpt = (post: (typeof sortedPosts)[number], maxLength: number) => {
        if (post.subtitle) return post.subtitle;
        const plain = post.content.replace(/<[^>]*>/g, '');
        return plain.length > maxLength ? `${plain.substring(0, maxLength)}...` : plain;
    };

    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh', paddingBottom: '5rem' }}>
            <PageMasthead
                title="Novedades y Noticias"
                description="Actividades, comunicados oficiales y eventos del Círculo Policial de San José."
            />

            <div className="container py-4 py-md-5">
                {posts.length === 0 ? (
                    <div className="editorial-card-static text-center py-5 px-4">
                        <div className="mb-3 text-muted opacity-50 d-inline-block">
                            <Calendar size={56} strokeWidth={1.25} />
                        </div>
                        <h2 className="fw-bold mb-2" style={{ fontSize: 'var(--text-body)', color: artiguistaColors.negro }}>
                            No hay noticias publicadas aún
                        </h2>
                        <p className="text-muted mb-0" style={{ fontSize: 'var(--text-sm)' }}>
                            Pronto compartiremos las últimas novedades de la institución.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Noticia destacada en bloque editorial asimétrico */}
                        {featuredPost && (
                            <article
                                className="pb-5 mb-5"
                                style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
                            >
                                <div className="row g-4 g-lg-5 align-items-center">
                                    <div className="col-lg-7">
                                        <Link
                                            href={`/noticias/${featuredPost.slug || featuredPost.id}`}
                                            className="d-block overflow-hidden"
                                            style={{
                                                aspectRatio: '16/9',
                                                position: 'relative',
                                                borderRadius: '0.75rem',
                                                border: `1px solid ${artiguistaColors.gris[200]}`,
                                                backgroundColor: artiguistaColors.superficieSutil,
                                            }}
                                        >
                                            <NewsImage
                                                src={featuredPost.imageUrl || '/images/placeholder-news.jpg'}
                                                alt={featuredPost.title}
                                                contain={true}
                                            />
                                        </Link>
                                    </div>

                                    <div className="col-lg-5">
                                        <div className="d-flex align-items-center flex-wrap gap-2 mb-2">
                                            <span
                                                className="fw-bold"
                                                style={{
                                                    color: getCategoryColor(featuredPost.category),
                                                    fontSize: 'var(--text-sm)',
                                                }}
                                            >
                                                {featuredPost.category || 'Institucional'}
                                            </span>
                                            {featuredPost.isNew && (
                                                <>
                                                    <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>·</span>
                                                    <span
                                                        className="fw-bold"
                                                        style={{ color: artiguistaColors.rojo, fontSize: 'var(--text-sm)' }}
                                                    >
                                                        Nuevo
                                                    </span>
                                                </>
                                            )}
                                            <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>·</span>
                                            <span
                                                className="d-inline-flex align-items-center gap-1 text-muted tabular-nums"
                                                style={{ fontSize: 'var(--text-sm)' }}
                                            >
                                                <Calendar size={14} />
                                                {featuredPost.createdAt
                                                    ? new Date(featuredPost.createdAt).toLocaleDateString('es-UY', {
                                                          day: 'numeric',
                                                          month: 'long',
                                                          year: 'numeric',
                                                      })
                                                    : 'Reciente'}
                                            </span>
                                        </div>

                                        <h2
                                            className="fw-bold mb-3"
                                            style={{
                                                fontSize: 'var(--text-heading)',
                                                color: artiguistaColors.negro,
                                                letterSpacing: '-0.025em',
                                                lineHeight: 1.2,
                                            }}
                                        >
                                            <Link
                                                href={`/noticias/${featuredPost.slug || featuredPost.id}`}
                                                className="text-decoration-none text-dark hover-text-blue"
                                            >
                                                {featuredPost.title}
                                            </Link>
                                        </h2>

                                        <p
                                            className="mb-4 line-clamp-4 prose-limit"
                                            style={{
                                                color: artiguistaColors.gris[700],
                                                fontSize: 'var(--text-body)',
                                                lineHeight: 1.6,
                                            }}
                                        >
                                            {getExcerpt(featuredPost, 260)}
                                        </p>

                                        <Link
                                            href={`/noticias/${featuredPost.slug || featuredPost.id}`}
                                            className="text-decoration-none fw-bold d-inline-flex align-items-center gap-2 hover-text-blue"
                                            style={{
                                                color: artiguistaColors.azul,
                                                fontSize: 'var(--text-sm)',
                                                transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                            }}
                                        >
                                            <span>Leer noticia</span>
                                            <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        )}

                        {/* Grilla de otras noticias */}
                        <div className="row g-4">
                            {otherPosts.map((post) => (
                                <div className="col-md-6 col-lg-4 d-flex" key={post.id}>
                                    <article className="editorial-card h-100 w-100 d-flex flex-column overflow-hidden position-relative">
                                        <div
                                            style={{
                                                aspectRatio: '16/9',
                                                position: 'relative',
                                                overflow: 'hidden',
                                                backgroundColor: artiguistaColors.superficieSutil,
                                                borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                                            }}
                                        >
                                            <NewsImage
                                                src={post.imageUrl || '/images/placeholder-news.jpg'}
                                                alt={post.title}
                                                contain={true}
                                            />
                                        </div>

                                        <div className="p-4 d-flex flex-column flex-grow-1">
                                            <div className="d-flex align-items-center flex-wrap gap-2 mb-2">
                                                <span
                                                    className="fw-bold"
                                                    style={{
                                                        color: getCategoryColor(post.category),
                                                        fontSize: 'var(--text-sm)',
                                                    }}
                                                >
                                                    {post.category || 'Institucional'}
                                                </span>
                                                {post.isNew && (
                                                    <>
                                                        <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>·</span>
                                                        <span
                                                            className="fw-bold"
                                                            style={{ color: artiguistaColors.rojo, fontSize: 'var(--text-sm)' }}
                                                        >
                                                            Nuevo
                                                        </span>
                                                    </>
                                                )}
                                            </div>

                                            <h3
                                                className="fw-bold mb-2"
                                                style={{
                                                    fontSize: 'var(--text-body)',
                                                    color: artiguistaColors.negro,
                                                    lineHeight: 1.35,
                                                }}
                                            >
                                                <Link
                                                    href={`/noticias/${post.slug || post.id}`}
                                                    className="text-decoration-none text-dark stretched-link hover-text-blue"
                                                >
                                                    {post.title}
                                                </Link>
                                            </h3>

                                            <p
                                                className="mb-4 line-clamp-3"
                                                style={{
                                                    color: artiguistaColors.gris[700],
                                                    fontSize: 'var(--text-sm)',
                                                    lineHeight: 1.55,
                                                }}
                                            >
                                                {getExcerpt(post, 120)}
                                            </p>

                                            <div
                                                className="mt-auto d-flex align-items-center justify-content-between pt-3"
                                                style={{ borderTop: `1px solid ${artiguistaColors.gris[200]}` }}
                                            >
                                                <div
                                                    className="d-flex align-items-center gap-2 text-muted tabular-nums"
                                                    style={{ fontSize: 'var(--text-sm)' }}
                                                >
                                                    <Calendar size={14} />
                                                    <span>
                                                        {post.createdAt
                                                            ? new Date(post.createdAt).toLocaleDateString('es-UY', {
                                                                  day: 'numeric',
                                                                  month: 'short',
                                                              })
                                                            : 'Reciente'}
                                                    </span>
                                                </div>
                                                <div
                                                    className="d-flex align-items-center gap-2 text-muted"
                                                    style={{ fontSize: 'var(--text-sm)' }}
                                                >
                                                    <User size={14} />
                                                    <span>{post.author || 'Admin'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            <style
                dangerouslySetInnerHTML={{
                    __html: `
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
            `,
                }}
            />
        </main>
    );
}
