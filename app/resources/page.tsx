
import fs from "node:fs/promises";
import path from "node:path";
import Link from "next/link";

type Resource = {
  title: string;
  href: string;
  image: string | null;
};

const publicDir = path.join(process.cwd(), "public");

// Read all index.html files inside the public folder.
async function findLandingPages(
  directory: string
): Promise<Resource[]> {
  let entries;

  try {
    entries = await fs.readdir(directory, {
      withFileTypes: true,
    });
  } catch {
    return [];
  }

  const resources: Resource[] = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    // Search inside subfolders.
    if (entry.isDirectory()) {
      resources.push(...(await findLandingPages(fullPath)));
      continue;
    }

    // Only include index.html files.
    // lp.html and other HTML files will be ignored.
    if (
      !entry.isFile() ||
      entry.name.toLowerCase() !== "index.html"
    ) {
      continue;
    }

    let html: string;

    try {
      html = await fs.readFile(fullPath, "utf8");
    } catch {
      continue;
    }

    const folder = path.dirname(fullPath);

    // Read meta tag values.
    const getMeta = (key: string) => {
      const tags = html.match(/<meta\b[^>]*>/gi) ?? [];

      for (const tag of tags) {
        const name =
          tag.match(/\bname\s*=\s*["']([^"']+)["']/i)?.[1] ??
          tag.match(/\bproperty\s*=\s*["']([^"']+)["']/i)?.[1];

        const content = tag.match(
          /\bcontent\s*=\s*["']([^"']+)["']/i
        )?.[1];

        if (
          name?.toLowerCase() === key.toLowerCase() &&
          content
        ) {
          return content.trim();
        }
      }

      return "";
    };

    // Get page title.
    const titleMatch = html.match(
      /<title\b[^>]*>([\s\S]*?)<\/title>/i
    );

    const title =
      getMeta("resource-title") ||
      getMeta("og:title") ||
      titleMatch?.[1]?.replace(/<[^>]*>/g, "").trim() ||
      path.basename(folder);

    // Get an HTML attribute value.
    const getAttribute = (
      tag: string,
      attribute: string
    ) => {
      const escapedAttribute = attribute.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const match = tag.match(
        new RegExp(
          `\\b${escapedAttribute}\\s*=\\s*["']([^"']+)["']`,
          "i"
        )
      );

      return match?.[1]?.trim() || "";
    };

    // Find all image tags in index.html.
    const imageTags = html.match(/<img\b[^>]*>/gi) ?? [];

    // 1. Prefer images identified as banner or hero.
    const mainBanner = imageTags.find((tag) => {
      const className = getAttribute(tag, "class");
      const id = getAttribute(tag, "id");
      const src = getAttribute(tag, "src");
      const alt = getAttribute(tag, "alt");

      return /banner|hero/i.test(
        `${className} ${id} ${src} ${alt}`
      );
    });

    // 2. Check metadata images.
    const resourceImage = getMeta("resource-image");
    const ogImage = getMeta("og:image");

    // 3. Find the first image that is not a logo or icon.
    const fallbackImage = imageTags.find((tag) => {
      const src = getAttribute(tag, "src");
      const alt = getAttribute(tag, "alt");
      const className = getAttribute(tag, "class");
      const id = getAttribute(tag, "id");

      return (
        src &&
        !/logo|icon|favicon/i.test(
          `${src} ${alt} ${className} ${id}`
        )
      );
    });

    // 4. Use the first available image if no other match exists.
    const firstImage = imageTags[0];

    // 5. Look for an inline CSS background image.
    const backgroundMatch = html.match(
      /background(?:-image)?\s*:\s*url\(\s*["']?([^"')]+)["']?\s*\)/i
    );

    // Select the image.
    const imageValue =
      (mainBanner ? getAttribute(mainBanner, "src") : "") ||
      resourceImage ||
      ogImage ||
      (fallbackImage
        ? getAttribute(fallbackImage, "src")
        : "") ||
      (firstImage ? getAttribute(firstImage, "src") : "") ||
      backgroundMatch?.[1]?.trim() ||
      "";

    // Resolve the image URL.
    let image: string | null = null;

    if (imageValue) {
      if (/^https?:\/\//i.test(imageValue)) {
        // External image URL.
        image = imageValue;
      } else if (
        imageValue.startsWith("/") &&
        !imageValue.startsWith("//")
      ) {
        // Image path from the public folder.
        image = imageValue;
      } else if (!imageValue.startsWith("data:")) {
        // Relative image path from the index.html folder.
        const cleanPath = imageValue.split(/[?#]/)[0];
        const imagePath = path.resolve(folder, cleanPath);

        const relativeImagePath = path.relative(
          publicDir,
          imagePath
        );

        // Make sure the image is inside the public folder.
        if (
          relativeImagePath &&
          !relativeImagePath.startsWith("..") &&
          !path.isAbsolute(relativeImagePath)
        ) {
          try {
            await fs.access(imagePath);

            image =
              "/" +
              relativeImagePath
                .split(path.sep)
                .map(encodeURIComponent)
                .join("/");
          } catch {
            image = null;
          }
        }
      }
    }

    // Create the landing page URL.
    const relativePath = path
      .relative(publicDir, fullPath)
      .split(path.sep)
      .map(encodeURIComponent)
      .join("/");

    resources.push({
      title,
      href: `/${relativePath}`,
      image,
    });
  }

  return resources;
}

export default async function ResourcesPage() {
  // Search all folders inside public.
  const resources = (
    await findLandingPages(publicDir)
  ).sort((a, b) => a.title.localeCompare(b.title));

  return (
    <main className="min-h-screen bg-[#f5f8fa] px-5 py-14 md:px-10">
      <div className="mx-auto max-w-[1200px]">

        {/* Page Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#087BC1]">
            Explore & Learn
          </p>

          <h1 className="text-3xl font-bold text-[#172A3A] md:text-4xl">
            Resources
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
            Discover useful resources, insights and information to support your business.
          </p>
        </div>

        {/* Resource Cards */}
        {resources.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                  {/* Resource Image */}
                  <div className="h-[210px] overflow-hidden bg-[#edf2f5]">
                    {resource.image ? (
                      <img
                        src={resource.image}
                        alt={resource.title}
                        className="h-full w-full object-fill transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center px-5 text-center text-lg font-semibold text-[#285174]">
                        {resource.title}
                      </div>
                    )}
                  </div>

                  {/* Resource Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#087BC1]">
                      Resource
                    </span>

                    <h2 className="text-lg font-bold leading-snug text-[#172A3A] transition-colors group-hover:text-[#087BC1]">
                      {resource.title}
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Explore this resource to discover valuable information and insights.
                    </p>

                    <div className="mt-auto pt-6">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#087BC1] transition-all group-hover:gap-3">
                        Explore Resource
                        <span>→</span>
                      </span>
                    </div>
                  </div>

                </article>
              </Link>
            ))}
          </div>
        ) : (
          /* Empty State */
          <p className="py-16 text-center text-gray-500">
            No resources found.
          </p>
        )}

      </div>
    </main>
  );
}
