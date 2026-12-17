"use client";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { categories, type SubCategory } from "./categories";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const PAGE_SIZE = 15;

const THUMBNAIL_TO_PDF: Record<string, string> = {
  "16 Days of Actvism.png": "16 Days Of Activism Toolkit.pdf",
  "Copy of Final Annual Report 2024 (Flyer (A4)) (9).png": "Annual Report 2024.pdf",
  "Copy of TASI 2026 Brochure.png": "TASI 2026 Brochure.pdf",
  "TASI Event Report 2025 (8).png": "TASI Event Report 2025.pdf",
  "Key Takeaways (1).png": "Takeaways from AI Impact Summit 2026.pdf",
  "Key Takeaways from AI Impact Summit 2026.png": "AI Impact Summit Quotes.pdf",
  "CSR Annual Report 2025.png": "CSR Annual Report 2025.pdf",
};

const PDF_TO_THUMBNAIL = Object.fromEntries(
  Object.entries(THUMBNAIL_TO_PDF).map(([thumbnail, pdf]) => [pdf, thumbnail])
) as Record<string, string>;

const R2_BASE = "https://pub-c4c57fdf67d242f582ba15043d5ade5c.r2.dev";

function fileNameFromUrl(url: string): string {
  return decodeURIComponent(url.split("/").pop() || "");
}

function isNewsletter(url: string): boolean {
  return fileNameFromUrl(url).toLowerCase().includes("newsletter");
}

function thumbnailToPdfUrl(thumbnailUrl: string, availablePdfs: string[]): string | null {
  const decoded = decodeURIComponent(thumbnailUrl.split("/").pop() || "");
  const pdfName = THUMBNAIL_TO_PDF[decoded];
  if (!pdfName) return null;

  return availablePdfs.find((pdfUrl) => fileNameFromUrl(pdfUrl) === pdfName) || null;
}

function pdfToThumbnailUrl(pdfUrl: string, thumbnails: string[]): string | null {
  const pdfName = fileNameFromUrl(pdfUrl);
  const thumbnailName = PDF_TO_THUMBNAIL[pdfName];
  if (!thumbnailName) return null;

  return (
    thumbnails.find((thumbnailUrl) => fileNameFromUrl(thumbnailUrl) === thumbnailName) ||
    `${R2_BASE}/06_Impact%20%2B%20Reports/thumbnails/${encodeURIComponent(thumbnailName)}`
  );
}

function folderPdfThumbnailUrl(pdfUrl: string, folder: string): string {
  const pdfName = fileNameFromUrl(pdfUrl);
  const thumbnailName = pdfName.replace(/\.pdf$/i, ".png");
  const thumbnailFolder = (folder.startsWith("05_Design Samples/")
    ? "05_Design Samples/thumbnails"
    : `${folder.replace(/\/$/, "")}/thumbnails`)
    .split("/")
    .map(encodeURIComponent)
    .join("/");

  return `${R2_BASE}/${thumbnailFolder}/${encodeURIComponent(thumbnailName)}`;
}

