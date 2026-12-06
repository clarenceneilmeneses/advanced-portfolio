-- =============================================================
-- Tech stack + Malaya case study refresh, 2026-12-06
--   Stack: adds what the recent work actually runs on (Three.js, Leaflet,
--   GitHub Actions, Bun, Vercel, Google Search Console) and a new
--   "APIs & Integrations" group: Claude API, Xendit, Airbnb iCal sync,
--   Meta Business Suite, Messenger, Facebook Pages, Meta Ads + CAPI, Resend.
--   Malaya: 13 villas (was 10), 20+ staff (was 18), 230+ pull requests
--   (was 150), plus the Messenger inbox, lead tabs, finance audit, guest
--   checkout + Meta Conversions API and the poster studio.
--   The project page tech chips list every integration too. New Malaya
--   pictures (cover, guest site, About map) ship with the code.
--   Recent Projects: "Malaya OBS" is now "Malaya Villas"; Malaya, PapaFix
--   Mobile and Motion films get film loops for the preview card; Motion
--   films shows the new Malaya Villas film.
--   Run AFTER the matching code is live (the new logos ship with it).
-- Safe to run again: the stack and Malaya's blocks are replaced, not appended.
-- Then: node scripts/export-fallback.mjs
-- =============================================================
begin;

-- ---------- Tech stack ----------
delete from tech_stack;
insert into tech_stack (category, name, featured, sort_order) values
  ($$Backend & Databases$$, $$PostgreSQL$$, true, 1),
  ($$Backend & Databases$$, $$Supabase$$, true, 2),
  ($$Backend & Databases$$, $$PHP$$, true, 3),
  ($$Backend & Databases$$, $$MySQL$$, true, 4),
  ($$Backend & Databases$$, $$REST APIs$$, true, 5),
  ($$Backend & Databases$$, $$Python$$, true, 6),
  ($$Frontend$$, $$React$$, true, 7),
  ($$Frontend$$, $$TypeScript$$, true, 8),
  ($$Frontend$$, $$Next.js$$, true, 9),
  ($$Frontend$$, $$React Native$$, true, 10),
  ($$Frontend$$, $$Expo$$, true, 11),
  ($$Frontend$$, $$TanStack Start$$, true, 12),
  ($$Frontend$$, $$Tailwind CSS$$, true, 13),
  ($$Frontend$$, $$Three.js$$, true, 14),
  ($$Frontend$$, $$Leaflet$$, true, 15),
  ($$Frontend$$, $$JavaScript$$, true, 16),
  ($$Frontend$$, $$HTML5$$, true, 17),
  ($$Frontend$$, $$CSS3$$, true, 18),
  ($$Frontend$$, $$Shopify (Liquid)$$, true, 19),
  ($$APIs & Integrations$$, $$Claude API$$, true, 20),
  ($$APIs & Integrations$$, $$Xendit$$, true, 21),
  ($$APIs & Integrations$$, $$Airbnb iCal Sync$$, true, 22),
  ($$APIs & Integrations$$, $$Meta Business Suite$$, true, 23),
  ($$APIs & Integrations$$, $$Messenger Platform$$, true, 24),
  ($$APIs & Integrations$$, $$Facebook Pages API$$, true, 25),
  ($$APIs & Integrations$$, $$Meta Ads & Conversions API$$, true, 26),
  ($$APIs & Integrations$$, $$Resend$$, true, 27),
  ($$Data & Analytics$$, $$Power BI$$, true, 28),
  ($$Data & Analytics$$, $$SQL$$, true, 29),
  ($$Data & Analytics$$, $$Microsoft Excel$$, true, 30),
  ($$Data & Analytics$$, $$Google Analytics$$, true, 31),
  ($$Data & Analytics$$, $$Google Ads$$, true, 32),
  ($$Data & Analytics$$, $$Google Search Console$$, true, 33),
  ($$Data & Analytics$$, $$GIS Mapping$$, true, 34),
  ($$Design & Motion$$, $$Figma$$, true, 35),
  ($$Design & Motion$$, $$Remotion$$, true, 36),
  ($$QA & Tools$$, $$Git/GitHub$$, true, 37),
  ($$QA & Tools$$, $$GitHub Actions$$, true, 38),
  ($$QA & Tools$$, $$Vite$$, true, 39),
  ($$QA & Tools$$, $$Vitest$$, true, 40),
  ($$QA & Tools$$, $$Bun$$, true, 41),
  ($$QA & Tools$$, $$Vercel$$, true, 42),
  ($$QA & Tools$$, $$UAT & System Testing$$, true, 43),
  ($$QA & Tools$$, $$Claude Code$$, true, 44);

