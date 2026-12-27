-- =============================================================
-- PapaFix: new videos for the apps and the admin panel, 2026-12-27
--   Mobile: new card loop + a 48-second walkthrough film.
--   Admin:  first card loop, a 38-second film, new cover, and the June
--           screenshots replaced (all sample data).
--   Films:  the October PapaFix reel replaced with the December film.
--   Run AFTER the matching code is live (the files ship with it).
-- Safe to run again.
-- Then: node scripts/export-fallback.mjs
-- =============================================================
begin;

-- Card loops and covers.
update projects set preview_video_url = $$/work/papafix/apps-preview-silent.mp4$$ where slug = $$papafix-mobile$$;
update projects set preview_video_url = $$/work/papafix/admin-preview-silent.mp4$$,
                    cover_image_url = $$/work/papafix/web-cover-2.webp$$ where slug = $$papafix-admin$$;
update projects set preview_video_url = $$/work/films/preview-2.mp4$$,
                    cover_image_url = $$/work/films/cover-2.webp$$ where slug = $$motion-films$$;
update project_blocks set image_url = $$/work/papafix/web-cover-2.webp$$ where image_url = $$/work/papafix/web-cover.webp$$;
update project_blocks set image_url = $$/work/films/cover-2.webp$$ where image_url = $$/work/films/cover.webp$$;

-- The apps film, right after the opening paragraph.
update project_blocks b set sort_order = b.sort_order + 1 from projects p
 where p.id = b.project_id and p.slug = $$papafix-mobile$$ and b.sort_order >= 2
   and not exists (select 1 from project_blocks x where x.image_url = $$/work/films/papafix-apps.mp4$$);
insert into project_blocks (project_id, kind, text, image_url, caption, sort_order)
select id, $$video$$, $$$$, $$/work/films/papafix-apps.mp4$$,
       $$One booking on both phones, 48 seconds. Real app screens running on sample data.$$, 2
  from projects where slug = $$papafix-mobile$$
   and not exists (select 1 from project_blocks where image_url = $$/work/films/papafix-apps.mp4$$);

-- The admin film, right after the opening paragraph.
update project_blocks b set sort_order = b.sort_order + 1 from projects p
 where p.id = b.project_id and p.slug = $$papafix-admin$$ and b.sort_order >= 2
   and not exists (select 1 from project_blocks x where x.image_url = $$/work/films/papafix-admin.mp4$$);
insert into project_blocks (project_id, kind, text, image_url, caption, sort_order)
select id, $$video$$, $$$$, $$/work/films/papafix-admin.mp4$$,
       $$The admin panel in 38 seconds, running on sample data.$$, 2
  from projects where slug = $$papafix-admin$$
   and not exists (select 1 from project_blocks where image_url = $$/work/films/papafix-admin.mp4$$);

-- Fresh screenshots in place of the June ones.
update project_blocks set image_url = $$/work/papafix/admin-bookings.webp$$,
  caption = $$Bookings that need someone, longest-waiting first. Each row says what is wrong and what to do. Sample data.$$
 where image_url like $$%1781685086690-screencapture%$$;
update project_blocks set image_url = $$/work/papafix/admin-map.webp$$,
  caption = $$The Live Map across Batangas: technicians, job sites and the routes between them. Sample data.$$
 where image_url like $$%1781685154894-screencapture%$$;
update project_blocks set image_url = $$/work/papafix/admin-analytics.webp$$,
  caption = $$Analytics: bookings by service, ratings, and technicians ranked. Clicking a bar filters the page. Sample data.$$
 where image_url like $$%1781685210658-screencapture%$$;
update project_blocks set image_url = $$/work/papafix/admin-audit.webp$$,
  caption = $$The audit trail, written by the database, never by the browser. Sample data.$$
 where image_url like $$%1781685276643-screencapture%$$;
update project_blocks set text = replace(text, $$beside the blue pins of active job sites$$, $$beside the purple pins of active job sites$$)
 where text like $$%beside the blue pins of active job sites%$$;

-- Motion films: the December film.
update project_blocks set image_url = $$/work/films/papafix-motion.mp4$$, caption = $$PapaFix motion film, 44 seconds.$$
 where image_url = $$/work/films/papafix-reel.mp4$$;
update project_blocks set text = $$PapaFix: motion film$$ where kind = $$heading$$ and text = $$PapaFix: product reel$$;
update project_blocks set text = $$A fast, shape-led film for the home-services app, made after its redesign. A search bar turns into the logo, buttons and status pills carry the story, and the phones show the new screens. The soundtrack is written in code and lands on the cuts.$$
 where text like $$A reel for the home-services app:%$$;

commit;

-- Check: 3 rows with the new loops, then 3 videos.
select slug, preview_video_url, cover_image_url from projects where slug in ($$papafix-mobile$$, $$papafix-admin$$, $$motion-films$$);
select p.slug, b.sort_order, b.image_url from project_blocks b join projects p on p.id = b.project_id where b.image_url like $$/work/films/papafix-%mp4$$;
