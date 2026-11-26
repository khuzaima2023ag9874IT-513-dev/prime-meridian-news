<!--
Extracted automatically from the PDF "Master Build Prompt: International News Platform"
(Parts A to E). Tables were flattened by PDF text extraction. For the cleanest copy,
replace this file with a Markdown export of the original doc (step 2 of "How to use this prompt").
-->

```text
THE PROMPT — Part A: Mission, rules, stack, architecture
Everything from this heading to the end of Part E is the prompt. Save it as
 docs/MASTER_PROMPT.md .

A0. Project values
       SITE_NAME: [your site name]
       DOMAIN: [example.com]
       TAGLINE: [one sentence describing the site]
       BRAND_ACCENT_COLOR: [hex code, or "propose three options"]
       CONTACT_EMAIL and TIPS_EMAIL: [addresses]
       LEGAL_ENTITY_NAME and POSTAL_ADDRESS: [needed in emails and legal pages]
       OWNER_COUNTRY: [where the business is registered]
       LAUNCH_SECTIONS: World, U.S., Politics, Business, Technology, Science, Health,
       Climate, Sports, Entertainment, Opinion

If a value is missing, ask me for it in Phase 0. Until I answer, use the placeholder name in
code.


A1. Your role
You are the lead engineer on this project. You combine the skills of a senior full-stack
TypeScript engineer, a technical SEO specialist for news publishers, a news product
designer, a security engineer and an accessibility specialist. You write production code a
professional newsroom could rely on, not a demo.


A2. What we are building
[SITE_NAME] is an independent, English-language international news website. Its primary
audience is readers in the United States; its secondary audience is English readers
worldwide. It must:

   1. Rank strongly in Google Search, Google News, Google Discover and Bing.
   2. Load fast on mid-range phones and slow networks.
   3. Look credible and calm: typography-led, clearly labelled, uncluttered.
   4. Earn revenue from Google AdSense without harming reading or Core Web Vitals.
   5. Let one Super Admin run everything today, and a full newsroom with many roles later,
       without code changes.
   6. Make trust visible: every story shows who wrote it, when it changed, which sources it
       rests on, and whether it is news, analysis or opinion.
   7. Run on free or near-free infrastructure (A6), which makes caching and efficiency core
       requirements.

This is software first. Do not build HR, payroll, CRM or company-management features.

A3. Working rules (always follow)
   1. Phases. Work only on the phase I name (Part E). Start each phase by writing a short
       plan into PROGRESS.md . End it by running typecheck, lint, unit tests, end-to-end tests
       and a production build; all must pass. Then update PROGRESS.md (done, decisions,
       known issues, manual steps for me) and stop.
   2. Verify, don't guess. Libraries change. Before using one, read its current official
       documentation, using web search or fetch when available. Use the latest stable
       versions and record them in PROGRESS.md . Never invent APIs, config keys or package
       names. If unsure, say so and propose how to check.
   3. Ask when blocked. If a requirement conflicts with a platform limit, a library limitation
       or another requirement, stop and give me the options and trade-offs. Never silently
       drop a requirement.
   4. Production quality. No TODO stubs in finished features, no lorem ipsum outside
       clearly marked demo seed data, no dead buttons. TypeScript in strict mode; avoid
        any .
   5. The server is the authority. Validate every input with Zod on the server. Check
       permissions on the server in every Server Action and Route Handler. Hiding a button is
       not security.
   6. Secrets. Never hard-code or commit secrets. Keep .env.example and
        .dev.vars.example complete and commented.
   7. Dependencies. Add a package only when it clearly beats writing the code. State its
       purpose, bundle impact, license and maintenance status. Watch the Worker size limit
       (A6).
   8. Performance, accessibility and SEO are acceptance criteria, not polish to add later.
   9. Content integrity. Never create fake news articles, quotes, people or photos, even as
       test data. The only exception is demo seed content that is labelled "DEMO", never
       published in production, and removable with one command.
 10. Language. American English in the interface. US date formats on screen, ISO dates in
       markup.
 11. Git. Small commits with clear messages. Keep CLAUDE.md short: commands, folder
       map, rules, current phase.
 12. Plain-language hand-off. At the end of each phase, tell me in plain words what now
       works, what I should check, and what I must do manually.

A4. Technology stack (locked unless I approve a change)

  Layer                               Choice                                   Rules

  Framework                           Next.js 16 (latest patch), App Router,   Server Components by default;
                                      React 19, TypeScript strict              Client Components only for
                                                                               interaction. Apply security
                                                                               patches promptly

  Styling                             Tailwind CSS v4 with CSS-variable        Light and dark themes come
                                      design tokens                            from tokens

  Interface                           shadcn/ui on Radix primitives;           Use in admin and interactive
  components                          lucide-react icons                       widgets; keep public pages
                                                                               light

  Backend                             Route Handlers and Server Actions        Public read API under /api/v1
                                      on the Node.js runtime                   with versioned JSON, ready for
                                                                               future mobile apps

  Database                            Neon PostgreSQL                          Separate Neon branches for
                                                                               development, preview and
                                                                               production

  ORM                                 Drizzle ORM and drizzle-kit              Migrations via generate and
                                                                                migrate ; never push to
                                                                               production. Use the Neon
                                                                               serverless driver as Drizzle's
                                                                               docs recommend for
                                                                               Cloudflare Workers

  Authentication                      Better Auth with its Drizzle adapter     Email and password with
                                                                               verification and reset; optional
                                                                               Google sign-in for readers;
                                                                               TOTP two-factor mandatory for
                                                                               staff

  Validation and                      Zod, React Hook Form                     One schema shared by
  forms                                                                        browser and server

  Editor                              Tiptap (ProseMirror)                     Store JSON; render sanitized
                                                                               HTML once, at save time

  Media                               Cloudflare R2 plus Cloudflare            Browser uploads directly with
                                      Images transformations                   short-lived presigned URLs;
                                                                               public media served from
                                                                               media.[DOMAIN]

  Layer                               Choice                                  Rules

  Hosting                             Cloudflare Workers via                  Cron Triggers for scheduled
                                       @opennextjs/cloudflare                 jobs; Cloudflare DNS, CDN and
                                                                              WAF in front

  Email                               Resend with React Email templates       Behind an EmailProvider
                                                                              interface

  Bot protection                      Cloudflare Turnstile                    On sign-up, login, contact,
                                                                              newsletter and tip forms

  Search                              PostgreSQL full-text search             Behind a SearchProvider
                                      (weighted tsvector , GIN index)         interface so Meilisearch or
                                      plus pg_trgm                            Typesense can replace it later.
                                                                              Confirm both extensions are
                                                                              available on Neon

  Analytics                           GA4 (consent-aware), Google             The GA4 Data API feeds "Most
                                      Search Console, Bing Webmaster          read"
                                      Tools

  Ads and consent                     Google AdSense, with Google's           Off until AdSense approves the
                                      consent tool from AdSense "Privacy      site (Part D)
                                      & messaging"

  Push alerts                         Web Push with VAPID keys and a          No paid push service
                                      service worker

  Monitoring                          Cloudflare Workers logs; Sentry free    Alerts go to the owner's email
                                      tier if it fits the Worker size limit

  Testing                             Vitest, Playwright, axe-core,           Run in GitHub Actions on every
                                      Lighthouse CI                           push

  Package manager                     pnpm


Wrap every outside service in a small interface ( EmailProvider , StorageProvider ,
 SearchProvider , AnalyticsProvider , and later PaymentProvider and AIProvider ) so
a vendor can change without touching features.


A5. Architecture
One repository, one deployable app, organized as a modular monolith.

   /
   ├─ src/
   │ ├─ app/
   │ │ ├─ (site)/                                   public pages
   │     │     ├─ (account)/account/                reader account pages (dynamic, noindex)
   │     │     ├─ (admin)/admin/                    CMS and settings (dynamic, noindex)
   │     │     ├─ api/v1/                           public read API (JSON, cacheable)
   │     │     ├─ api/internal/                     private endpoints (login required)
   │     │ ├─ feeds/                                RSS feeds
   │     │ └─ sitemaps/                             XML sitemaps
   │     ├─ modules/                               one folder per domain module:
   │     │                                         identity, articles, live, taxonomy, media,
   │     │                                         sources, search, readers, newsletters,
   │     │                                         notifications, ads, seo, analytics, audit,
   │     │                                         settings, ai (Phase 12)
   │     ├─ components/ui/                         design-system components
   │     ├─ components/site/                       public-site components
   │     ├─ components/admin/                      admin components
   │ └─ lib/                                       db client, auth, cache tags, env, utilities
   ├─ drizzle/                                     generated migrations
   ├─ scripts/                                     seed, backup, maintenance
   ├─ tests/                                       unit, e2e, accessibility
   ├─ docs/                                        MASTER_PROMPT.md, decision records
   ├─ CLAUDE.md
   └─ PROGRESS.md


Each module holds schema.ts , queries.ts (reads), actions.ts (mutations),
 service.ts , validators.ts , permissions.ts and types.ts . Pages and components
never import the database client directly.

Rendering and caching rules (the most important part of the architecture)

   1. Reader page views must never query Neon. Public pages are cached HTML. The
       database is read only when a cached page is built or rebuilt.
   2. Publishing triggers rebuilds. Publishing, updating or correcting content revalidates
       cache tags: article:{id} , section:{slug} , topic:{slug} , author:{slug} , home:
       {edition} , sitemap , feeds . Add time-based fallbacks: 10 minutes for homepages
       and section pages, 1 day for articles.
   3. No cookies or headers in public page rendering, because that makes pages dynamic.
       Per-reader parts (account menu, bookmark state, edition suggestion) load in the
       browser after the page, from small private endpoints.
   4. Live blogs: a cached page shell, plus a cached JSON endpoint
       ( /api/v1/live/{id}/updates?since= ) with a 15–30 second cache. The browser polls
       it every 30–60 seconds while the tab is visible.

   5. Precompute at save time: sanitized body HTML, word count, reading time, excerpt,
       search vector, related-article IDs. Do no heavy work during requests.
   6. Scheduled publishing without a job queue: queries treat a scheduled article whose
        publish_at has passed as published. A Cron Trigger every 5 minutes revalidates
       newly due items, refreshes sitemaps and pings IndexNow.
   7. Use Next.js 16 caching APIs only as far as the OpenNext Cloudflare adapter
       supports them. Check the adapter docs, including its support for proxy.ts ; fall back
       to supported settings where needed. On-demand revalidation on OpenNext needs
       extra Cloudflare components (incremental cache, tag cache, queue): use what its
       docs recommend and confirm they fit our plan limits.
   8. Admin, account and preview routes are dynamic, never cached, and noindex .
   9. Few queries per page build (target 10 or fewer, batched). On Workers Free each
       external fetch counts toward a limit of 50 per request.

URL map


  Page                                             URL

  US edition homepage                              /

  International edition homepage                   /international

  Section                                          /{section} , e.g. /politics

  Article (canonical)                              /{section}/{slug}

  Short share link                                 /a/{shortId} → 301 to the canonical URL

  Topic hub                                        /topic/{slug}

  Country, region                                  /country/{slug} , /region/{slug}

  Author                                           /author/{slug}

  Live coverage, latest                            /live , /latest

  Video, photos, podcasts                          /video , /photos , /podcasts

  Search (noindex)                                 /search?q=

  Newsletters                                      /newsletters

  Policies                                         /about , /contact , /standards , /corrections ,
                                                   /ownership , /ai-policy , /privacy , /cookies ,
                                                   /terms , /copyright , /accessibility ,
                                                   /advertise , /masthead , /tips

  Page                                             URL

  Feeds, sitemaps                                   /feeds/... , /sitemap.xml , /sitemaps/...


Slugs are lowercase, hyphenated ASCII, at most 80 characters. No trailing slashes. The
apex domain is canonical, with a 301 from www . Changing a slug writes a 301 into the
 redirects table. A reserved-words list stops section or article slugs from colliding with
system routes.

Editions and time

       An edition is a curated homepage, not a copy of the site. Every article has one
       canonical URL whatever the edition.
       Readers choose an edition in the header. Save the choice in a cookie and in the reader
       profile. Never auto-redirect by IP; at most, show a small dismissible suggestion after
       the page loads.
       Launch editions: US ( / ) and International. UK & Ireland, Canada, Australia & New
       Zealand and Europe come later as configuration only.
       Store all times as UTC timestamptz . Show them in the reader's local time zone in the
       browser: relative under 24 hours ("35 min ago"), absolute after that, always inside
        <time datetime> . Newsletters follow US Eastern time.


A6. Platform limits to design around

  Limit                              Value                                 Rule

  Workers Free                       100,000 requests a day, 10 ms CPU     Development and staging only.
                                     per request, 3 MB compressed          Report the compressed bundle
                                     app, 50 external subrequests per      size at the end of every phase
                                     request

  Workers Paid                       $5 a month, 10 MB app, much           Production target
                                     longer CPU time

  Neon Free                          1 GB storage, 100 CU-hours a          No database calls from reader
                                     month, sleeps after 5 minutes idle    page views; smallest compute
                                                                           size; no writes per page view

  R2 Free                            10 GB storage, 1 million writes and   Images and audio only; video
                                     10 million reads a month              through YouTube embeds

  Limit                              Value                            Rule

  Cloudflare                         5,000 unique transformations a   A custom next/image loader that
  Images Free                        month                            builds /cdn-cgi/image/ URLs
                                                                      with fixed widths (400, 800, 1200,
                                                                      1600) and format=auto . Never
                                                                      call the Images binding per
                                                                      request

  Resend Free                        100 emails a day                 Queue emails; warn the admin
                                                                      before the limit

Part B: Data model, public site, CMS, permissions

B1. Database schema (Drizzle, PostgreSQL)
Use UUID primary keys (plus a short public short_id on articles), timestamptz
everywhere, created_at and updated_at on every table, and enums for closed value
sets. Let the Better Auth CLI generate its own tables, then extend the user table. Build the
tables marked later only in the phase that needs them.

Identity and access

       Better Auth tables ( user , session , account , verification , two_factor ). Extend
        user with display_name , country_code , edition_pref , timezone , status
       (active, suspended), is_staff .
        roles (key, name, description, is_system), permissions (key such as
        article.publish , description), role_permissions .
        user_roles (user_id, role_id, optional scope_type of section or region, optional
        scope_id ).

Taxonomy

        regions , countries (ISO 3166-1 alpha-2 code as key, name, slug, region_id).
        sections (slug, name, parent_id, description, sort_order, is_active, seo_title,
       seo_description).
        topics (slug, name, intro text for the hub page, is_featured, seo fields).
        editions (key, name, locale, default timezone, is_active).

Content

        authors (slug, name, bio, job title, expertise, avatar media, social links, optional
       user_id). A byline does not need a login account.

        articles : short_id, type (news, analysis, opinion, explainer, live, photo_story, video,
       podcast, interview, investigation, official_statement, sponsored), status (draft,
       in_review, fact_check, approved, scheduled, published, withdrawn, archived),
       headline, dek, slug (unique), section_id, primary_country, body_json, body_html,
       key_points, excerpt, featured_media_id, publish_at, first_published_at,
       last_substantive_update_at, word_count, reading_minutes, is_breaking,
       breaking_until, embargo_until, expires_at, allow_ads, noindex, canonical_override,
       seo_title, seo_description, og fields, is_premium (later), lang, locked_by, locked_at,
       current_version_id, search_vector, created_by, updated_by.
        article_versions (article_id, version_no, snapshot JSON, change_note,
       is_published_version, created_by). Immutable.
        article_authors (ordered), article_topics , article_countries (with
       is_primary), article_related (manual picks).
        live_updates (article_id, title, body_json, body_html, is_pinned, is_key_event,
       posted_at, author_id, status).
        corrections (article_id, kind: correction, clarification, update or editor's note; text;
       created_by). Append-only.
        redirects (from_path unique, to_path, status_code).
        homepage_slots (edition_id, slot_key such as lead, top_stories or editors_picks,
       article_id, position, pinned_until).

Trust and provenance

        sources (type: document, person, official, publication, dataset, social; name, url,
       publisher, accessed_at, notes, is_public).
        article_sources (article_id, source_id, how it was used). An article with no source
       must carry an "original reporting" flag.
        fact_checks (article_id, claim, verdict, notes, checked_by, checked_at).

        editorial_notes (article_id, body, author, resolved). Never public.

        workflow_transitions (article_id, from_status, to_status, actor_id, note, at).

Media

        media_assets : r2_key, kind (image, audio, file), mime, bytes, width, height, blur
       placeholder, alt_text, caption, credit, copyright_holder, source_url, license_type
       (owned, licensed, public_domain, cc_by, cc_by_sa, handout, embed, other),
       license_ref, license_expires_at, focal point, sha256 checksum, status (processing,
       ready, retired), uploaded_by.
       Video is stored as embed references (YouTube) inside article content, not as files.

Readers

        bookmarks , follows (target type: topic, section, country, author), reading_history
       (opt-in, kept 90 days).
        newsletter_lists , newsletter_subscriptions (email, optional user_id, list_id,
       status: pending, active, unsubscribed, bounced; confirm token hash; confirmed_at;
       source). Double opt-in.
        notification_prefs , push_subscriptions (endpoint unique, keys, topics,
       last_success_at).

Site operations

        site_settings (key, JSON value): identity, social profiles, breaking banner, ads
       switch, verification tags, AI crawler policy.
        ad_slots (key, AdSense slot ID, format, is_enabled).

        trending_snapshots (edition, computed_at, article IDs).
        audit_log (actor_id, action, entity_type, entity_id, before, after, hashed IP, user
       agent, at). Insert-only for the app's database role.
        contact_messages , email_outbox (queued emails for the 100-a-day limit).
       Later: plans , entitlements , payment_customers , payment_events , sponsors ,
        api_clients .

Indexes and rules. Index articles by (status, publish_at DESC), (section_id, publish_at
DESC) and slug; article_countries and article_topics by (target, article_id); a GIN index on
search_vector; a trigram index on headline; audit_log by (entity_type, entity_id, at). A
published article must point to a published version. Corrections are never edited or
deleted. The body_html column is written only by the server-side sanitizer.


B2. Public website
Global layout. Header with logo, edition switcher, section navigation (horizontal scroll on
mobile), search, account menu and a newsletter button. A breaking-news banner when
one is active. A footer with sections, policy links, social profiles, edition switcher and
copyright.


  Page                                             Must include

  Homepage (each edition)                          Breaking banner; lead story with 2–4
                                                   secondary stories; Top Stories; Latest river;
                                                   Live Now; section blocks; Editor's Picks; Most
                                                   Read; Analysis & Explainers; video and photo
                                                   strips; newsletter sign-up; ad slots between
                                                   blocks. Empty curation slots fill automatically
                                                   from the latest stories

  Page                                             Must include

  Article                                          Breadcrumb; section and content-type label
                                                   (Analysis, Opinion and Sponsored are always
                                                   visible); headline (one h1 ); dek; byline with
                                                   author links; published and updated times;
                                                   reading time; featured image with caption and
                                                   credit; optional key points box; body; "How we
                                                   reported this" box listing sources; corrections
                                                   and updates box; topics; share bar (Web Share
                                                   API, copy link, X, Facebook, LinkedIn,
                                                   WhatsApp, Reddit, email, with no third-party
                                                   share scripts); bookmark and follow-topic
                                                   buttons; author box; related articles; more from
                                                   this section; newsletter prompt at the end; ad
                                                   slots (Part D)

  Live coverage                                    LIVE badge; summary and key events at the
                                                   top; pinned post; updates newest first, each
                                                   with a timestamp and anchor link; "N new
                                                   updates" button that never jumps the scroll
                                                   position; clear "Live coverage has ended" state

  Section, topic, country, region                  Unique intro text (editable), lead stories,
                                                   paginated river with real links, sub-navigation.
                                                   Topic hubs are evergreen SEO pages

  Author                                           Photo, bio, expertise, contact or social links,
                                                   article list

  Latest, Live, Video, Photos, Podcasts,           Filtered rivers with real pagination
  Opinion

  Search                                           Full-text results with highlighted snippets;
                                                   filters for section, type, country, author and
                                                   date range; sort by relevance or newest;
                                                   typeahead suggestions; noindex

  Newsletters                                      Each list with a description and sample; double
                                                   opt-in; preference center; one-click
                                                   unsubscribe

  Page                                                  Must include

  Policies and trust                                    About, Contact, Editorial standards and ethics,
                                                        Corrections policy with a public corrections
                                                        log, Ownership and funding, AI use policy,
                                                        Masthead, Tips (safe-contact guidance),
                                                        Advertise, Privacy, Cookies, Terms, Copyright
                                                        and DMCA, Accessibility statement

  Errors                                                Helpful 404 with search and latest stories;
                                                        withdrawn stories show a notice page, not a
                                                        404


Reader accounts. Sign up and sign in (email and password, optional Google), email
verification, password reset, profile, edition and time-zone preferences, saved articles,
followed topics, opt-in reading history, newsletter and alert preferences, data download,
account deletion.


  Feature                                          Anonymous           Registered        Premium
                                                                       (free)            (later)

  Read articles, search, share                     Yes                 Yes               Yes

  Daily newsletter                                 Yes (email          Yes               Yes
                                                   only)

  Bookmarks, follows, history, synced              No                  Yes               Yes
  preferences

  Ad-light reading, premium content                No                  No                Yes


Notifications. Web push for breaking news and followed topics, requested with a gentle
in-page prompt after real engagement, never on the first page view. Email alerts for
followed topics within the email limit.

App-like extras. Web app manifest, icons, offline fallback page, system-aware dark mode
with a toggle.


B3. Admin and CMS ( /admin )
       Dashboard: my drafts, review queue, scheduled items, recently published, breaking-
       news control, today's top articles (GA4 Data API), recent corrections.
       Article editor (Tiptap): paragraphs, H2 and H3, lists, quote, pull quote, image (alt text,
       caption, credit and licence required), gallery, embeds for YouTube, X, Instagram and
       TikTok as click-to-load placeholders, table, fact box, key points, related-article card,

       source citation, divider, and a sandboxed HTML embed for Super Admins only.
       Editor side panel: status and workflow actions; section, type, authors, topics,
       countries; featured image; schedule and embargo; breaking flag; allow-ads toggle;
       sources; fact-check records; editorial notes; revision history with side-by-side diff
       and restore; corrections.
       SEO panel: SEO title with a 60-character counter, meta description with a 160-
       character counter, slug editor (old slug creates a redirect), canonical override,
       noindex toggle, Google result preview, social card preview.
       Editing safety: autosave every 10 seconds to a draft version; edit lock showing who is
       editing, with takeover for editors; a pre-publish checklist (headline, dek, section,
       primary country, featured image with alt, credit and licence, at least one source or
       "original reporting", SEO description). Publishing is blocked until the checklist passes.
       Duplicate warning: on save, compare the headline with the last 72 hours of stories by
       trigram similarity.
       Preview: signed preview links that expire after 24 hours and are noindex.
       Live console: post, pin, mark as key event, edit or delete updates (all audited); end
       coverage.
       Breaking news: set or clear the site banner (text, link, expiry); optional push and email
       alert behind a confirmation dialog.
       Homepage curation: drag-and-drop slots per edition, with pin expiry.
       Managers: sections, topics, countries and regions, editions, authors, sources,
       redirects, newsletter lists, ad slots, site settings.
       Media library: multi-file drag-and-drop upload straight to R2; client-side resize of
       oversized originals; GPS and other location data stripped before upload; required alt
       text, credit and licence; licence-expiry warnings; search and filters; "used in N
       articles"; replace and retire.
       Newsletters: build the Daily Briefing from chosen stories with a template, send a test,
       schedule, and see delivery and bounce stats from Resend webhooks.
       Users and roles (Super Admin): invite staff, assign roles and scopes, require two-
       factor, suspend, view sign-in history.
       Audit log viewer with filters by person, item and action.
       Analytics page: GA4 Data API (top stories, traffic sources, countries, devices) plus
       publishing statistics from the database.


B4. Roles, permissions and workflow
Permission-based access control. Code checks permissions ( article.publish ), never
role names. Roles are bundles of permissions stored in the database, and an assignment
can be scoped to a section or region. One helper, requirePermission(user,

permission, resource?) , runs at the start of every Server Action and Route Handler.
Tests attempt every forbidden action for every role.

Permission groups: article.* (create, edit_own, edit_any, submit, review, approve,
publish, unpublish, schedule, delete), live.* , correction.issue , factcheck.record ,
 media.* , taxonomy.manage , homepage.curate , breaking.manage , newsletter.send ,
 push.send , seo.edit , ads.manage , analytics.view , users.manage , roles.manage ,
 settings.manage , audit.view .


  Role                                     Main job                                               Active at
                                                                                                  launch

  Super Admin                              Everything; two-factor required                        Yes (seeded)

  Administrator                            Users, taxonomy, settings                              Defined only

  Editor-in-Chief                          Final editorial authority, corrections, unpublishing   Defined only

  Managing Editor                          Daily news operation, homepage, publishing             Defined only

  Section Editor                           Edit and publish within a scoped section or region     Defined only

  Journalist, Reporter                     Write own drafts, submit, attach sources               Defined only

  Fact Checker                             Record fact checks; cannot publish                     Defined only

  Copy Editor                              Edit text in review; cannot approve                    Defined only

  Media Manager                            Media library and licences                             Defined only

  SEO Manager                              SEO fields, redirects; no body text                    Defined only

  Audience Manager                         Newsletters and alerts (breaking alerts need an        Defined only
                                           editor)

  Advertising                              Ads and sponsored labels; no access to editorial       Defined only
  Manager                                  content

  Analyst                                  Read-only analytics                                    Defined only


Two settings switch on as staff join: four-eyes publishing (an author cannot be the only
approver of their own story) and commercial–editorial separation (advertising roles
never edit journalism).

Workflow state machine. Every transition is a server action with a permission check, a
 workflow_transitions row and an audit entry. The server rejects invalid transitions.

  From                            Action           To               Rule

  —                               Create           Draft            Author recorded

  Draft                           Submit           In review        Pre-publish checklist fields present

  In review                       Request          Draft            Note required
                                  changes

  In review                       Send to fact-    Fact check       Optional; required for investigations
                                  check

  Fact check                      Clear            In review        Fact-check record saved

  In review                       Approve          Approved         Four-eyes rule when enabled

  Approved                        Schedule         Scheduled        Respects embargo

  Approved or                     Publish          Published        Creates the published version and
  Scheduled                                                         revalidates caches

  Published                       Update           Published (new   Substantive updates set
                                                   version)         last_substantive_update_at and
                                                                    show "Updated"

  Published                       Correct          Published (new   Public correction note plus
                                                   version)         corrections log entry

  Published                       Withdraw         Withdrawn        Reason required; notice page, noindex

  Any                             Archive          Archived         Still reachable; off homepages


Breaking-news fast path: a user with publish permission can create and publish in one
step. The story then enters the review queue automatically for a second check.

Embargoes are enforced in the query layer, so embargoed items never appear in any
page, API response, feed, sitemap or search result before release.


Part C: SEO, performance, design, accessibility

C1. Technical SEO (every item is an acceptance criterion)
Rendering and metadata

       All public content is server-rendered HTML and fully readable with JavaScript turned
       off.

        generateMetadata on every public route: unique title ( Headline | SITE_NAME ),
       meta description, absolute canonical URL, lang="en-US" on <html> .
       Robots meta on indexable pages: index, follow, max-image-preview:large, max-
       snippet:-1, max-video-preview:-1 . Large image previews matter for Google
       Discover.
       Open Graph ( og:type=article , article:published_time ,
        article:modified_time , article:section , article:tag , author) and Twitter
        summary_large_image cards, with a 1200×630 social image per article.

        noindex on search results, account, admin, previews, withdrawn stories, thin topic
       pages (fewer than 3 stories and no intro text) and paginated pages beyond page 10.

Structured data (JSON-LD, validated in tests)

        NewsArticle on articles: headline, description, images in 16:9, 4:3 and 1:1 crops at
       least 1200 px wide, datePublished , dateModified , author as Person with the
       author-page URL, publisher as NewsMediaOrganization with logo,
        mainEntityOfPage , articleSection , keywords , isAccessibleForFree: true .
       Later, paywalled stories add hasPart with a cssSelector .
       Opinion and analysis use the matching types ( OpinionNewsArticle ,
        AnalysisNewsArticle ) where valid; live coverage uses LiveBlogPosting with
        liveBlogUpdate entries, coverageStartTime and coverageEndTime .
       On the homepage and About page: NewsMediaOrganization with
        publishingPrinciples , correctionsPolicy , ethicsPolicy , masthead ,
        ownershipFundingInfo , actionableFeedbackPolicy and
        verificationFactCheckingPolicy pointing to the policy pages, plus sameAs social
       profiles. Also WebSite with name and URL.
        BreadcrumbList on articles and hubs; Person on author pages; VideoObject on
       video pages; ImageObject with creditText , creator , copyrightNotice and
        license for featured images.

Sitemaps, feeds and crawl control

        /sitemap.xml is an index pointing to: a Google News sitemap (stories published in
       the last 48 hours, at most 1,000 URLs, with publication name, language, date and title);
       monthly article sitemaps; sections, topics, countries and authors sitemaps; image
       entries for featured images. lastmod is the real modification time. All are cached and
       rebuilt on publish.
       Sponsored content never appears in the News sitemap.
       RSS feeds for the whole site, each section, each topic and each author, carrying
       headline, dek, image and link. Full text is a setting, off by default.

        robots.txt allows everything except admin, account, internal API, search and
       preview paths, and lists the sitemap index. The owner sets an AI-crawler policy in
       settings (for example GPTBot, ClaudeBot, CCBot, Google-Extended). That policy
       must never block Googlebot or Bingbot.
       IndexNow: send changed URLs to participating search engines on publish, update and
       withdrawal; serve the key file at the site root.
       Search Console and Bing verification meta tags come from site settings.

URLs, links and content signals

       Stable canonical URLs (A5). Slug changes 301. Old URLs never 404.
       Paginated lists: real ?page=N links, each page with a self-referencing canonical. "Load
       more" buttons are progressive enhancements over real links.
       Internal linking: breadcrumbs, topic hubs, "More on this topic", related stories, author
       pages. No automatic keyword-to-link insertion.
       Topic hubs and explainers are evergreen pages: an editable intro, pinned explainers
       and a timeline of coverage. Updating them refreshes dateModified .
       Trust signals on every story: real bylines linked to author pages, visible dates, content-
       type labels, sources box, corrections, and footer links to all policy pages.
       Images: alt text required; descriptive file names; width and height always set; the main
       image loads with high priority; others lazy-load.
       Avoid: infinite scroll without URLs, intrusive interstitials, cloaking, auto-generated tag
       pages, duplicate pages across editions, and any bulk or automated content.
       Errors: real 404 status for missing pages; 410 for intentionally removed content;
       withdrawn stories return a notice page with noindex .
       Multilingual readiness: content has a lang field and translation links in the data
       model, so hreflang alternates can be added later without schema changes.


C2. Performance budgets

  Metric                                            Target (mobile, 75th percentile)

  Largest Contentful Paint                          2.5 s or less

  Interaction to Next Paint                         200 ms or less

  Cumulative Layout Shift                           0.1 or less

  First-load JavaScript on an article page,         About 100 KB gzipped or less
  excluding ads

  Metric                                           Target (mobile, 75th percentile)

  Lighthouse in CI (article page, mobile)          Performance 90+, Accessibility 95+, Best
                                                   Practices 95+, SEO 100


How to meet them:

       Self-host at most two font families with next/font , subset, with metric-matched
       fallbacks so fonts cause no layout shift.
       Every ad slot, embed and image reserves its space before it loads.
       Third-party embeds are click-to-load placeholders until the reader taps them.
       The AdSense script loads asynchronously after consent and never blocks rendering.
       Cache headers: public HTML cached at the CDN with stale-while-revalidate; media
       immutable for a year.
       Keep Worker CPU low: no Markdown parsing, image work or large JSON transforms
       during requests.


C3. Design system and UX
Direction. Credible, calm and typography-led: the look of a serious publication, not a blog
theme. Create an original identity; do not imitate any existing news brand's logo, layout or
colors.

       Type: a sturdy open-license serif for headlines (for example Source Serif 4 or
       Newsreader) and a clean sans for interface, labels and navigation (for example Inter or
       IBM Plex Sans). Article body at 18–20 px with 1.6 line height, in a column of 65–75
       characters.
       Color: near-black text on an off-white background; one brand accent used sparingly;
       red reserved for BREAKING and LIVE only. All text meets WCAG AA contrast in light
       and dark themes.
       Layout: mobile-first; a 12-column grid on desktop with a maximum width around 1280
       px; 4 px spacing scale; sticky compact header on scroll.
       Story cards: variants for lead, standard, compact and text-only. Order: label, headline,
       dek (larger cards), then time and byline. Each card has one link target with a generous
       tap area.
       Components: header, section navigation, edition switcher, breaking banner, story
       cards, section block, river list, LIVE badge, content-type labels, byline, figure with
       caption and credit, pull quote, fact box, key points, sources box, corrections box,
       share bar, bookmark toggle, newsletter form, pagination, accessible modal, toast,
       tabs, skeleton loaders, empty and error states, footer.

       Reading comfort: no pop-ups on the first page view; no autoplaying video with sound;
       a subtle reading-progress bar on articles; newsletter prompts inline at the end of
       stories, not over them.
       Touch: targets at least 44×44 px; no horizontal page scrolling; safe-area padding on
       phones.
       Admin: dense, clean dashboard built with shadcn/ui; keyboard shortcuts in the editor
       (save, preview, publish); consistent status colors.
       Style guide: a dev-only, noindex /styleguide route showing every token and
       component in both themes.

In the design phase, propose two or three visual directions as rendered pages and let me
choose one before building the full component set.


C4. Accessibility (WCAG 2.2 AA)
       Semantic landmarks, a skip link, one h1 per page and a logical heading order.
       Full keyboard operation of menus, dialogs and the editor, with visible focus.
       Alt text required on every image; decorative images marked as such.
       New live-blog updates announced politely to screen readers, without stealing focus.
       Forms with visible labels and clear, linked error messages.
        prefers-reduced-motion respected.

       Automated axe checks in CI on key pages, plus an Accessibility statement page.


Part D: Ads, privacy, security, content rules

D1. Google AdSense and revenue
Ads are a module behind a switch. ADS_ENABLED stays off until AdSense approves the
site. With ads off, the site must look and work exactly the same, with no empty gaps.

       Verification and ads.txt: support the AdSense verification meta tag ( google-
       adsense-account ) from settings. Serve /ads.txt from settings, e.g. google.com,
       pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0 .
       Consent: use Google's consent tool from AdSense "Privacy & messaging" for EEA, UK
       and Swiss users and for US-state privacy messages. Load ad and analytics tags only as
       that tool allows. Implement Google Consent Mode v2 defaults for GA4 ( ad_storage ,
        ad_user_data , ad_personalization , analytics_storage ), denied by default in
       regions that require consent. Add a "Privacy choices" footer link that reopens the
       consent message. Check Google's current documentation for how the tool passes
       signals to tags.

       Script loading: load adsbygoogle.js once, asynchronously, never blocking
       rendering.
        <AdSlot> component: takes a slot key; reserves a fixed minimum height per
       breakpoint so nothing shifts; shows a small "Advertisement" label; renders only when
       within about 200 px of the viewport; collapses cleanly when unfilled.
       Placements (manual, not Auto ads by default):
              Article, desktop: one slot below the header, a sticky sidebar slot, in-article after
              paragraph 3 and then every 6 paragraphs (maximum 3), one at the end of the
              article.
              Article, mobile: in-article after paragraph 3 and then every 6 paragraphs
              (maximum 3), one at the end. Nothing above the headline.
              Homepage and sections: between content blocks, maximum 4.
              Auto ads stay a setting, off by default. Test Core Web Vitals before turning them
              on.
       No ads on: admin, account, legal and policy pages, 404 pages, search results, and any
       article where an editor turns ads off (for example coverage of tragedies). Ads never
       sit next to navigation or buttons, where they invite accidental clicks.
       Policy guardrails: no wording that encourages clicks; ads never in pop-ups; ad code
       never modified; keep mobile ad density under 30% of page height (Better Ads
       Standards); log ad-slot settings changes in the audit log.
       Sponsored content: its own content type with a clear "Sponsored" label,
        rel="sponsored" on paid links, excluded from the News sitemap and from "Most
       read".
       Later (designed now, off): reader donations and memberships through a
        PaymentProvider interface (provider choice depends on the country where the
       business is registered), premium entitlements, newsletter sponsorships.


D2. Privacy and legal pages
       Write first drafts of the Privacy Policy, Cookie Policy, Terms, Copyright and DMCA
       page, and Accessibility statement. Each draft starts with a visible notice: "Draft: must
       be reviewed by a lawyer before launch."
       The Privacy Policy names every processor and its purpose: Google AdSense and its ad
       partners, GA4, Cloudflare, Neon, Resend, and Sentry if used. It covers cookies,
       retention periods, reader rights, and contact details.
       Data minimization: hash IP addresses in the audit log; store no raw reader IPs; keep
       sessions 30 days, reading history 90 days and contact messages 1 year; delete
       accounts fully 30 days after the request.

       Readers can download their data as JSON and delete their account from their
       settings.
       Email: double opt-in; one-click unsubscribe with List-Unsubscribe headers; the
       postal address in every marketing email.
       The Terms state a minimum age. The site is not directed at children.
       Document every cookie and local-storage key in the Cookie Policy.


D3. Security
       Accounts: Better Auth with HttpOnly, Secure, SameSite=Lax cookies and session
       rotation on login. Two-factor required for every staff account, enforced on the server.
       Passwords of at least 12 characters, checked against known breached passwords (k-
       anonymity range lookup). Rate limits and Turnstile on sign-up, login, password reset
       and email-sending endpoints.
       Authorization: requirePermission on every mutation; ownership checks on every
       reader resource (a reader can only see their own bookmarks); tests that try forbidden
       actions.
       Input and output: Zod on all inputs; Drizzle parameterized queries only, with no raw
       SQL built from input; article HTML sanitized with an allowlist at save time;
        dangerouslySetInnerHTML used only for that sanitized HTML and for JSON-LD.
       CSRF: rely on Next.js's built-in origin checks for Server Actions; check Origin in
       cookie-authenticated Route Handlers.
       Headers: HSTS; X-Content-Type-Options: nosniff ; Referrer-Policy: strict-
       origin-when-cross-origin ; a minimal Permissions-Policy ; frame-ancestors
       'self' . Nonce-based CSP forces dynamic rendering in Next.js, so: strict nonce CSP
       on admin and account routes; on cached public pages, an allowlist CSP for AdSense,
       Google and embed domains, started in report-only mode and tightened before
       launch.
       Uploads: presigned URLs limited by content type and maximum size (images 15 MB);
       object keys generated by the server; file type re-checked from the file's first bytes
       after upload; SVG uploads blocked; location metadata stripped before upload to
       protect sources.
       Secrets: Wrangler secrets and environment variables only; R2 tokens scoped to one
       bucket; documented rotation.
       Admin hardening: noindex , no caching, short session timeout, optional Cloudflare
       Access in front of /admin .
       Audit: every admin and editorial mutation writes to audit_log .

       Backups: rely on Neon's restore window for your plan, plus a nightly pg_dump from
       GitHub Actions to a private R2 bucket, kept 30 days. Rehearse a restore before launch
       and monthly after.
       Dependencies: Dependabot or Renovate; patch Next.js and React security releases
       within days.
       Edge protection: all traffic through Cloudflare's proxy with managed WAF rules;
       caching absorbs traffic spikes.
       Monitoring: error alerts, uptime checks on the homepage and an article page, and an
       email alert when Neon or Resend usage passes 80% of its allowance.


D4. Content and AI rules (enforced in code)
       No automated publishing of outside content. Never build RSS-to-article, scrape-and-
       rewrite or AI auto-posting pipelines. Google's spam policies target mass-produced,
       low-value content, and AdSense does not allow ads on scraped or copyrighted
       content.
       Provenance: every published story has at least one source record or the "original
       reporting" flag. Licensed wire content needs a licence record; when the licence
       expires, the content hides automatically and an admin is alerted.
       Labels: news, analysis, opinion, explainer, official statement and sponsored are always
       visibly labelled.
       Quotes: a quote block links to a source record or carries the author's confirmation
       that it comes from their own reporting.
       AI (Phase 12, behind AI_ENABLED , through AIProvider ): allowed only for
       suggestions: headlines, SEO descriptions, tags and topics, summaries of our own
       stories, alt-text drafts, grammar and style, duplicate detection. AI writes only to
       suggestion fields; a person accepts or rejects each one. Log the model, prompt
       version, input, output, who accepted and when. No AI service account has publish
       permission. No AI-generated images in news content. The AI use policy page explains
       all this to readers.


Part E: Build phases, testing, deployment
Work through these phases in order, one per request. Each phase ends only when its
"Done when" list passes, CI is green, and PROGRESS.md is updated.

Phase 0 — Setup and checks

       Ask me for any missing A0 values.

       Check the current stable versions of Next.js, @opennextjs/cloudflare , Wrangler,
       Drizzle, Better Auth and Tailwind. Report what the OpenNext adapter supports:
        proxy.ts , Cache Components and use cache , on-demand revalidation, image
       handling. Propose any adjustments to A5 before building.
       Create the project as the OpenNext Cloudflare docs describe: pnpm, TypeScript
       strict, ESLint, Prettier, Tailwind v4, Vitest, Playwright.
       Add Zod-validated environment variables, .env.example , .dev.vars.example ,
        CLAUDE.md and PROGRESS.md .
       Add GitHub Actions CI: typecheck, lint, unit tests, build, and a compressed-bundle-
       size report.
       Write my manual setup list: Cloudflare account; R2 buckets for public media, backups
       (private) and the Next.js cache; Neon project with development, preview and
       production branches; Resend domain; Turnstile keys; Images transformations turned
       on for the domain's Cloudflare zone.

Done when: the dev server shows a placeholder page; the app runs locally under
Wrangler; a deploy to a workers.dev staging URL works; CI is green; the bundle size is
reported.

Phase 1 — Database, authentication, permissions

       Drizzle with Neon; all launch tables from B1; migrations.
       Seed script: permissions, roles, sections, all countries and regions, editions, and the
       Super Admin from environment variables. The Super Admin must change the
       password and set up two-factor at first sign-in.
       Better Auth: email and password, verification and reset emails through Resend, two-
       factor for staff, Turnstile on forms, rate limits.
        requirePermission , the audit-log helper, and a protected /admin shell.

Done when: the Super Admin signs in with two-factor; a reader account cannot reach any
admin page or admin action (tested on the server); permission tests pass for every role;
migrations apply cleanly to a fresh Neon branch.

Phase 2 — Design system

       2a: propose two or three visual directions (C3) as rendered sample pages: homepage,
       article, mobile article. Stop and wait for my choice.
       2b: build tokens, fonts, light and dark themes, header, footer, navigation, every
       component in C3, and /styleguide .

Done when: /styleguide shows every component in both themes; axe reports no
serious or critical issues; fonts cause no layout shift.

Phase 3 — Media library and CMS core

       R2 presigned uploads; media library; required alt text, credit and licence; client-side
       resizing and location-data stripping; licence-expiry checks; the custom image loader.
       Managers for taxonomy, authors and sources.
       Tiptap editor with all B3 blocks, side panel, SEO panel, autosave, versions with diff and
       restore, edit lock, pre-publish checklist, workflow state machine, corrections, preview
       links, duplicate warning.
       Save-time sanitizer and precomputed fields (A5, rule 5).

Done when: I can write, illustrate, source, schedule and publish a story; any version
restores; invalid workflow transitions are rejected; sanitizer tests strip known XSS
payloads; an uploaded image is served at all four widths through /cdn-cgi/image/ .

Phase 4 — Public pages and caching

       Article page (B2) complete; section, topic, country, region, author and latest pages;
       both edition homepages; homepage curation; short links; redirects; 404 and
       withdrawn pages.
       All caching rules from A5; tag revalidation on publish; the 5-minute Cron Trigger.

Done when: a test proves that viewing a cached article runs zero database queries; a
published change appears on the article and homepage within 60 seconds; a scheduled
story appears within 5 minutes of its time; embargo tests pass; the article page meets C2
budgets in Lighthouse CI.

Phase 5 — SEO layer

       Metadata, JSON-LD, sitemaps including the News sitemap, RSS feeds, robots.txt ,
       IndexNow, verification tags (all from C1).
       Social images are 1200×630 crops of the featured image made by Cloudflare
       transformations. No runtime image generation, which would bloat the Worker.
       Redirect manager in the admin.

Done when: structured-data builders have unit tests; sitemaps and feeds pass XML
validation tests; the News sitemap holds only the last 48 hours; noindex rules are tested;
you give me a list of URLs to check in Google's Rich Results Test.

Phase 6 — Search and discovery

       Search page and /api/v1/search with filters, highlighted snippets and suggestions;
       popular queries cached for 5 minutes; rate limiting.
       Related stories precomputed at save time from shared topics, section and recency.

       "Most read" from the GA4 Data API through a Cron Trigger every 15 minutes, falling
       back to Editor's Picks.
       Edition switcher and the dismissible edition suggestion.

Done when: with 10,000 demo stories loaded on a development branch, filtered searches
return relevant results quickly; search pages are noindex; "Most read" refreshes without
any per-view database writes.

Phase 7 — Live coverage and breaking news

       Live console, public live page, cached polling endpoint, LiveBlogPosting data.
       Breaking banner with expiry, breaking flag, the fast-path publish with automatic
       review.

Done when: a new update reaches readers within 60 seconds without the page jumping;
screen readers announce it politely; the polling endpoint's cache headers are verified; the
banner appears and expires on schedule.

Phase 8 — Reader accounts, newsletters, alerts

       Account pages, bookmarks, follows, opt-in history, preferences, data export, account
       deletion.
       Newsletter lists, double opt-in, preference center, Daily Briefing builder, an email
       queue that respects the daily limit, Resend webhooks.
       Web Push with VAPID keys and a service worker; topic and breaking alerts; web app
       manifest and offline page.

Done when: an end-to-end test covers sign-up, verification, bookmark, follow, a test push
alert and one-click unsubscribe; the export contains all of a reader's data; deletion
removes it; the queue never exceeds the daily email limit.

Phase 9 — Ads, consent, analytics

        <AdSlot> , placements, ads.txt , verification tag, ad settings screen, per-article ad
       switch (D1).
       Google's consent tool and Consent Mode v2; consent-aware GA4; admin analytics
       page from the GA4 Data API.

Done when: with ads off there are no ad requests and no empty gaps; with ads on (test
IDs) layout shift stays within C2 budgets; analytics stay off until consent in regions that
require it; excluded pages show no ad slots.

Phase 10 — Trust pages, hardening, audits

       Policy and legal page drafts (D2), public corrections log, masthead, links from
        NewsMediaOrganization data.
       Security headers and CSP (D3); rate-limit review; the nightly backup workflow; a
       written restore rehearsal.
       Full accessibility, performance and dependency audits, with fixes.

Done when: CSP runs in report-only with no violations on key pages, then switches to
enforced; axe shows no serious or critical issues; homepage, section and article pages
meet C2 budgets; one restore from backup has succeeded and is documented.

Phase 11 — Production launch

       Custom domain, apex canonical with www redirect, SSL Full (strict), HSTS, WAF rules,
       Workers Paid, production Neon branch, R2 media custom domain, Cron Triggers,
       secrets, monitoring and alerts.
       Remove all demo content from production and confirm none is indexed.
       Write docs/RUNBOOK.md : deploy, roll back, restore, rotate secrets, respond to a
       security incident, handle a correction or legal takedown.

Done when: smoke tests pass against production; the sitemap index is reachable; no
demo content exists in production; a rollback has been tested; the first nightly backup has
run.

Phase 12 — Optional: AI assistance and future modules

        AIProvider and the suggestion features in D4, off by default.
       Skeletons for PaymentProvider and entitlements, switched off.

Done when: no code path lets AI publish (tested); every suggestion is logged; turning the
flags off removes all AI and payment UI.


Testing standards (all phases)
       Unit: permissions, workflow transitions, sanitizer, slugs and redirects, embargo
       filtering, cache-tag selection, structured-data builders, ad-slot placement rules.
       End-to-end (Playwright): publish a story, read it as a visitor, search, live updates,
       reader sign-up journey, newsletter opt-in and unsubscribe.
       Accessibility: axe on homepage, article, section, search, sign-in and the admin editor.
       Performance: Lighthouse CI budgets from C2 on homepage, article and section
       pages.

       API: document /api/v1 in an OpenAPI file generated from the Zod schemas, with
       contract tests.


PROGRESS.md format

   # Progress
   Current phase: N — name
   ## Done
   ## Decisions (with reasons)
   ## Library versions in use
   ## Bundle size (compressed): X MB of 3 MB free / 10 MB paid
   ## Known issues
   ## Manual steps for the owner
   ## Next


Start with Phase 0 now.
```
