import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BreadcrumbsNav from "@/components/page/BreadcrumbsNav";
import PageCTA from "@/components/page/PageCTA";
import JsonLd from "@/components/seo/JsonLd";
import { blogPostingSchema } from "@/components/seo/schemas";
import { buildMetadata } from "@/lib/seo/metadata";
import { BlogService } from "@/lib/crm/blogService";
import { renderPostContent } from "@/lib/blog/render";
import { formatPostDate, postContentLang } from "@/lib/blog/format";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await BlogService.getPublishedBySlug(slug);
  if (!post) {
    return buildMetadata({ locale, title: "Blog KMON VIP", description: "Blog KMON VIP.", path: `/blog/${slug}` });
  }

  return buildMetadata({
    locale,
    title: `${post.title} — Blog KMON VIP`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover_image_url || undefined,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const tp = await getTranslations("pageShared");
  // Post text comes from the CRM in Portuguese; only the page chrome is translated.
  const postLang = postContentLang(locale);
  const post = await BlogService.getPublishedBySlug(slug);
  if (!post) notFound();

  const html = renderPostContent(post.content);

  return (
    <>
      <Header />
      <main className="flex-1">
        <BreadcrumbsNav
          crumbs={[
            { name: tp("home"), path: "/" },
            { name: t("crumb"), path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />

        <JsonLd data={blogPostingSchema(post)} />
        <article className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 mb-4 block">
              {formatPostDate(post.published_at, locale)} · {post.author}
            </span>
            <h1 lang={postLang} className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-6">
              {post.title}
            </h1>
            <p lang={postLang} className="text-base md:text-lg text-ink-500 leading-relaxed mb-10">{post.excerpt}</p>

            {post.cover_image_url && (
              // eslint-disable-next-line @next/next/no-img-element -- editorial URLs are arbitrary hosts, unfit for next/image's allowlist
              <img
                src={post.cover_image_url}
                alt={post.title}
                lang={postLang}
                className="w-full rounded-2xl mb-10 object-cover max-h-[420px]"
              />
            )}

            <div
              lang={postLang}
              className="prose prose-neutral max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-a:text-ink-900"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </article>

        <PageCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
