-- =============================================================
-- Adds the Ritrato ni Max project + case study, 2026-12-27
--   Fourth in Recent Projects, after the two PapaFix entries.
--   "projects shipped" goes from 9 to 10.
--   Run AFTER the matching code is live (the pictures ship with it).
-- Safe to run again: the project is updated and its story replaced.
-- Then: node scripts/export-fallback.mjs
-- =============================================================
begin;

-- Make room, only the first time.
update projects set sort_order = sort_order + 1
 where sort_order >= 3
   and not exists (select 1 from projects where slug = $$ritrato-ni-max$$);

insert into projects (title, description, url, display_url, featured, slug, cover_image_url, tech, published, logo_url, preview_video_url, sort_order)
values ($$Ritrato ni Max — Photography Portfolio & CMS$$,
        $$A scroll-driven portfolio for a commercial photographer, with an admin where he changes the photos, text and layout himself.$$,
        $$https://ritratonimax.com$$,
        $$ritratonimax.com$$,
        true,
        $$ritrato-ni-max$$,
        $$/work/ritrato/cover.webp$$,
        $$TypeScript, Vite, GSAP, Lenis, React 19, Supabase, PostgreSQL, Row Level Security, Vercel, Google Search Console$$,
        true,
        $$/logos/ritrato.svg$$,
        $$/work/ritrato/preview-silent.mp4$$, 3)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  url = excluded.url,
  display_url = excluded.display_url,
  featured = excluded.featured,
  cover_image_url = excluded.cover_image_url,
  tech = excluded.tech,
  published = excluded.published,
  logo_url = excluded.logo_url,
  preview_video_url = excluded.preview_video_url;

delete from project_blocks where project_id = (select id from projects where slug = $$ritrato-ni-max$$);
insert into project_blocks (project_id, kind, text, image_url, caption, sort_order)
select p.id, b.kind, b.text, b.image_url, b.caption, b.ord
  from projects p cross join (values
    (1, $$text$$, $$Ritrato ni Max is the work of Maximilian Hans Briones, a commercial photographer in the Philippines who shoots portraits, graduations, weddings and food. His portfolio was a PDF deck. In December 2026 I turned it into a website that keeps the deck's look, black with white Poppins, and an admin so he can run it without me.$$, $$$$, $$$$),
    (2, $$image$$, $$$$, $$/work/ritrato/cover.webp$$, $$The opening: his logo, with his own prints scattered around it.$$),
    (3, $$heading$$, $$The logo is the shutter$$, $$$$, $$$$),
    (4, $$text$$, $$The o in his logo is a camera aperture, so the site is built around it. It spins while the page loads. As you scroll, it grows until its blades fill the screen, then opens on his portrait and the words "Who am I?". The blades are drawn on a canvas that lines up with the logo's own aperture, so the logo itself seems to open.$$, $$$$, $$$$),
    (5, $$heading$$, $$Four albums, one row$$, $$$$, $$$$),
    (6, $$text$$, $$The first version showed every gallery one after another, and visitors had to scroll past all of them. Max asked for something shorter. Now there is one row of covers for portraits, graduations, weddings and food, and tapping one opens its album. Each album has its own link, so he can send a couple straight to the weddings.$$, $$$$, $$$$),
    (7, $$image$$, $$$$, $$/work/ritrato/phone.webp$$, $$On a phone: the opening, the row of covers and the weddings album.$$),
    (8, $$heading$$, $$An admin he can use alone$$, $$$$, $$$$),
    (9, $$text$$, $$Max can edit every section, add new ones, hide them and drag them into order. He uploads photos, arranges them by dragging with a live preview, picks each album's cover and sets how it is cropped. Uploads are shrunk in the browser before they are stored, and brand logos are trimmed and turned white so they match. Changes are live on the next page load. Database policies decide who can write, and if the database can't be reached the site shows a built-in copy instead of a blank page.$$, $$$$, $$$$),
    (10, $$heading$$, $$Smooth on a phone$$, $$$$, $$$$),
    (11, $$text$$, $$Testing on an iPhone found the first animations jumping. I replaced the scripted pinning with the browser's own sticky positioning, dropped blurs and filters on phones, let the covers swipe natively and gave every photo a lighter copy for small screens.$$, $$$$, $$$$),
    (12, $$heading$$, $$Found on Google$$, $$$$, $$$$),
    (13, $$text$$, $$The site went live on Max's own domain on December 25, 2026. I set up the page details, share preview, business information and sitemap, then verified it in Google Search Console. Google had the homepage indexed within a day.$$, $$$$, $$$$),
    (14, $$heading$$, $$How I worked$$, $$$$, $$$$),
    (15, $$text$$, $$Max reviewed the live site and sent notes, and I worked through them in rounds: a brands section, his equipment list, 46 photos he picked himself, and the albums. When a tidy grid replaced the scattered prints in the opening, he preferred the scatter, so it went back.$$, $$$$, $$$$)
  ) as b(ord, kind, text, image_url, caption)
 where p.slug = $$ritrato-ni-max$$;

update stats set value = $$10$$ where label = $$projects shipped$$ and value = $$9$$;

commit;

-- Check: Ritrato ni Max should be at 3, with 15 blocks.
select p.sort_order, p.title, (select count(*) from project_blocks b where b.project_id = p.id) as blocks
  from projects p order by p.sort_order;
