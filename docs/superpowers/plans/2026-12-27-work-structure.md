# Work structure: build plan (English)

Spec: `docs/superpowers/specs/2026-12-27-work-structure-design.md`. Built directly in one session; French follows the owner's review. Nothing is committed without the owner's request.

1. Data: `data/places.ts`, `data/projects.ts`, all films in `data/films.ts`, project photos and specific alt text in `data/gallery.ts`.
2. Shared parts: `WorkTabs`, `FilterPills`, `PhotoViewer` (both extracted from the gallery), `work/PhotoGrid`, `work/ProjectView`.
3. Pages: `/work/[slug]`, `/work/airbnb-projects/[place]`, `/work/films`; tabs on `/work`, `/gallery` and `/work/websites`; Airbnb Projects sections by place.
4. Links: homepage ribbon, services, Marrakech Airbnb page, films, websites.
5. Removal: Instagram Content, website case-study pages, gallery variants, `/lab` and components left unused.
6. Checks: build, internal links, removed paths, sitemap, block order, viewer, player, filters, 390px and desktop.

Finding during planning: the "garden villa" photos show the Aliyah Estate villa. That section links to `/work/aliyah-estate` instead of getting a duplicate page.

A place whose slug starts with `draft-` is unnamed: it is `noindex` and left out of the sitemap.
