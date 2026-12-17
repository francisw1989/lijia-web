'use client';

import Image from 'next/image';
import Link from '@/components/link';
import { useEffect, useMemo, useState } from 'react';
import { AboutShell } from '@/components/about-shell';
import { CollapsibleBody } from '@/components/collapsible-body';
import { GalleryTile, imageTitle } from '@/components/gallery-img-hover';
import { MarqueeTrack } from '@/components/marquee-track';
import { hasRichContent } from '@/lib/capabilities';
import { isVideoMediaUrl } from '@/lib/media';
import type { FacilitiesArticle, FacilityAlbumTab } from '@/lib/about';

export function FacilitiesContent({
  albums,
  intro,
}: {
  albums: FacilityAlbumTab[];
  intro?: FacilitiesArticle | null;
}) {
  /** 无图片的分类不展示 */
  const visibleAlbums = useMemo(
    () => albums.filter((item) => item.images?.length > 0),
    [albums],
  );

  const [tab, setTab] = useState(visibleAlbums[0]?.id ?? '');
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!visibleAlbums.some((item) => item.id === tab)) {
      setTab(visibleAlbums[0]?.id ?? '');
    }
  }, [visibleAlbums, tab]);

  const active = visibleAlbums.find((item) => item.id === tab) ?? visibleAlbums[0];
  const images = active?.images ?? [];
  const preview = previewIndex !== null ? images[previewIndex % images.length] : null;

  useEffect(() => {
    setPreviewIndex(null);
  }, [tab]);

  useEffect(() => {
    if (previewIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewIndex(null);
      if (e.key === 'ArrowLeft') {
        setPreviewIndex((i) =>
          i === null ? i : (i - 1 + images.length) % images.length,
        );
      }
      if (e.key === 'ArrowRight') {
        setPreviewIndex((i) => (i === null ? i : (i + 1) % images.length));
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [previewIndex, images.length]);

  const videoSrc =
    intro && isVideoMediaUrl(intro.cover, intro.coverType)
      ? intro.cover.trim()
      : '';
  const body = intro?.content?.trim() || '';

  return (
    <>
      <AboutShell>
        <div className="box1">
          <Image
            src="https://images.wangsanshui.com/img/12.png"
            className="box1-deco"
            alt=""
            width={851}
            height={320}
            aria-hidden
          />
          <Image
            src="https://images.wangsanshui.com/img/11.png"
            className="box1-photo"
            alt="Julia Wang, President & CEO"
            width={434}
            height={370}
          />
          <div className="box1-copy">
            <h2 className="font40 font-bold colfff">Julia Wang</h2>
            <p className="font14 font-medium colfff">President &amp; CEO</p>
            <p className="font16 font-medium colfff box1-lead">
              We are committed to ensuring maximum customer satisfaction by
              supplying one-stop-shop service under top tenet of &quot;Quality
              First, Clients Supreme, Credit Upmost&quot;.We warmly welcome new
              and old customers, internal and external clients to visit and
              supervise our facilities.
            </p>
          </div>
        </div>

        {intro ? (
          <article className="facilities-intro cap-tag-page">
            <h2 className="cap-tag-page-title">{intro.title}</h2>
            {videoSrc ? (
              <div className="cap-tag-page-media">
                <video
                  className="cap-tag-page-video"
                  src={videoSrc}
                  poster={intro.videoCover || undefined}
                  title={intro.title}
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>
            ) : null}
            {hasRichContent(body) ? (
              <CollapsibleBody
                html={body}
                maxHeight={500}
                bodyClassName="cap-tag-page-body"
              />
            ) : null}
          </article>
        ) : null}
      </AboutShell>

      {visibleAlbums.length ? (
        <div className="container facilities-tabs-wrap">
          <div className="page-tabs" role="tablist" aria-label="Facility categories">
            {visibleAlbums.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                aria-controls={`facility-gallery-${item.id}`}
                id={`facility-tab-${item.id}`}
                className={`about-tab${tab === item.id ? ' is-active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* 所有有图分类都输出到 HTML，非当前 Tab 用 hidden 隐藏，便于查看源代码 / SEO */}
      {visibleAlbums.map((album) => {
        const isActive = album.id === tab;
        return (
          <section
            key={album.id}
            id={`facility-gallery-${album.id}`}
            role="tabpanel"
            aria-labelledby={`facility-tab-${album.id}`}
            hidden={!isActive}
            className="facilities-marquee-wrap"
            aria-label={`${album.label} gallery`}
          >
            <MarqueeTrack deps={[album.id, album.images.length, isActive]}>
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="facilities-marquee-group"
                  aria-hidden={copy === 1 || !isActive}
                >
                  {album.images.map((item, index) => (
                    <GalleryTile
                      key={`${album.id}-${copy}-${item.src}-${index}`}
                      src={item.src}
                      alt={item.alt}
                      className="facilities-marquee-item"
                      loading={isActive && copy === 0 ? 'eager' : 'lazy'}
                      tabIndex={!isActive || copy === 1 ? -1 : undefined}
                      onClick={() => {
                        if (!isActive) return;
                        setPreviewIndex(index);
                      }}
                    />
                  ))}
                </div>
              ))}
            </MarqueeTrack>
          </section>
        );
      })}

      {active ? (
        <div className="container flex-row-center facilities-view-more">
          <Link
            href={`/about/facilities/gallery/${active.id}`}
            className="btn btn-primary btn-pill"
          >
            View More
            <Image
              src="https://images.wangsanshui.com/img/6.png"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
            />
          </Link>
        </div>
      ) : null}

      {preview ? (
        <div
          className="img-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={preview.alt}
          onClick={() => setPreviewIndex(null)}
        >
          <button
            type="button"
            className="img-lightbox-close"
            aria-label="Close preview"
            onClick={() => setPreviewIndex(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="img-lightbox-nav img-lightbox-prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewIndex((i) =>
                i === null ? i : (i - 1 + images.length) % images.length,
              );
            }}
          >
            <Image src="https://images.wangsanshui.com/img/9.png" alt="" width={40} height={40} />
          </button>
          <div className="img-lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <img
              src={preview.src}
              alt={preview.alt}
              title={imageTitle(preview.alt) || undefined}
              className="img-lightbox-img"
            />
            <p className="img-lightbox-caption">{imageTitle(preview.alt)}</p>
          </div>
          <button
            type="button"
            className="img-lightbox-nav img-lightbox-next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewIndex((i) => (i === null ? i : (i + 1) % images.length));
            }}
          >
            <Image src="https://images.wangsanshui.com/img/10.png" alt="" width={40} height={40} />
          </button>
        </div>
      ) : null}
    </>
  );
}
