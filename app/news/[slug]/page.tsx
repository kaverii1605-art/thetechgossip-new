
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { marked } from "marked";
import { getImageUrl } from "@/lib/imageUrl";
import sanitizeHtml from "sanitize-html";

type NewsDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// Identify standalone article section headings.
function isSectionHeading(text: string) {
  const cleaned = text.trim();

  if (!cleaned || cleaned.length > 100) return false;
  if (cleaned.split(/\s+/).length > 14) return false;
  if (/[.!?]$/.test(cleaned)) return false;

  return true;
}

// Convert plain text into structured Markdown.
// Existing HTML and Markdown are preserved.
function prepareArticleContent(
  content: string | null | undefined
) {
  if (!content?.trim()) return "";

  const trimmed = content.trim();

  // Preserve content that already contains HTML.
  if (/<[a-z][\s\S]*>/i.test(trimmed)) {
    return trimmed;
  }

  const normalized = trimmed.replace(/\r\n/g, "\n");
  const blocks = normalized.split(/\n\s*\n/);

  return blocks
    .map((block, index) => {
      const lines = block
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      if (!lines.length) return "";

      const combined = lines.join("\n");

      // Preserve Markdown headings.
      if (/^#{1,6}\s+/.test(combined)) {
        return combined;
      }

      // Convert bullet points and numbered lists.
      const isList = lines.every((line) =>
        /^([-*•]|\d+[.)])\s+/.test(line)
      );

      if (isList) {
        return lines
          .map((line) =>
            line.replace(/^•\s+/, "- ")
          )
          .join("\n");
      }

      // Recognize standalone section headings.
      // The first block is kept as introductory text.
      if (
        index > 0 &&
        lines.length === 1 &&
        isSectionHeading(lines[0])
      ) {
        return `## ${lines[0]}`;
      }

      // Keep ordinary article paragraphs readable.
      return lines.join(" ");
    })
    .filter(Boolean)
    .join("\n\n");
}

export default async function NewsDetailPage({
  params,
}: NewsDetailPageProps) {
  const { slug } = await params;

  const post = await prisma.post.findUnique({
    where: { slug },
  });

  if (!post || !post.published) {
    notFound();
  }

  const articleContent = prepareArticleContent(post.content);

  const parsedContent = await marked.parse(articleContent);

  const formattedContent = sanitizeHtml(parsedContent, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "img",
      "figure",
      "figcaption",
      "h1",
      "h2",
      "h3",
      "h4",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
    ],
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      a: ["href", "name", "target", "rel"],
      img: [
        "src",
        "srcset",
        "alt",
        "title",
        "width",
        "height",
        "loading",
      ],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
  });

  const imageUrl = getImageUrl(post.image);

  return (
    <main className="min-h-screen bg-[#F5F8FC] text-[#182033]">

      {/* ARTICLE HEADER */}
      <section className="border-t-4 border-[#087BC1] bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-9 md:px-10 md:py-12">

          {post.category && (
            <div className="mb-4">
              <span className="inline-block rounded-full bg-[#E8F4FC] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#087BC1]">
                {post.category.replace(/-/g, " ")}
              </span>
            </div>
          )}

          {/* MAIN HEADING */}
          <h1 className="max-w-5xl text-2xl font-extrabold leading-tight tracking-tight text-[#102B50] md:text-4xl">
            {post.heading}
          </h1>

          {/* SUBHEADING */}
          {post.subHeading && (
            <p className="mt-5 max-w-5xl text-base leading-8 text-[#536783] md:text-xl md:leading-9">
              {post.subHeading}
            </p>
          )}

          {/* AUTHOR AND DATE */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5 text-sm text-gray-500">
            <time dateTime={new Date(post.createdAt).toISOString()}>
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>

            {post.author && (
              <>
                <span aria-hidden="true">•</span>
                <span>
                  By <strong className="font-semibold text-[#263B59]">{post.author}</strong>
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ARTICLE BODY */}
      <section className="mx-auto max-w-[1200px] px-5 py-8 md:px-10 md:py-10">

        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[minmax(0,1fr)_250px]">

          {/* MAIN ARTICLE */}
          <article className="min-w-0 rounded-xl bg-white p-5 shadow-sm md:p-9">

            {/* FEATURED IMAGE */}
            {post.image && (
              <figure className="mb-8 overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={imageUrl}
                  alt={post.heading}
                  className="block max-h-[480px] w-full object-cover object-center"
                />
              </figure>
            )}

            {/* FORMATTED ARTICLE CONTENT */}
            <div
              className="
                article-content
                min-w-0 break-words
                text-[16px] leading-[1.85] text-[#455873]

                [&_p]:mb-6
                [&_p]:leading-[1.85]

                [&_h1]:mb-5
                [&_h1]:mt-9
                [&_h1]:text-2xl
                [&_h1]:font-extrabold
                [&_h1]:leading-tight
                [&_h1]:text-[#102B50]

                [&_h2]:mb-4
                [&_h2]:mt-10
                [&_h2]:border-l-4
                [&_h2]:border-[#087BC1]
                [&_h2]:pl-4
                [&_h2]:text-xl
                [&_h2]:font-bold
                [&_h2]:leading-snug
                [&_h2]:text-[#102B50]
                [&_h2]:md:text-2xl

                [&_h3]:mb-3
                [&_h3]:mt-7
                [&_h3]:text-lg
                [&_h3]:font-bold
                [&_h3]:text-[#173D68]

                [&_strong]:font-bold
                [&_strong]:text-[#233B5D]

                [&_ul]:my-6
                [&_ul]:list-disc
                [&_ul]:space-y-3
                [&_ul]:pl-7

                [&_ol]:my-6
                [&_ol]:list-decimal
                [&_ol]:space-y-3
                [&_ol]:pl-7

                [&_li]:pl-1
                [&_li]:leading-8
                [&_li::marker]:text-[#087BC1]

                [&_a]:font-medium
                [&_a]:text-[#087BC1]
                [&_a]:underline
                [&_a]:underline-offset-4

                [&_blockquote]:my-7
                [&_blockquote]:rounded-r-lg
                [&_blockquote]:border-l-4
                [&_blockquote]:border-[#087BC1]
                [&_blockquote]:bg-[#F0F7FC]
                [&_blockquote]:px-5
                [&_blockquote]:py-4

                [&_img]:my-6
                [&_img]:h-auto
                [&_img]:max-w-full
                [&_img]:rounded-lg

                [&_table]:my-6
                [&_table]:w-full
                [&_table]:border-collapse
                [&_th]:border
                [&_th]:bg-[#EDF5FB]
                [&_th]:p-3
                [&_td]:border
                [&_td]:p-3
              "
              dangerouslySetInnerHTML={{
                __html: formattedContent,
              }}
            />

          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="lg:sticky lg:top-8">
            <div className="rounded-xl border border-[#E3EAF2] bg-white p-5 shadow-sm">

              <h2 className="text-lg font-bold text-[#102B50]">
                TheTechGossip
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#60718A]">
                Stay updated with the latest technology, marketing,
                customer experience and digital commerce news.
              </p>

              <div className="my-5 h-px bg-gray-100" />

              <Link
                href="/news"
                className="inline-flex items-center text-sm font-bold text-[#087BC1] hover:underline"
              >
                ← Back to News
              </Link>

            </div>
          </aside>

        </div>
      </section>
    </main>
  );
}
