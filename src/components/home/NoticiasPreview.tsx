import { getPosts } from '@/lib/blog';
import { artiguistaColors } from '@/styles/colors';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import NewsImage from '@/app/noticias/NewsImage';

export default async function NoticiasPreview() {
    // Obtener los últimos 3 posts ordenados de forma descendente por fecha
    const posts = await getPosts(3);

    // Si no hay posts guardados, no mostramos la sección
    if (!posts || posts.length === 0) {
        return null;
    }

    const getCategoryColor = (category?: string) => {
        switch (category) {
            case 'Eventos': return artiguistaColors.rojo;
            case 'Beneficios': return artiguistaColors.doradoTexto;
            case 'Comunicado': return artiguistaColors.negro;
            default: return artiguistaColors.azul;
        }
    };

    const formatPostDate = (createdAt?: string | Date | null) =>
        createdAt
            ? new Date(createdAt).toLocaleDateString('es-UY', { day: 'numeric', month: 'long', year: 'numeric' })
            : 'Reciente';

    const getPostExcerpt = (post: (typeof posts)[number]) =>
        post.subtitle || `${post.content.replace(/<[^>]*>/g, '').substring(0, 150)}...`;

    const featuredPost = posts[0];
    const secondaryPosts = posts.slice(1, 3);

    return (
        <section
            className="section-padding position-relative overflow-hidden"
            style={{
                backgroundColor: '#F9FAFB',
                borderTop: `1px solid ${artiguistaColors.gris[200]}`,
            }}
        >
            <div className="container">
                {/* Cabecera de Sección */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end gap-3 mb-4">
                    <h2
                        className="fw-bold m-0"
                        style={{
                            color: artiguistaColors.azul,
                            fontSize: 'var(--text-heading)',
                            letterSpacing: '-0.025em',
                        }}
                    >
                        Últimas Novedades
                    </h2>
                    <Link
                        href="/noticias"
                        className="text-decoration-none fw-bold d-inline-flex align-items-center gap-2 hover-text-blue"
                        style={{
                            color: artiguistaColors.azul,
                            fontSize: 'var(--text-sm)',
                            transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                    >
                        Ver todas las novedades <ArrowRight size={16} />
                    </Link>
                </div>

                {/* Layout editorial asimétrico */}
                <div className="row g-4 g-lg-5 align-items-start">
                    {/* Noticia destacada principal */}
                    <div className={secondaryPosts.length > 0 ? 'col-lg-7' : 'col-12'}>
                        <article>
                            <Link
                                href={`/noticias/${featuredPost.slug || featuredPost.id}`}
                                className="d-block mb-3 overflow-hidden"
                                style={{
                                    aspectRatio: '16/9',
                                    position: 'relative',
                                    borderRadius: '0.75rem',
                                    border: `1px solid ${artiguistaColors.gris[200]}`,
                                }}
                            >
                                <NewsImage
                                    src={featuredPost.imageUrl || '/images/placeholder-news.jpg'}
                                    alt={featuredPost.title}
                                    contain={true}
                                />
                            </Link>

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
                            </div>

                            <h3
                                className="fw-bold mb-2"
                                style={{
                                    color: artiguistaColors.negro,
                                    fontSize: 'var(--text-heading)',
                                    lineHeight: 1.25,
                                    letterSpacing: '-0.02em',
                                }}
                            >
                                <Link
                                    href={`/noticias/${featuredPost.slug || featuredPost.id}`}
                                    className="text-decoration-none text-dark hover-text-blue"
                                    style={{ transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                                >
                                    {featuredPost.title}
                                </Link>
                            </h3>

                            <div
                                className="d-flex align-items-center gap-2 text-muted tabular-nums mb-3"
                                style={{ fontSize: 'var(--text-sm)' }}
                            >
                                <Calendar size={14} />
                                <span>{formatPostDate(featuredPost.createdAt)}</span>
                            </div>

                            <p
                                className="text-muted mb-3 prose-limit line-clamp-3"
                                style={{
                                    fontSize: 'var(--text-body)',
                                    lineHeight: 1.6,
                                }}
                            >
                                {getPostExcerpt(featuredPost)}
                            </p>

                            <Link
                                href={`/noticias/${featuredPost.slug || featuredPost.id}`}
                                className="text-decoration-none fw-bold d-inline-flex align-items-center gap-1 hover-text-blue"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-sm)',
                                    transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                }}
                            >
                                Leer noticia <ArrowRight size={15} />
                            </Link>
                        </article>
                    </div>

                    {/* Lista editorial secundaria */}
                    {secondaryPosts.length > 0 && (
                        <div className="col-lg-5">
                            <div className="d-flex flex-column">
                                {secondaryPosts.map((post, index) => (
                                    <article
                                        key={post.id}
                                        style={{
                                            paddingTop: index === 0 ? 0 : '1.5rem',
                                            paddingBottom: index < secondaryPosts.length - 1 ? '1.5rem' : 0,
                                            borderBottom: index < secondaryPosts.length - 1 ? '1px solid #E5E7EB' : 'none',
                                        }}
                                    >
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
                                            className="fw-bold mb-2 line-clamp-2"
                                            style={{
                                                color: artiguistaColors.negro,
                                                fontSize: 'var(--text-body)',
                                                lineHeight: 1.35,
                                            }}
                                        >
                                            <Link
                                                href={`/noticias/${post.slug || post.id}`}
                                                className="text-decoration-none text-dark hover-text-blue"
                                                style={{ transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                                            >
                                                {post.title}
                                            </Link>
                                        </h3>

                                        <div
                                            className="d-flex align-items-center gap-2 text-muted tabular-nums mb-2"
                                            style={{ fontSize: 'var(--text-sm)' }}
                                        >
                                            <Calendar size={14} />
                                            <span>{formatPostDate(post.createdAt)}</span>
                                        </div>

                                        <p
                                            className="text-muted mb-3 line-clamp-2"
                                            style={{
                                                fontSize: 'var(--text-sm)',
                                                lineHeight: 1.55,
                                            }}
                                        >
                                            {getPostExcerpt(post)}
                                        </p>

                                        <Link
                                            href={`/noticias/${post.slug || post.id}`}
                                            className="text-decoration-none fw-bold d-inline-flex align-items-center gap-1 hover-text-blue"
                                            style={{
                                                color: artiguistaColors.azul,
                                                fontSize: 'var(--text-sm)',
                                                transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                            }}
                                        >
                                            Leer noticia <ArrowRight size={14} />
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
