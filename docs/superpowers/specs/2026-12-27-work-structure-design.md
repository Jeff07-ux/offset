# OFFSET: Work structure and page system

Status: approved 2026-12-27. English built; French follows the owner's review. Clickable reference: `D:\test\offset\prototype\index.html` (structure only, not final styling).

## Intent

Show photos, films and websites in a compact site where pages of the same type always look the same, so visitors always know where they are.

**Goals**
- One page system for every project and every place.
- Few pages, each with enough content to be useful.
- Real, readable paths that search engines can index.

**Non-goals:** a new visual style, new animations, changes to Studio, Blog, Contact or the Marrakech page designs.

**It fails if:** two projects use different block orders, the same content has two paths, or thin pages appear.

## Approaches considered

1. **Projects plus format tabs, with Airbnb places grouped under one page (chosen).** Clear path from Work to Airbnb Projects to a place. Costs one extra level.
2. **Every property directly under Work.** Flatter, but Work fills with small projects of uneven size.
3. **Format tabs only, no Airbnb page.** Fewest pages, but photos lose their context.

## Paths

| English | French | Content |
|---|---|---|
| `/work` | `/fr/realisations` | Project cards |
| `/work/w-resort` | `/fr/realisations/w-resort` | Films, photos |
| `/work/aliyah-estate` | `/fr/realisations/aliyah-estate` | Films, photos, website, blog |
| `/work/aliyah-prestige` | `/fr/realisations/aliyah-prestige` | Website |
| `/work/dooum` | `/fr/realisations/dooum` | Website |
| `/work/airbnb-projects` | `/fr/realisations/airbnb` | One section per place |
| `/work/airbnb-projects/[place]` | `/fr/realisations/airbnb/[place]` | One place |
| `/work/realtor` | `/fr/realisations/agents-immobiliers` | Films for real estate agents |
| `/work/films` | `/fr/realisations/films` | All films |
| `/work/websites` | `/fr/realisations/sites-web` | All websites |
| `/gallery` | `/fr/galerie` | All photos |

The site has not been submitted to Google, so removed paths get **no redirects**. They return 404.

Removed paths: `/work/instagram-content`, `/work/websites/[slug]`, `/gallery/v1` to `/gallery/v5`, and everything under `/lab`.

## Pages

**Menu:** Work, Gallery, Services, Studio, Blog, Contact.

**Tabs:** Projects, Photos, Films, Websites. They appear on `/work`, `/gallery`, `/work/films` and `/work/websites`, and each is a real link. Small filters (Pools, Bedrooms, Agents and so on) sort on screen and have no path.

**Project page and place page share one template, always in this order:**
hero, facts, films, photos, website, next, contact. An empty block is not rendered.

**Airbnb Projects** keeps its current look, but each section is one place instead of one room type. A section shows 4 to 6 photos (3 when it uses the wide-photo layout). Every photo and the "See full project" link open the place page. A place with fewer than 8 photos has a section only, and its photos open full screen. The W Resort section links to `/work/w-resort`.

**Realtor** keeps its current page and design (owner's decision). It is the one exception to the shared template.

**Gallery** keeps its current masonry grid, order and filters. It gains the project and Airbnb photos, without duplicates, each sorted into an existing filter. Photos from a project or place link to it.

**Films** shows all 16 films, filtered by Property, Social media and Agents. Each opens in the shared player. The four Instagram Content films live here under Social media. The five Realtor films appear here under Agents and link to `/work/realtor`.

**Service pages** keep their designs. Each gets three examples and a "See all" link to `/gallery`, `/work/films`, `/work/websites` or `/work`.

**Home** keeps its ribbon, with six cards: W Resort, Aliyah Estate, Airbnb Projects, Realtor, Aliyah Prestige, Dooum.

## Places

| Place | Photos | Name |
|---|---|---|
| Dekka Duplex | 8 | Set |
| Samira Apartment | 9 | Set |
| Guest house | 20 | Temporary |
| Aliyah Estate villa (was "garden villa") | section only | Set, links to `/work/aliyah-estate` |
| Terracotta villa | 10 | Temporary |
| Indoor pool | 4 | Temporary, section only |

The owner supplies final names and corrects the photo grouping later. Name, path and photo list live in one data file, so a rename is one edit. Places with temporary names are `noindex` and stay out of the sitemap until named.

## SEO

- Unique title, description, canonical and social image per page.
- 80 to 150 words of unique text per place. Facts must come from the owner, never invented.
- Specific alt text for each photo.
- Breadcrumb data, and sitemap entries for indexable pages only.
- hreflang links between each English and French pair.
- `/marrakech/airbnb-photography` shows three named places and links to them. Places link to the photography service.
- Before launch, `https://www.example.com` in the Astro config and site data must become the real domain.

## Constraints

- Astro 7 and Tailwind v4, with current fonts and colours. Films load only when needed.
- The repo contains uncommitted work, which must be preserved.
- `HeroVesper.astro` and `/lab/hero-v` are not in git. Copy them outside the site before removing `/lab`, because they cannot be recovered otherwise.
- Remove a component only after confirming that no remaining page uses it.

## Left to the builder

File layout, component names, image sizes, how existing case-study text fits the website block, and French copy (for owner review).

## Checks

- Build passes, with no broken internal links and no links to removed paths.
- Each path in the table returns a page; each removed path returns 404.
- Every project and place page, except Realtor, has the same block order.
- Keyboard, phone (390px) and desktop checks on each page type.