-- ---------- Malaya: card, stat ----------
update projects set
  description = $$The booking site and staff back office a thirteen-villa rental business runs on: bookings, Xendit payments, Airbnb calendar sync, one inbox for nine Facebook Pages, finance and owner P&L. It replaced the owner's spreadsheets on October 1.$$,
  tech = $$React 19, TypeScript, TanStack Start, TanStack Router, Vite, Tailwind CSS 4, Supabase, PostgreSQL, Row Level Security, Xendit, Airbnb iCal Sync, Meta Business Suite, Messenger Platform, Facebook Pages API, Meta Marketing API, Meta Pixel, Meta Conversions API, Claude API, Resend, Google Search Console, Recharts, Three.js, Vercel$$
where slug = $$malaya-obs$$;

update stats set value = $$13$$ where label = $$villas run on the booking system I built$$;

-- ---------- Malaya: case study ----------
delete from project_blocks where project_id = (select id from projects where slug = $$malaya-obs$$);
insert into project_blocks (project_id, kind, text, image_url, caption, sort_order)
select p.id, b.kind, b.text, b.image_url, b.caption, b.ord
  from projects p,
  (values
    (1, $$text$$, $$Malaya Villas rents out thirteen private villas across Batangas, Cavite, Tagaytay and Tarlac, and until this year the business ran on spreadsheets and Messenger threads. In August 2026 I took on Malaya OBS as its developer. What I was handed was a click-through prototype: no database, no login, no public site, and every number invented in the browser. The job was to turn it into the system the company actually runs on.$$, $$$$, $$$$),
    (2, $$image$$, $$$$, $$/work/malaya/cover.webp$$, $$Malaya Villas' booking site, on a laptop and a phone.$$),
    (3, $$heading$$, $$What I built$$, $$$$, $$$$),
    (4, $$text$$, $$A booking website for guests and a back office for staff, on one Supabase Postgres database with row-level security per role. A guest picks dates and pays on the public site; the stay blocks the calendar, the payment lands in Finance, and staff see the next step on the booking page. Around that loop sit the calendar and pricing, one inbox for website chat and Facebook Messenger, maintenance, team roles, and a single Reports tab for every number the owner asks about.$$, $$$$, $$$$),
    (5, $$image$$, $$$$, $$/work/malaya/guest-site.webp$$, $$The guest side: one search across every villa, a page for each villa, and booking with online payment.$$),
    (6, $$heading$$, $$Going live$$, $$$$, $$$$),
    (7, $$text$$, $$On October 1 the system replaced the owner's spreadsheets as the record for every villa: ten at the time, thirteen now. Before the switch I imported each villa's booking and cash-flow workbook and reconciled it line by line, and every month since is crosschecked against the sheets, ending in a to-do list for the staff. Guests pay through Xendit checkout, and the villa calendars sync with Airbnb, so nothing gets double-booked. Nearly six hundred bookings have gone through it since.$$, $$$$, $$$$),
    (8, $$heading$$, $$A database that refuses to be wrong$$, $$$$, $$$$),
    (9, $$text$$, $$Business rules live in constraints, not just TypeScript. Money is numeric, stay dates are calendar dates so Manila bookings never drift a day on a UTC server, and a GiST exclusion constraint makes a double booking physically impossible. A trigger on every table writes an audit log, so every change shows up as a plain sentence: who did what to which booking.$$, $$$$, $$$$),
    (10, $$heading$$, $$Security in the database, not the sidebar$$, $$$$, $$$$),
    (11, $$text$$, $$Staff, owners and guests share the same tables. The sidebar hides tabs and screens refuse actions, but only Postgres policies are the real boundary: a caretaker cannot read the P&L even by calling the API directly. When the owner asked for custom roles, roles became data, so policies check has_permission() instead of naming a role, and staff can be scoped to only the villas they are assigned.$$, $$$$, $$$$),
    (12, $$heading$$, $$Finance built to the owner's own workbooks$$, $$$$, $$$$),
    (13, $$text$$, $$The owner's spreadsheets outranked the spec for Finance, so the module was built to match them cell by cell: per-villa monthly P&L, owner earnings and cash position, with breakdowns that drill down to each receipt. The importers were ported from Python to TypeScript line for line, with a verifier that had to print IDENTICAL before either changed. Payments and expenses only count once a person has verified them, and a nightly audit checks every payment against the ledger and Xendit's own records, so the finance team starts the day with a list of what doesn't match.$$, $$$$, $$$$),
    (14, $$heading$$, $$Every conversation in one inbox$$, $$$$, $$$$),
    (15, $$text$$, $$Most bookings start as a Facebook message, so the Messenger threads of all nine of the company's Pages land in the same inbox as the website chat, and each CSR sees only the villas they handle. Every thread is sorted into lead tabs: a guest who names a date is marked Qualified, with a chip that says whether the calendar is actually free, and threads where the guest is waiting on us rise to the top. Management sees each CSR's reply speed during their shift, and a team chat opens every morning at eight with the day's open nights, priorities and follow-ups.$$, $$$$, $$$$),
    (16, $$heading$$, $$Designed for the people using it$$, $$$$, $$$$),
    (17, $$text$$, $$More than twenty staff use it every day. When some of them missed that an action was a button at all, I gave the interface a small, strict vocabulary: brown for the main step, green to confirm, red to remove, white for everything safe, every clickable word underlined, and a confirmation that names the guest, the amount and the booking code before any one-click approval. Depth comes from shades instead of lines, and related controls sit together in rounded pills. This portfolio follows the same rules, and so do the PapaFix mobile apps I redesigned afterwards.$$, $$$$, $$$$),
    (18, $$heading$$, $$Maya, the assistant$$, $$$$, $$$$),
    (19, $$text$$, $$Maya is the system's built-in assistant: a small 3D sparrow in a mustard scarf, with a pose for every moment in the app. In the back office she is a real Claude call over the figures already on screen, and she is never allowed to query the database or calculate a number herself, so she can never disagree with the Finance tab. The same rule runs through her other jobs: she sorts the inbox into lead tabs, writes up the finance audit and drafts a poster a day from the villas' real photos for the owner to approve before it posts to the Facebook Pages at seven, but every number she mentions was computed in code first. Everywhere else she is a picture: she sits in the top bar, flies over to open the chat, and fills every empty state on the site, guest side included.$$, $$$$, $$$$),
    (20, $$image$$, $$$$, $$/work/malaya/maya-poses.webp$$, $$Maya's poses, each tied to a moment in the app.$$),
    (21, $$heading$$, $$A map on the About page$$, $$$$, $$$$),
    (22, $$text$$, $$The About page draws Cavite and Taal Lake from public PSA and OpenStreetMap shapes, puts a pin on every live villa, and traces a route between them as you scroll.$$, $$$$, $$$$),
    (23, $$image$$, $$$$, $$/work/malaya/about-map.webp$$, $$The About page map.$$),
    (24, $$heading$$, $$Since the switch-over$$, $$$$, $$$$),
    (25, $$text$$, $$The system has kept growing with the business. The owner gets a report by email every night. Xendit's fees are reconciled against the gateway's own records. The P&L was rebuilt around one date rule, with a break-even per villa and a forecast. Guests can now book without making an account. Ad spend and results sync from Meta Ads every hour, and every paid booking goes back to Meta through the Pixel and the Conversions API, so Reports can set what each ad cost against the bookings it actually brought in. Reports gathers analytics, lead funnels, CSR performance and a PDF report builder in one place. Investors sign in to see only their own branch, and affiliates earn five percent of the bookings they bring.$$, $$$$, $$$$),
    (26, $$heading$$, $$How I worked$$, $$$$, $$$$),
    (27, $$text$$, $$Every change ships through a pull request the owner reviews, more than 230 so far, each with a test checklist that says who checks what, and I recorded a training video for the staff. Type-checking and tests run on every pull request before it can merge. This is the project where I learned to own a system a business depends on: reading a spec closely enough to find its contradictions, asking the questions only the owner can answer, and refusing to invent a number. It is ongoing.$$, $$$$, $$$$)
  ) as b(ord, kind, text, image_url, caption)
 where p.slug = $$malaya-obs$$;

-- ---------- Recent Projects: Malaya Villas, film loops, the new Malaya film ----------
update projects set title = $$Malaya Villas — Villa Operations & Business System$$ where slug = $$malaya-obs$$;
update project_blocks set text = replace(text, $$I took on Malaya OBS as its developer$$, $$I took on its system, Malaya OBS, as the developer$$)
 where project_id = (select id from projects where slug = $$malaya-obs$$);
-- The preview card plays these 16:10 loops (they ship with the site).
update projects set preview_video_url = $$/work/malaya/preview.mp4$$ where slug = $$malaya-obs$$;
update projects set preview_video_url = $$/work/papafix/preview.mp4$$ where slug = $$papafix-mobile$$;
update projects set preview_video_url = $$/work/films/preview.mp4$$ where slug = $$motion-films$$;
-- Motion films: the new Malaya Villas film.
update project_blocks set image_url = $$/work/films/malaya-features-v2.mp4$$, caption = $$Malaya Villas guest features, one minute.$$
 where project_id = (select id from projects where slug = $$motion-films$$) and kind = $$video$$ and image_url like $$%malaya-features%$$;
update project_blocks set text = $$Made for the villa business whose booking system I build. It walks the guest's side one feature per beat: thirteen villas in four provinces, a search that finds one in a few taps, the total before booking, paying the way they already do, the trip in one place and a real team one chat away, in the brand's own type and colours.$$
 where project_id = (select id from projects where slug = $$motion-films$$) and kind = $$text$$ and text like $$Made for the villa business%$$;

commit;