function SubGrid({ sub, showHeading, onImageClick }: {
  sub: SubCategory; showHeading: boolean; onImageClick: (img: string) => void;
}) {
  const [allImages, setAllImages] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [pdfs, setPdfs] = useState<string[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const markFailed = (url: string) =>
    setFailed(prev => (prev.has(url) ? prev : new Set(prev).add(url)));

  useEffect(() => {
    const fetchAll = async (prefix: string) => {
      const r = await fetch(`/api/gallery?prefix=${encodeURIComponent(prefix)}`);
      if (!r.ok) throw new Error(`Gallery fetch failed: ${r.status}`);
      return r.json();
    };

    if (sub.pdfFolder) {
      // Impact & Reports: small set, fetch everything at once
      Promise.all([
        fetchAll(sub.folder + "/").then(data => {
          setAllImages((data.urls || []).filter((url: string) => !isNewsletter(url)));
          setVideos(data.videos || []);
        }),
        fetchAll(sub.pdfFolder + "/").then(data => {
          setPdfs((data.pdfs || []).filter((url: string) => !isNewsletter(url)));
        }),
      ])
        .then(() => setLoading(false))
        .catch(() => { setError(true); setLoading(false); });
    } else {
      // Regular gallery: paginated — only fetch first page
      const url = `/api/gallery?prefix=${encodeURIComponent(sub.folder + "/")}&limit=${PAGE_SIZE}`;
      fetch(url)
        .then(r => r.ok ? r.json() : Promise.reject(new Error(`${r.status}`)))
        .then(data => {
          setAllImages(data.urls || []);
          setVideos(data.videos || []);
          setPdfs(data.pdfs || []);
          setNextCursor(data.nextCursor || null);
          setHasMore(!!data.nextCursor);
          setLoading(false);
        })
        .catch(() => { setError(true); setLoading(false); });
    }
  }, [sub.folder, sub.pdfFolder]);

  const reportMedia = sub.pdfFolder
    ? pdfs.map((pdfUrl) => ({
        url: pdfUrl,
        previewUrl: pdfToThumbnailUrl(pdfUrl, allImages),
        isPdf: true,
        isVideo: false,
      }))
    : [];
  const regularMedia = [...allImages, ...videos].map((url) => ({
    url,
    previewUrl: url,
    isPdf: false,
    isVideo: url.endsWith(".mp4") || url.endsWith(".webm") || url.endsWith(".mov"),
  }));
  const folderPdfMedia = sub.pdfFolder
    ? []
    : pdfs.map((pdfUrl) => ({
        url: pdfUrl,
        previewUrl: folderPdfThumbnailUrl(pdfUrl, sub.folder),
        isPdf: true,
        isVideo: false,
      }));
  const allMedia = sub.pdfFolder ? reportMedia : [...regularMedia, ...folderPdfMedia];

  const loadMore = async () => {
    if (!hasMore || loadingMore || !nextCursor) return;
    setLoadingMore(true);
    const url = `/api/gallery?prefix=${encodeURIComponent(sub.folder + "/")}&limit=${PAGE_SIZE}&cursor=${encodeURIComponent(nextCursor)}`;
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`${r.status}`);
      const data = await r.json();
      setAllImages(prev => [...prev, ...(data.urls || [])]);
      setVideos(prev => [...prev, ...(data.videos || [])]);
      setPdfs(prev => [...prev, ...(data.pdfs || [])]);
      setNextCursor(data.nextCursor || null);
      setHasMore(!!data.nextCursor);
    } catch {
      // silently ignore — user can retry
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <section className="gallery-sub">
      {showHeading && (
        <h2>
          {sub.name} <span>{sub.count} items</span>
        </h2>
      )}
      {loading && <p className="gallery-status">Loading images...</p>}
      {!loading && error && (
        <p className="gallery-status">Couldn&apos;t load this gallery right now. Please refresh to try again.</p>
      )}
      {!loading && !error && allMedia.length === 0 && <p className="gallery-status">Nothing here yet.</p>}
      <div className="masonry">
        {allMedia.map((media, i) => {
          const linkedPdf = media.isPdf ? media.url : thumbnailToPdfUrl(media.url, pdfs);
          const showFilenameCard = !media.previewUrl || failed.has(media.previewUrl);
          const activate = () => {
            if (media.isVideo) return;
            if (linkedPdf) window.open(linkedPdf, "_blank", "noopener,noreferrer");
            else onImageClick(media.url);
          };
          const interactive = !media.isVideo;
          const label = media.isPdf
            ? `Open PDF: ${fileNameFromUrl(media.url).replace(/\.pdf$/i, "")}`
            : `View ${sub.name} image ${i + 1}`;
          return (
            <div
              key={media.url}
              className="masonry-item"
              role={interactive ? "button" : undefined}
              tabIndex={interactive ? 0 : undefined}
              aria-label={interactive ? label : undefined}
              onClick={activate}
              onKeyDown={interactive ? (e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
              } : undefined}
              style={{ cursor: media.isVideo ? "default" : "pointer" }}
            >
              {media.isVideo ? (
                <video src={media.url} controls preload="metadata" />
              ) : media.previewUrl && !showFilenameCard ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={media.previewUrl}
                  alt={media.isPdf ? `${fileNameFromUrl(media.url).replace(/\.pdf$/i, "")} cover` : `${sub.name} - ${i + 1}`}
                  loading="lazy"
                  onError={() => media.previewUrl && markFailed(media.previewUrl)}
                />
              ) : (
                <div className="masonry-name">{fileNameFromUrl(media.url).replace(/\.pdf$/i, "")}</div>
              )}
              {linkedPdf && <span className="pdf-tag">PDF</span>}
            </div>
          );
        })}
      </div>
      {hasMore && (
        <p style={{ marginBlockStart: "2rem" }}>
          <button type="button" className="btn" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? "Loading..." : "Load more"}
          </button>
        </p>
      )}
    </section>
  );
}

function GalleryDetailInner() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params.slug as string;
  const subQuery = searchParams.get("sub");
  const category = categories[slug];
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [activeSub, setActiveSub] = useState<string | null>(subQuery);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  if (!category) {
    return (
      <>
        <SiteHeader />
        <main id="main-content" className="wrap page">
          <p>Category not found.</p>
        </main>
      </>
    );
  }

  const activeSubs = activeSub
    ? category.subcategories.filter(s => s.id === activeSub)
    : category.subcategories;
  const visibleSubs = activeSubs.length > 0 ? activeSubs : category.subcategories;

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="wrap page">
        <Link href="/#samples" className="back-link">Back to samples</Link>
        <h1 className="page-title">{category.title}</h1>
        <p className="page-kicker">{category.subtitle}</p>
        <p className="page-sub">{category.description}</p>

        {category.subcategories.length > 1 && (
          <div className="gallery-filters">
            <button type="button" className="filter" aria-pressed={!activeSub} onClick={() => setActiveSub(null)}>
              All
            </button>
            {category.subcategories.map(sub => (
              <button key={sub.id} type="button" className="filter" aria-pressed={activeSub === sub.id} onClick={() => setActiveSub(sub.id)}>
                {sub.name} ({sub.count})
              </button>
            ))}
          </div>
        )}

        {visibleSubs.map(sub => (
          <SubGrid
            key={sub.id}
            sub={sub}
            showHeading={visibleSubs.length > 1}
            onImageClick={setLightbox}
          />
        ))}
      </main>
      <SiteFooter />

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label="Image preview">
          <button type="button" onClick={() => setLightbox(null)} aria-label="Close image preview">×</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lightbox} alt="Enlarged gallery image" />
        </div>
      )}
    </>
  );
}

export default function GalleryDetailClient() {
  return (
    <Suspense fallback={<div style={{ minBlockSize: "100vh" }} />}>
      <GalleryDetailInner />
    </Suspense>
  );
}
