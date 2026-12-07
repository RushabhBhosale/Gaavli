## 2026-11-23 - Admin sign-in visual refresh

- Reworked `/login` to match the public landing design language: cream ground,
  a steel brand panel with saffron glow and farm imagery, Fraunces display type
  with Plus Jakarta Sans body, a saffron pill sign-in action and the shared
  field/error patterns. Email-or-mobile and password sign-in, remember me,
  forgot-password link, show-password toggle and the link back to the public
  site are unchanged.
- Removed the disabled "Sign in with OTP — Coming soon" placeholder so the form
  has no dead controls; OTP sign-in remains unimplemented.
- Responsive: two-column shell on desktop, compact brand lockup and a full-width
  form below 900px. Web typecheck and targeted ESLint passed; rendered layout,
  fonts, colours and console were checked in the dev browser. Screenshot capture
  was unavailable because the desktop window was not visible.

## 2026-12-04 - My Products for coordinator-sellers

- Accounts with both coordinator and seller capabilities keep the Manage tab
  and can now open My Products from More. When a refreshed session adds seller
  capability, the menu updates without signing out or closing the sheet.
  Coordinators who are not sellers do not get this item. The existing seller
  route, listing query, and server-side permissions are unchanged.

## 2026-11-20 - Admin provider type option management

- Added Provider Type Management before Master Management in the Service
  Providers sidebar. Super Admins can add Admin-only provider type options and
  edit translated labels, order and active status for built-in or custom types.
- Saved built-in label/order/status overrides are reflected in the Provider
  Profiles filter and built-in Master Management selector. Provider type values
  remain Admin-only; mobile registration and provider master group mappings are
  unchanged.
- The page now matches the other Admin list pages: debounced server-side search,
  status filter, sortable headers, shared table with mobile cards, and rows-per-
  page pagination. Add/Edit use the shared tinted form dialog, and the Add
  provider type / save buttons use the same `#B9520A` action colour as the
  category, village and provider master lists. `GET /v1/admin/provider-types`
  accepts optional `search`, `status`, `page`, `limit`, `sort` and `direction`
  and keeps returning every record when paging is omitted, so existing dropdown
  consumers are unaffected. Web typecheck, targeted ESLint and the web unit
  suite were run; two pre-existing `security.test.ts` village assertions still
  fail independently of this change.

## 2026-11-20 - Admin village list taluka filter

- Added a taluka filter immediately after District in Village Management. Taluka
  choices load from the selected district; changing or clearing District clears
  the Taluka selection. The selected filters apply to village listing and CSV
  download, and appear as removable filter chips.

## 2026-11-19 - Phone icon for products without a price

- Added a shared ProductPrice display: missing prices show a phone icon in
  the existing price slot, with a translated Contact seller for price
  accessibility label. Applied to Home, Marketplace (including past listings),
  search, My Listings, Product Details and seller offers. Home always uses
  the image's price badge; missing prices no longer add a separate body row.
- This display keeps existing product navigation and protected contact actions.
  Prices, price ranges, units and quantities keep their existing behaviour.
- Mobile TypeScript, targeted ESLint, 35 dashboard/locale tests and whitespace
  checks passed. Device rendering and phone interactions remain unverified.

## 2026-11-19 - Marketplace category label cleanup

- Removed numbers beneath Marketplace category icons. Labels show the first
  word on one line and remaining text on a second line, with tail truncation
  within each line so words never wrap into fragments. Two lines maximum;
  accessibility labels retain the full category name.
- Mobile TypeScript, targeted ESLint and whitespace checks passed. Device
  rendering remains unverified.

## 2026-11-19 - Subtle search accents and My Activities opening status

- Search results use white cards, neutral borders and dark names. Module
  colours remain on section headings, small icon backgrounds and marketplace
  prices/matched text instead of filling and outlining every result.
- Fixed the remaining Available label in Home's My Activities cards. The
  profile adapter now includes the provider's saved hours and owner-closed
  setting; active profiles show Open now / Closed and update as time passes
  or the app resumes. Unknown hours show no badge, and inactive profiles keep
  their separate Inactive label.
- Mobile TypeScript, targeted ESLint, all 115 mobile tests and whitespace
  checks passed. Tests cover hours, weekly closure, owner closure, inactive
  profiles and missing/legacy hours through the My Activities adapter.
  Device rendering and installed APK behaviour remain unverified.

## 2026-11-19 - Marketplace icons, provider status, shop categories and search colours

- Marketplace filters use the same 48pt circular category icons as Services,
  with selected states and existing product counts. Home service/transport
  cards show Open now / Closed from saved hours and the owner's closed switch;
  no status is shown for unknown hours. Home requests `v=2` for the closed flag.
- Shop forms and shop details separate Clothes, Footwear, Household and
  Hardware, with distinct suggestions and popular items. The service picker
  also offers separate Clothes / Tailoring and Footwear entries using existing
  seeded master codes. Shop search maps catalogue products to these shop
  categories; listing/Product Master groups are unchanged. No database migration
  was run; existing selected items restore split categories when editing.
- Shop add/edit hide Home Delivery and the legacy Products / Items Available
  input. Saved values and API compatibility remain intact.
- Global search result cards and section headings use green for Marketplace,
  purple for Services (including shops) and teal for Transport. Marketplace
  suggestions in the search overlay use green too.
- Verification: shared, mobile and web TypeScript checks passed; all 113 mobile
  unit tests and 8 shop-product tests passed. Targeted mobile/web ESLint and
  whitespace checks passed. Device/emulator rendering and live API/database
  flows remain unverified; deployment and a new app build are required to use
  the changes outside this checkout.

## 2026-11-18 - Standalone Android backend configuration

- The local release APK built at 12:42 contained no production API URL, while
  live health and village discovery returned 200. Added
  `npm run build:android:release` to load the mobile production environment,
  require HTTPS `/api/v1`, and pass that public address into Expo's release bundle.
- Gradle tracks the API address as a bundle input and refuses a release bundle
  without an explicit HTTPS API address. This prevents reuse of a cached bundle
  when the configured backend changes.
- `npm run build:android:release` passed; both arm64-v8a and armeabi-v7a APKs
  passed archive integrity checks and contain the production API URL in their
  embedded JS bundle. Script syntax/formatting and whitespace checks passed;
  an HTTP localhost override was rejected before starting Gradle. Live health
  and village reads returned 200; invalid login input returned the expected 422
  without issuing an OTP. No Android device was connected, so installed login
  and OTP acceptance remain unverified. Reinstall the rebuilt APK to apply it.

## 2026-11-18 - Daily listing limit and one listing per product

- A seller may create at most `DAILY_LISTING_LIMIT` (2) new product listings
  per calendar day in India (IST). Every listing created that day counts,
  even if deleted since. Editing and listing again do not count. Error:
  409 `DAILY_LISTING_LIMIT`.
- New listings are refused (409 `DUPLICATE_LISTING`, with `listingId` and
  `status`) when the seller already has the same Product Master product or a
  similar name among their active, sold-out or expired listings. Edits and
  relists still only check live listings, so older duplicates stay usable.
  The app offers "Open it" to edit or list that product again.
- Not run: `tests/listing-crud.integration.mts` (writes to the configured
  database). It creates several listings per seller in one day and likely
  needs adjusting for the daily limit.

## 2026-11-18 - Shop form defaults and shop page items

- Shop form: groups usual for the shop type are pre-ticked and shown; other
  groups sit behind "Show N more". Ticking a group (or the shop-type
  defaults) also ticks all its popular items; the owner unticks what they do
  not stock. Each group lists 6 items with "Show N more" for the rest.
- MAX_SHOP_PRODUCTS raised from 60 to 450 so every item of every group fits.
  Installed apps keep their own 60 in the UI only; the server accepts 450.
- Shop page "What they sell": ticked items sit under their group, 6 per group
  with a "+N" chip to show the rest.

## 2026-11-18 - Open now / Closed badge and owner "close for now"

- Services and Transport cards replace the fixed "Available" badge with
  "Open now" or "Closed", worked out on the device from the saved opening
  hours (days off and time slots). No badge when there are no structured
  hours. The details page shows the same state above the hours.
- Owners can "Close for now" / "Open again" from the profile manage screen
  (`PATCH /provider-profiles/{id}/closed`). The profile stays listed and shows
  Closed. Stored as `closedNow` on the profile and `closed` on the directory
  entry; the profile DTO carries it as `details.closedNow`.
- Directory list/detail responses include `closed` only when the app asks
  with `v=2`, so installed apps keep parsing. The server must be deployed
  before an app build that sends `v=2`.
- Category chips and list cards are Home quick-action size (48pt); rickshaw
  and tractor tiles use MaterialCommunityIcons glyphs.

## 2026-11-25 - Admin-managed product tags and Add product (user requested)

- Listing tags ("Organic", "Desi", ...) are no longer fixed in code. A new
  `listingTags` collection (model `ListingTag`) holds each tag's permanent id,
  English/Marathi/Hindi names, the product groups that offer it, status and
  order. It is seeded from `LISTING_TAGS` / `LISTING_TAGS_BY_GROUP` in
  `packages/constants` the first time it is read, so existing listings keep
  working. Those constants stay as the offline/first-run fallback.
- Admin: new Product Tags page (`/listing-tags`, API `/api/v1/admin/listing-tags`)
  to add tags, rename them in each language, choose product groups and switch
  them off. Product Catalogue gained Add product (`POST
  /api/v1/admin/product-catalogue`; the code is made from the English name,
  the product is indexed for seller search) and per-product extra tags
  (`ProductMaster.tagIds`, added to the group's tags for that product only).
  All changes are audit-logged.
- Mobile reads the live list from `GET /api/v1/listing-tags` (public, cached
  1-5 minutes, persisted in the offline query cache) in the listing form and
  product details. Listings still store only the tag id.
- Behaviour changes: the Listing model no longer limits `tags` to a fixed enum;
  create/update reject tag ids that are not active in the live list (a listing
  keeps tags it already has). The shared `listingTagsSchema` now checks id
  format only. The built-in per-group display order is now the tag order, not a
  per-group order. A switched-off tag still shows on listings that carry it.
- Not verified: dependencies are not installed in this checkout, so no
  typecheck, lint or tests were run for this change.

## 2026-11-18 - Services categories, optional product fields, product catalogue (user approved)

- Services: the 15 categories (Shops & Businesses ... Political & Public
  Representatives) in `packages/constants/src/serviceCategories.ts` replace
  the old Services tiles in the updated app. Existing profiles keep their
  provider codes and land in the matching new tile; nothing is renamed or
  removed. Installed apps keep the old tiles: `/directory/summary` returns the
  new set only with `tiles=2`. Old tile IDs are still accepted as filters.
- Add Your Service: category, then subcategory (searchable), then the form for
  that subcategory's kind with it pre-filled. Transport stays a separate row.
  New subcategory codes are in the provider master seed (112 rows, insert
  only); they must be seeded with `npm run seed:provider-masters -- --apply`
  before new registrations can pick them. Not yet done: "suggest a new
  service" workflow, attributes per subcategory, extra offerings per profile.
- Services and Transport chips and list cards show icons instead of images.
- The service/transport registration and edit forms no longer have a
  description field. The API still accepts it from installed apps.
- Products: only the name and shelf life (category + days) are required.
  Quantity and price may be empty; a listing without a quantity counts as
  available, never as sold out or low stock.
- Sold and expired products can be edited; saving with a new availability
  lists them again (counts against the active listing limit).
- Admin: Product Catalogue page (`/product-catalogue`) lists Product Master
  with search, status and group filters, edit (names, group, unit, status)
  and activate/deactivate. Inactive products disappear from sellers' product
  search only; existing listings are unchanged. Changes are audit-logged.

## 2026-11-17 - Multiple coordinators per village

- Removed the one-coordinator-per-village restriction from user assignment,
  village validation, and the MongoDB model. A village can have several
  coordinator users; duplicate assignment of the same user to that village
  remains prevented.
- Added `migrate:multiple-village-coordinators` to drop the old unique
  `villageId` index and retain non-unique lookup indexes. Existing assignment
  documents are preserved. Ran it against the configured database; it dropped
  the unique `villageId_1` index and confirmed the compound pair index remains
  unique while the village lookup index is non-unique.
- Web typecheck and focused ESLint passed; no automated tests were run.

## 2026-11-17 - Provider profile search and sorting

- Provider Profiles now sorts server-side by name, provider type, village,
  owner, status, and created date. Search matches profile names and village
  names, including Marathi village names; sort and search preserve pagination.
- Web typecheck, targeted ESLint, and `git diff --check` passed; no database UI
  integration test was run.

## 2026-11-17 - Provider profile page cleanup

- Removed the Ownership Claims tab from Provider Profiles so the page opens
  directly to All Profiles. Replaced the page-only Previous/Next controls with
  the shared list pagination, including row-size selection and result counts.
- Web typecheck and targeted ESLint passed; no UI/API integration test was run.

## 2026-11-17 - Provider master status in edit form

- Removed Activate/Deactivate from the Provider Master Actions column. Edit
  now allows changing the Active checkbox; unchecking an active option opens
  the deactivation confirmation. Status and name/order save together through
  the versioned, audited update route.
- Update validation accepts optional `isActive` for older admin callers. Web
  and shared validation typechecks passed; the provider-master integration test
  was not run.

## 2026-11-17 - Edit Village controls

- District, taluka, English village name, and Marathi village name are read-only
  when editing a village. The edit form keeps only the deactivate/reactivate
  action and describes deactivation effects; village deletion remains available
  from the village list.

## 2026-11-17 - Admin user and village listing sorting

- User list headers sort by name, mobile, status, and join date. Village list
  headers sort by village name, user count, and active status. Sorting is
  server-side, validated by each list API, and resets pagination when changed.
- Village user-count sorting aggregates counts before pagination so pages stay
  globally ordered. Web typecheck and targeted ESLint passed; no database-backed
  UI check was run.

## 2026-11-16 - Admin village form from geography masters

- Add and Edit Village now choose a district, then that district's talukas,
  then that taluka's villages. The three admin reads are
  `/api/v1/admin/geography/districts`, `talukas?districtId=`, and
  `villages?talukaId=`. A village list without `talukaId` is rejected. No route
  returns the full master list.
- Save still uses the existing village create and update APIs and the live
  `villages` collection. A chosen `villageMasterId` copies English name,
  Marathi name, taluka, and district from the master rows. The live row also
  stores `villageMasterId`, `lgdCode`, `districtId`, and `talukaId`. A second
  live row for the same master is rejected, including the Mongo duplicate-key
  path. When the master has no Marathi name, the typed name is stored only on
  the live village.
- `nameEn` is no longer unique in the Village schema. A partial unique index
  `uq_village_master` covers `villageMasterId` only when it is an ObjectId.
  Mongoose does not call `syncIndexes`, so it will not drop the old unique
  `nameEn_1` index. `apps/web/scripts/migrate-village-master-index.mts` drops
  that index, creates the partial index and a non-unique `name_en_id` sort
  index, and adds `taluka_name_en` on `villageMasters`. The taluka list index
  `district_name_en` already starts with `districtId`. `district_taluka` is
  `districtId` then `talukaId`, so it does not serve a taluka-only village
  query; `taluka_name_en` does.
- CSV village upload still uses name, Marathi name, taluka, and district. A
  repeated row is the same name, taluka, and district. The same English name
  in another taluka is a different village. User CSV still matches a village
  by English name and refuses the row when more than one active village uses
  that name. Listings, coordinators, and the mobile picker still read the live
  village by `_id`.
- A live village that has no stored master ids still keeps its text name,
  taluka, and district. The village list looks those three strings up in the
  masters and returns `districtId`, `talukaId`, and `villageMasterId` when
  exactly one official village matches. Edit uses those ids, or the same name
  match, to load the district, taluka, and village dropdowns. The ids are
  written onto the live village when that form is saved.
- `npm run migrate:village-master-index` was run against the configured
  database. It dropped the unique `nameEn_1` index and left `uq_village_master`
  and `name_en_id` on `villages`. Web typecheck passed. The web unit tests,
  including the village schema, master-field, CSV, and unauthenticated
  geography route checks, passed. Add and Edit were not exercised in a browser.

## 2026-11-17 - Multi-provider-type master CSV upload

- Provider Master CSV Sample and Download now include `providerType` and
  `masterType` on each row. A single upload can create options for multiple
  provider types/groups; each row is validated against the fixed supported
  mapping. Duplicate-name checks are scoped to the same type/group.
- The importer still accepts legacy five-column CSVs and applies the selected
  page's group as a compatibility fallback. The sample demonstrates two
  provider types. No database migration was needed.

## 2026-11-16 - Maharashtra geographical master import

- Added a reusable, validated bulk-upsert importer for the three UTF-8 JSON
  sources. It stores district and taluka LGD codes, Marathi/English names, and
  ObjectId parent references. Village rows reference both district and taluka;
  all import collections have unique LGD-code indexes and lookup indexes.
- The application already owns `villages` for live user/listing references,
  including a unique `nameEn` index. Since the source has repeated English names
  and names already present in that operational collection, the approved master
  village collection is `villageMasters`; existing `villages` data was left
  untouched. The three collections are `districts`, `talukas`, and
  `villageMasters`.
- Imported 36 districts, 358 talukas, and 44,929 villages. Official identifiers
  are unique and all parent references validate. Forty-two source villages have
  no Marathi name; these were retained with `nameMr: null`. All source JSON files
  remain in place and unchanged.
- `apps/web/scripts/import-geography.mts` supports validation-only and repeatable
  apply modes. First import inserted every row; a repeat inserted/updated none
  and counted all rows as unchanged. Database counts, lookups, codes, and
  district/taluka references were verified. Web TypeScript typecheck passed.

## 2026-11-16 - Shop products: "what do you sell" (in progress)

- Shop / Business profiles gain `details.sells` (product groups) and
  `details.products` (popular Product Master codes). Picking a seeded shop type
  pre-ticks its usual groups. Edits from older apps keep saved values. The
  directory entry copies them to indexed `productGroups` / `productCodes`, and
  group names are added to its search keywords.
- New `GET /api/v1/directory/product-shops`; the mobile Search All screen shows
  "Shops that have X" and "<group> shops nearby" after farmer listings. The
  directory entry DTO is unchanged for installed APKs.
- Typecheck, ESLint on changed files, mobile and web unit tests (including the
  new `shop-products.test.ts`) passed. Not exercised against a database, on a
  device, or in an emulator. See docs/03-api/SHOP_PRODUCTS.md for what is left.

## 2026-11-13 - Coordinator assignment from User Listing

- Admin Add/Edit User assigns a coordinator to the village selected in the
  existing Village dropdown and stores that mapping in `villagecoordinators`.
  Editing a coordinator preselects the assigned village. Removing the
  Coordinator role deletes that user's mappings and leaves the user, buyer,
  and seller data in place. A village that already has a different coordinator
  is rejected. Saving a coordinator who already has extra mappings keeps one
  and removes the extras in the same transaction.
- Village Edit no longer shows Assigned Coordinator or the public contact
  field, and it does not send `coordinatorIds`. Village create, update, and
  CSV import omit that field, so they do not change existing mappings. Callers
  that still send `coordinatorIds` keep the previous village assignment
  behavior. The village list still shows the assigned coordinator. The
  coordinator dashboard still reads `villagecoordinators`.
- No database migration and no new collection. Web TypeScript, ESLint on the
  changed files, and the web unit tests passed. The listed admin flows were
  not exercised in a browser or against a live database.

## 2026-11-13 - Admin category edit and delete

- Categories & notify rules has Edit and Delete on each row. Edit updates the
  name, Marathi name, shelf life and notify mode; the category code stays
  fixed. Delete removes a category only when no listing uses it, and asks for
  confirmation. Both actions are audited.
- Category schema checks, web TypeScript, and ESLint on the changed files
  passed. Browser edit and delete were not exercised.

## 2026-11-13 - Admin provider master CSV upload and download

- Service Providers → Master Management has Download, Sample, and Upload beside
  Add New. Download exports the selected provider type, master group, search,
  status, and sort, up to 5,000 options. Sample downloads
  provider-masters-sample.csv. Upload creates at most 100 options in the
  selected group from englishName, marathiName, hindiName, sortOrder, and
  status. Codes stay server-generated through the existing audited create path.
- Provider-master CSV tests, web TypeScript, and ESLint on the changed files
  passed. Browser upload and download were not exercised.

## 2026-11-13 - Admin village CSV upload and download

- Village Management has Download, Sample, and Upload beside Add Village.
  Download exports the current filters as CSV, at most 5,000 villages. Sample
  downloads villages-sample.csv. Upload creates at most 100 active villages
  from name, nameMr, taluka, district, pinCode, latitude, and longitude through
  the existing audited village create path. Village CSV does not assign or
  clear coordinators.
- Village and user CSV tests, web TypeScript, and ESLint on the changed files
  passed. Browser upload and download were not exercised.

## 2026-11-12 - Admin user CSV upload and download

- Users Management has Download, Sample, and Upload beside Add User. Download
  exports the current filters as CSV, at most 5,000 users. Sample downloads
  users-sample.csv with the upload columns and example rows. Upload
  creates at most 100 users from columns name, mobile, roles, village, and
  status through the existing audited user create path. Other admin lists are
  unchanged.
- CSV parser tests, web TypeScript, and ESLint on the changed files passed.
  Browser upload and download were not exercised.

## 2026-11-12 - Admin list pagination

- Users, Villages and Service Providers → Master Management use a shared
  footer: rows per page (10, 25, 50), a `1-10 of 13` range, and numbered pages.
  The user-list checkbox column is commented out for a later bulk-actions pass.
  Listings remains an empty state, so this footer is not on that screen.
- Web TypeScript and ESLint on the changed files passed. Browser verification
  was not run.

## 2026-11-05 - Cross-district coordinator village mapping

- Updated coordinator Add Village discovery to open on All Talukas: My Taluka
  keeps its source-district and taluka boundary; All Talukas searches across
  districts using global search without separate district/taluka inputs. Source
  and active connected villages stay excluded in the paginated database query.
- Nearby GPS uses current device location only, with 10/25/50/100 km radius
  selection, missing-location handling and localized English/Marathi/Hindi labels.
  Existing 2dsphere index, connection writes, audit and marketplace mapping are
  reused; no model or data migration.
- Passed: mobile and web TypeScript checks; all 93 mobile tests, including
  coordinator query validation and English/Marathi/Hindi copy completeness;
  isolated coordinator API integration verifies cross-district candidates,
  optional filters, pagination, source-Taluka scope, both GPS origins/radii,
  missing base coordinates, connected-village exclusion and duplicate prevention.
- Device permission/visual behavior and production API deployment remain untested.
- The 2026-11-05 follow-up removed the district/taluka UI filters and base-village
  GPS origin. The earlier checks above predate this follow-up; it has not been
  rechecked yet.

## 2026-11-05 - Coordinator Add Buyer assigned-village scope

- Add Buyer now displays the selected coordinator assignment as read-only and
  sends that assigned village ID. The server rejects buyer creation targeting a
  different village; older clients may omit the target and use the assignment.
- Existing coordinator editing, other buyer registration flows and connection
  mapping are unchanged. Checks were not run for this follow-up.

## 2026-11-04 - Service Provider Master Management Phase 1

- IMPLEMENTED — VERIFICATION PENDING (visual/deployment): Service Providers →
  Master Management, six fixed provider types, eight validated master groups,
  Doctor/Transport tabs, multilingual table, search/status/sorting/pagination,
  counts, Add/Edit, immutable generated codes and confirmed deactivation.
- Added server-only providerMasters model/repository/service, existing-cookie
  Super Admin APIs and active-only public reference GET using /api/v1 conventions.
  Names/IDs/mapping are validated; unique compound code/normalized-name indexes,
  version checks and existing audit transactions protect writes. No mobile or
  provider registration/management changes; no new dependencies.
- Copied all 99 supplied records byte-for-byte; added explicit validate/apply seed
  commands with insert-only upserts preserving admin changes/status/order. Default
  command validates without DB access. Application database was not seeded.
- Passed: provider-master integration against a guarded isolated database,
  web TypeScript, shared-package TypeScript, full web ESLint, existing 14 web and
  82 mobile tests. Integration covers exact seed labels/counts/groups, auth/origin,
  names/IDs, CRUD/status, immutable codes, duplicate/concurrent creation, public
  exclusions, search/filter/paging and seed rerun preservation.
- Production compilation/type checking/page generation succeeded; full build
  exited on the current Next.js security advisory. Existing legacy-photo tracing
  warning also remains. Browser QA stopped because Computer Use could not identify
  the current browser URL confidently. Visual acceptance and deployment pending.
- Contract, schema and exact commands: docs/03-api/PROVIDER_MASTERS.md.

## 2026-11-04 - Role-specific coordinator Activity

- Coordinator accounts retain their dashboards while bottom Activity follows
  the focused top role: Buyer opens Sent requests, Seller opens Received
  requests, and Coordinator opens its assigned-village event feed. Role-specific
  request views hide the other request tabs; standalone request screens and
  non-coordinator accounts retain their existing behavior.
- Removed coordinator Activity village controls, dates/Apply, summary cards,
  filters, Refresh and personal request/listing/report shortcut buttons. Kept
  event details, pagination, loading/errors/retry and existing server date/scope
  rules. No push notification or backend notification changes were introduced.
- Dashboard selection is session-local, follows dashboard focus/back navigation,
  preserves same-account refresh, resets on account change/logout, and falls
  back when a role is unavailable.
- Mobile TypeScript, all 82 mobile tests, targeted ESLint, Prettier and whitespace
  checks passed. Device navigation/visual checks remain pending.

## 2026-11-03 - Buyer/Seller dashboard tabs after identity
## 2026-11-03 - Generated search words for every product (indexed)

- Added `scripts/generate-catalog-aliases.mts` and `source/58-generated-aliases.txt`:
  about 57,600 search words for 10,512 products (Latin spellings of Hindi and
  Marathi names, everyday crop names such as tur, arhar, bhindi, kanda, seed
  words beej and biyane, and release codes like hd2967). Added an `@alias|CODE|...`
  directive to the catalog builder. The parent seed products also got their
  everyday names so "kanda b" finds Onion Seeds.
- Re-indexed the configured database: 225,562 search terms (was 142,755); the
  database is about 146 MB on disk. Checked kanda b, arhar beej, bhindi, hd2967,
  mirchi biyane, vangi, gur, dhan, tandul and tur dal. Web catalog tests pass.
  No app or server release is needed for this change.

## 2026-11-03 - Seed, variety and regional food catalog batch (imported)

- Added 5,760 products in `apps/web/data/catalog/source/49-*` to `56-*`: about
  3,900 seed and planting-material varieties (vegetables, rice, wheat, millets,
  pulses, oilseeds, tubers and rhizomes), 528 fruit varieties and 1,385 regional
  dishes in a new `regional-cuisine` category. The catalog is now 10,791
  products in 44 categories and 170 subcategories. All review flags (672 rows,
  including the earlier 485) were removed on request, so every row is active.
- Variety names are public ICAR, state university and landrace names written
  from general knowledge; a crop scientist should check the release codes.
  No brands. Web catalog tests (24) pass and the builder reports 0 errors.
- Brand and company names were removed afterwards (for example company-owned
  maize and vegetable hybrids, a restaurant biryani, a syrup brand); `Cello Tape`
  is now `Transparent Tape`. Doubled words in 53 generated names were fixed.
  The database was updated to match (91 unused rows replaced or removed).
- Imported to the configured database: 5,792 inserted, then corrected to 10,791 verified rows and
  a rebuilt search index (142,281 terms). Spot checks found Bhima, Pusa, Hapus,
  Pav Bhaji, Bisi Bele Bath and Hindi-Latin seed words such as `tamatar biyane`.

## 2026-11-02 - Next.js security patch

- Upgraded the web workspace from Next.js 16.4.0 to 16.4.1 and explicitly set
  the existing security upgrade policy in `apps/web/next.config.ts`.
- Passed web TypeScript checking. The development server remains running and
  `/api/v1/health` returned HTTP 200 after the upgrade. npm reported 17
  advisories across the remaining dependency tree; no broad dependency fixes
  were applied.

## 2026-11-03 - Catalog search: typos, any word order, did-you-mean

- Search now matches each word of a name in any order (`pickle mango`), words
  inside names, romanized and Devanagari spelling variants by sound
  (`kothambir`, `टोमाटो`), swapped letters and up to two typos in longer words,
  and a typo while still typing (`tomt`). Close matches (at least half the
  words, including the most distinctive) follow full matches. The API returns a
  `didYouMean` spelling when the best result needed a guess; Add Product shows
  it as a tappable "Did you mean ...?" line in all three languages and the
  offline fallback tolerates typos and word order too.
- `catalogSearchTerms` gained `word` terms and indexed `key`/`skel` fields;
  the production index was rebuilt (46,730 terms for 5,031 products). The
  response has a new `didYouMean` field the mobile app tolerates being absent,
  but the picker hint needs the new build.
- Checked with unit tests, an isolated-database integration test (including
  index-plan checks) and live searches. No load test yet.

## 2026-11-02 - Hindi as a third app language

- Mobile: Hindi added to language choices; all app and coordinator messages
  translated (machine-authored, not yet reviewed by a native speaker).
  Product names follow the selected language with an English fallback;
  village, category and person names use Marathi Devanagari in Hindi.
- Server: optional `ProductMaster.nameHi`; listings, owned listings, contact
  notifications and activity return Hindi names joined from the master
  product. Buyer-contact notifications now also store Hindi text. Stored user
  language `hi` is returned instead of being collapsed to Marathi.
- The catalog import fills `nameHi` for new products and backfills existing
  products that lack one, without overwriting stored values.
- Breaking for installed APKs (new strict DTO fields): ship a new build.

## 2026-11-02 - 5,031-product multilingual catalog source (not yet imported)

- Added `apps/web/data/catalog/`: hand-curated English/Hindi/Marathi source
  files for 5,031 unbranded products (43 categories, 1,131 linked varieties),
  plus `npm run build:catalog` to validate them and generate the catalog JSON,
  a Product Master import file and the search alias file. See its `README.md`.
- All 151 existing Product Master codes are kept with their stored values
  instead of being retired, so listings and offline writes stay linked.
- 485 rows with uncertain native names are emitted as pending review/INACTIVE.
  No native-speaker review has been done yet.
- 3,363 products use new product groups that are not in
  `LISTING_PRODUCT_GROUPS` yet. Adding them needs an APK rebuild, so it is
  pending a decision. Nothing has been imported into any database.
- Update (user approved): added the 10 groups (`groceries`, `meat_fish`,
  `plants_garden`, `farm_inputs`, `livestock`, `puja`, `household`,
  `personal_care`, `clothing`, `handicrafts`). Imported all 5,031 products
  into the configured Atlas database (4,880 inserted, 151 existing given Hindi
  names; 485 pending-review rows are INACTIVE) and rebuilt `catalogSearchTerms`
  (19,711 terms). Live searches (tamatar, कोथिंबीर, hapus, kukar) return the
  catalog in about 35 ms server-side. Installed APKs need the new build.

## 2026-11-02 - Replacement product catalog candidates (incomplete)

- User requested at least 5,000 products and confirmed all 151 existing master
  records should be retired and recreated. No active master records have been
  changed; preserving historical listing links and offline writes needs a safe
  replacement migration.
- Prepared a first review list of 216 generic items: 151 recreation candidates
  from the existing user-supplied master and 65 unbranded homemade-food
  candidates with recipe-source links. All remain pending; new candidates lack
  verified Hindi/Marathi names and units. See
  `apps/web/data/catalog-review/PRODUCT_LIST.md` and its companion JSON. This is
  not an importable replacement or the requested 5,000-product catalog.
- User clarified that the directory is for farm produce, farm goods and homemade
  products, not branded packaged products. Removed the previously staged barcode
  candidate file and its preparation script; neither was ever imported. The
  requested 5,000-product catalog and migration remain unfinished.

## 2026-11-02 - Master product directory search foundation (incomplete)

- Added a separate indexed search-term collection, a repeatable dry-run/apply
  backfill, bounded multilingual exact/prefix/one-edit matching, and an
  authenticated, rate-limited `/api/v1/catalog/search` endpoint. The Add Listing
  picker now uses it with a 300 ms debounce and up to 20 results. Successful
  results merge into the mobile reference cache (bounded to 1,000 products) for
  offline literal search; this is not a full catalog sync or paginated picker.
  Existing Product Master records and seller listings remain intact.
- The three example alias groups are from the user's request, not a reviewed
  comprehensive catalog. Search indexes must be rebuilt after catalog changes;
  this stage is not a complete or production-ready directory. See
  `docs/03-api/CATALOG_SEARCH_STAGE.md` for setup, limits and remaining work.
- Isolated MongoDB search examples and index-plan tests, web TypeScript, focused
  lint and normalization unit tests were checked for the search foundation.
  Mobile checks were not run for the picker connection. Load tests, incremental
  catalog sync, pagination and the other directory workflows remain unfinished.

## 2026-10-29 - Home price units and category count wording

- Guest Kalamb follow-up: the configured public API returns Potato at price 80
  with unit kg. The existing release APK predated the UI fix. Rebuilt
  apps/mobile/android/app/build/outputs/apk/release/app-release.apk successfully
  and verified its release source map includes the separate unit rendering.
  The initial build hit a shared Metro-cache conflict; the successful retry used
  a process-local temporary cache under .gradle/apk-build-temp. No build settings
  or API data were changed. Installing and visually checking the rebuilt APK on
  the user's phone remains pending.
- Compact Home price badges now render amount and localized unit as separate,
  wrapping text items, with enough line height for Marathi. Shared unit labels
  trim surrounding whitespace and recognize canonical unit codes regardless of
  case; missing units never produce a dangling slash, and custom units stay as
  entered. Real listing prices/units remain unchanged.
- Commented out the Services and Transport count badge props for future reuse;
  category navigation, descriptions and underlying data remain. Marketplace
  uses proper singular/plural labels: १ नोंद / २ नोंदी and 1 Listing / 2 Listings.
- Passed: all 80 mobile tests, mobile TypeScript, targeted ESLint and whitespace
  checks. Tests cover localized rate units, whitespace/case normalization, custom
  unit preservation and Marathi/English zero/singular/plural count labels.
  Android visual/large-font acceptance remains pending.

## 2026-10-29 - Temporary Home visibility changes

- Commented out the Home coordinator banner and its import for future reuse;
  the component, backend data and public-contact protection remain intact.
  Become a Seller now requires a signed-in buyer without seller capability,
  hiding it during guest browsing while preserving buyer activation behavior.
- Mobile TypeScript, targeted Home ESLint and whitespace checks passed. Device
  visibility checks remain pending.

## 2026-10-29 - Coordinator registered contact and live-preview badges

- Kept the selected-village light green coordinator banner, localized name/village
  and right-side phone Contact action for guest and registered users. The dialer
  still uses Linking/tel. Explicit public contact configuration must now match
  the coordinator's current registered number; different numbers are rejected on
  admin save and hidden on public reads. A registered-number change never inherits
  consent from the old number. No alternative/private details are published.
- Replaced Today's Live Availability View All action with a green actual-preview
  count (५ ताज्या नोंदी / 5 fresh listings). Preview prices use compact rounded
  badges: Marketplace yellow, Services blue, Transport green; absent rates muted.
- Passed: 80 mobile tests, mobile/web TypeScript, targeted ESLint, and the isolated
  real-route/database integration, including rejection of mismatched public numbers,
  registered-number opt-in, revocation and phone-change permission isolation. Test
  setup now initializes transactional collections before use and bounds socket
  waits. A stalled diagnostic run and its exact isolated database were cleaned up;
  the subsequent clean integration run passed and removed its database normally.
  Android visual/dialer acceptance remains pending.

## 2026-10-29 - Shared Home dashboard and directory discovery

Status: IMPLEMENTED - DEVICE/HOSTED VERIFICATION PENDING.

- User approved the reference dashboard layout for guest/buyer/seller/coordinator
  Home, then explicitly approved the missing backend features. Reused Home,
  ProductCard, CoordinatorInfo, NavigationCard and village selection. Live previews
  have actual source-module badges and relevant rate/quantity/availability/village
  fields. Marketplace/Services/Transport cards show selected-language-only titles,
  descriptions and actual localized availability totals, with existing yellow,
  blue and green backgrounds. Existing role actions and village information remain.
- Existing Marketplace Home data stays on its five-row API. New dashboard and
  directory GET routes provide bounded service/transport previews, paginated lists
  and safe details. Both formerly upcoming module routes now open searchable real
  directories. Reads enforce exact active browsing village, active provider/status/
  availability and owner exclusion, with private provider data omitted. Services
  are self-declared; Medical details carry a stronger disclaimer. Transport is a
  static directory only, without dispatch/booking/tracking. No fake data was seeded.
- The existing documented services collection gains a Mongoose read model and
  optional module/rate/availability fields; historical missing module stays services.
  VillageCoordinator gains nullable publicContactPhone with an explicit admin
  village-form setting, existing version/transaction/audit protection, and clearing
  on reassignment in the UI. Only that dedicated public number is published; no
  fallback to private user mobiles. Guest and signed-in Home show the active
  assigned coordinator name/village; Contact appears only for a valid public phone
  and opens Linking's dialer. Missing/blocked/revoked coordinators hide the banner.
- Query caches are viewer/village scoped, preserve in-memory offline data and
  distinguish loading/errors/empty responses. Cold offline directory discovery,
  persistent SQLite caching, and provider publishing/editing/contact workflows are
  not implemented by this dashboard read feature. Backend deployment is required
  before the updated APK; service/transport counts are zero until real entries
  exist, and coordinator Contact is hidden until explicitly configured.
- Passed: 80 mobile tests, 14 web tests, mobile/web TypeScript, targeted ESLint,
  Android bundle export, and isolated real-route MongoDB dashboard/directory tests
  (zero/real counts, previews, five-row pagination, literal/bilingual search,
  village/owner/inactive exclusion, DTO privacy, public phone opt-in/revocation,
  coordinator role/status, auth/origin/validation and no-store). Random test DBs
  are cleaned up. Device layout/large-font, dialer, offline transitions and hosted
  deployment acceptance remain pending. Contracts/limits are documented in
  docs/03-api/DASHBOARD_DIRECTORY.md.

## 2026-10-29 - Buyer tabs and request label

- Temporarily hid the Marketplace tab for signed-in buyers, matching existing
  seller/coordinator tab visibility. Marketplace remains reachable from Home;
  guest Marketplace tab visibility is preserved. Renamed the non-coordinator
  My Activity tab label to Requests / चौकशी using the existing translation key,
  including notification copy referring to that tab. Routes and request behavior
  are unchanged; coordinator Activity keeps its existing label.
- Mobile TypeScript, targeted ESLint and whitespace checks passed. Device
  navigation verification remains pending.

## 2026-10-29 - Product Details image and metadata spacing

- Reduced the existing product image to a 2:1 frame capped at 200px height.
  Available quantity, village and posted labels now have 16px green outline
  package, location and clock icons, with 8px icon/text spacing and 14px between
  rows. The existing narrow-screen/large-font stacked layout is preserved with
  additional label/value spacing. Translations, values and contact flows remain.
- Mobile TypeScript and targeted ESLint passed. Device visual checks remain
  pending.

## 2026-10-29 - Active Marketplace card styling follow-up

- Compactness follow-up: active-only padding is 10px, content gaps are smaller,
  and the image minimum height is reduced from 150px to 120px. The right-side
  View Details button is text-only and keeps its vertically centered position
  and minimum touch target. Narrower action width leaves more room for product
  information; text remains free to wrap. Unavailable card spacing is unchanged.
- Existing active cards now place a larger proportional image beside the bold
  product name, compact dynamic price/unit badge in theme accentBackground, and
  separate village/quantity/posting rows with 15px green outline icons and muted
  text. Localized View Details occupies a separate extreme-right column, centered
  vertically beside the middle product information (latest user-requested
  alignment follow-up). Proportional image/action widths reserve middle content
  space, and the button retains the existing minimum touch
  target; both the card and button use the existing detail navigation callback.
  Text wraps within the available width. Unavailable cards retain their layout
  and availability badge, with metadata icons using the same existing theme green.
  No API, filtering, pagination or listing logic changes.
- Mobile TypeScript, targeted card ESLint and whitespace checks passed. Android
  screen-size, large-font and touch/navigation visual checks remain pending.

## 2026-10-29 - Unavailable card metadata icons

- Compact unavailable cards use existing Expo Vector Icons at 14px in the theme's
  muted color: rupee before price, map pin before village on one metadata row,
  and clock before the bottom-right posting age. Text can wrap within each item
  on narrow screens. Localized price/village accessibility labels remain; product
  names, status badges, API and listing behavior are unchanged.
- Mobile TypeScript, targeted ESLint and whitespace checks passed. Android visual
  and large-font verification remains pending.

## 2026-10-29 - Previous product card reference follow-up

- User-requested Marathi unavailable heading is now मागील उत्पादने. Compact
  cards show the saved previous rate/unit and village beneath the name, plus a
  subtle सध्या संपले badge with the existing localized listing age below it.
  Age uses listing creation time, not an inferred sold-out date. Missing rates
  retain the existing not-provided message. English labels remain localized.
- Mobile TypeScript, targeted ESLint and whitespace checks passed. Device visual
  verification remains pending.

## 2026-10-29 - Marketplace available and unavailable sections

Status: IMPLEMENTED - DEVICE/HOSTED VERIFICATION PENDING.

- Updated the existing Marketplace screen/card to full-width active cards and
  compact muted unavailable rows using the existing theme, images and typography.
  Available listings retain Product Details navigation. Unavailable rows show no
  Call/Notify actions. Marathi/English section labels, empty/error/loading states,
  voice/search/filters and refresh remain. All is the initial category.
- Separate availability-scoped queries request five rows per backend page; each
  Show More expands independently. Village/account/search/category changes reset
  visible counts, including cached filter returns. Previously loaded in-memory
  data remains usable with offline warnings; persistent SQLite listing caching
  remains outside this change.
- Optional availability query extends the existing endpoint; default behavior and
  response DTOs remain compatible. Only actual seller listings that are sold out,
  expired or active with zero stock/elapsed expiry appear as unavailable. Hidden,
  deactivated, reported, pending and otherwise ineligible records remain excluded.
  No Product Master inventory synthesis or database changes.
- Passed: mobile/web TypeScript, all 79 mobile tests and isolated real MongoDB/
  route integration for existing counts plus unavailable status separation,
  five-row pagination, duplicate prevention, village/owner exclusion, search,
  group filtering, privacy DTOs and legacy compatibility. Test DB cleaned up.
  Targeted mobile/server ESLint and git whitespace checks also passed.
  Android screen-size, Marathi/large-font, touch/navigation, offline transitions
  and hosted checks remain pending. Deploy backend before the updated APK.

## 2026-10-29 - Marketplace All label and total

Status: IMPLEMENTED - DEVICE/HOSTED VERIFICATION PENDING.

- Marketplace shortens All Products to All / सर्व and adds its localized count,
  with the existing single-line filter layout. New includeAllProductCount opt-in
  returns allProductCount from the existing listing aggregation, before group
  filtering/pagination but after search/village/visibility/owner constraints.
  Unclassified legacy listings count toward All; missing metadata shows a dash.
  Older responses, including existing category-count clients, remain unchanged.
- Isolated real-route integration passed for group/page independence, guest and
  signed-in owner exclusion, search, village changes, legacy products, zero and
  old response shapes. Monorepo TypeScript, targeted mobile/server ESLint and
  whitespace checks passed. Device visual checks and hosted deployment remain
  pending; deploy backend before the updated standalone APK.

## 2026-10-28 - Notification badges and persisted read status

Status: IMPLEMENTED - HOSTED DEPLOYMENT/EXTENDED DEVICE VERIFICATION PENDING.

- Reused Notify Seller's existing BUYER_TRIED_CONTACT record for requests and
  notifications. Existing /notifications GET gains opt-in unreadCount; PATCH on
  the same endpoint reads bounded recipient-owned batches atomically. Read times
  persist in existing readAt, retain their first timestamp on retries and share
  the request's seenAt state. Added recipient/readAt index; no new collection.
- Shared NotificationBell replaces the account-header bell and is reused in
  Marketplace. Red count hides at zero and caps at 99+ with accessible full count.
  Buyer bell opens Notifications; seller bell opens Received Requests using the
  existing My Requests page. Guest controls and coordinator management remain.
- Account-keyed count query refreshes every 15 seconds only active/online, plus
  focus/foreground/reconnect. Visible request/notification feeds refresh similarly.
  A FlatList marks cards read only after 60% visibility for 800ms; sent request
  viewing does not mutate recipient state. Unread cards use soft green. Confirmed
  reads update both caches and the badge; failures retain unread state with Retry.
  Screens remain read-only; no Accept/Reject/Complete/Responded controls were added.
- Verification passed: 79 mobile tests, 14 web tests, monorepo TypeScript, targeted
  mobile/server ESLint, Android bundle export and whitespace checks. Isolated Atlas
  real-route integration covers Notify creation/deduplication, recipient counts,
  pagination-independent totals, foreign/mixed-owner batch rejection, input bounds,
  persistent/idempotent read timestamps, buyer/system notices and legacy DTOs. The
  random test database was removed. Native buyer smoke check confirmed zero badge
  hidden and bell navigation to the Notifications empty state in Marathi.
- Local API was restarted and development server remains running. Hosted backend
  deployment and updated standalone APK are still required; ensure the added
  existing-collection index through normal deployment. Seller/buyer end-to-end
  multi-device receipt/read, nonzero badge visual and large-font checks remain.

## 2026-10-28 - Fix voice permission handoff on Android

- Confirmed the connected Vivo backgrounded during permission acquisition,
  triggering cancellation before recording. The adapter now checks existing
  permission first; sessions preserve permission handoffs and wait for foreground
  before recording (five-second bounded wait after permission resolves).
- Actual recording backgrounding, navigation/manual cancellation, stale scope and
  late results remain guarded. Added regression tests for foreground recovery,
  explicit cancellation/timeout and backgrounding during recording.
- Verification: all 77 mobile tests, mobile TypeScript, targeted ESLint and
  whitespace checks passed. On the connected Vivo native development build,
  Android speech logs returned final transcript tomato; UI inspection confirmed
  Tomato in the search input, Vegetables selected and the Tomato product visible.
  Marathi speech, fresh permission denial/grant and other-device checks remain
  pending. Standalone APK redistribution requires rebuilding with this JS fix.

## 2026-10-28 - Native USB development and debugging

- dev:mobile:usb now starts the native development-client Metro server, forwards
  API/Metro ports and supplies the local API URL to that process without editing
  .env.local. It advertises IPv4 loopback while binding both IP families to avoid
  Windows IPv6-only localhost breaking adb reverse. Expo Go remains a separate
  explicit preview command. Updated mobile README with build/debug instructions.
- Verification: script syntax, whitespace, API health and both USB mappings passed.
  Java 17/arm64 Gradle debug build succeeded and installed on the connected Vivo
  V2439. Package is DEBUGGABLE; latest Marketplace rendered, and Metro /json/list
  exposed the phone's React Native debugger target. Development server left running.
- This verifies native development setup; microphone recognition and full feature
  acceptance are still separate device checks.

## 2026-10-28 - Relative request times

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Sent/received request cards show localized elapsed time (minutes, hours or days)
  beside their existing timestamp, reusing listing time labels. The existing clock
  refreshes elapsed time every 30 seconds and when returning from background.
- Verification: mobile TypeScript, targeted ESLint and git diff whitespace checks
  passed. Native layout checks remain pending.

## 2026-10-28 - Remove mobile seller-request message field

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Notify Seller no longer renders/restores message input or includes a message
  in newly prepared requests. My Requests hides sent/received notes and no longer
  requests includeMessages. Quantity, callback consent and notification cards stay.
- Existing staged payloads, including historical messages, retain their exact
  idempotency payload for safe retries; server compatibility/data are unchanged.
- Verification: 74 mobile tests, mobile TypeScript, targeted ESLint and git diff
  whitespace checks passed. Native popup and request-card checks remain pending.

## 2026-10-28 - Marketplace All Products and Product Details tabs

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Marketplace adds localized All Products using the existing unfiltered listing
  query. Existing product-group filters/counts remain; All Products has a plain
  label, avoiding an inaccurate sum that excludes unclassified legacy products.
  Content-sized filter items, 13px labels and single-line text keep English counts
  alongside labels in the horizontal scroll row.
- Product Details now lives in the existing tabs route group as a hidden route,
  retaining /product/[id] URLs and the existing role-aware tab buttons. Tab history
  supports returning to the previously visited tab. Contact/auth flows are retained.
- Verification: 74 mobile tests, mobile TypeScript, targeted ESLint, Android bundle
  export and git diff whitespace checks passed.
  Native back/tab navigation, contact-registration return and small-screen/font
  scaling checks remain pending.

## 2026-10-28 - Remove seller Draft filter

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- My Products now offers All, Active, Expired and Sold filters. Removed the
  Draft filter, its draft-only view and local draft-list query from this screen.
  Add/Edit draft persistence and pending-operation recovery remain intact.
- Verification: mobile TypeScript, targeted ESLint and git diff whitespace checks
  passed. Native interaction checks remain pending.

## 2026-10-28 - Edit product Cancel button

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Edit product now shows the existing localized secondary Cancel button below
  Save. It reuses Back navigation (previous screen, or My Listings fallback),
  preserving the local draft without submitting product changes. Disabled while
  saving or selecting a photo, consistent with the existing Back button.
- Verification: mobile TypeScript, targeted ESLint and git diff whitespace checks
  passed. Native interaction checks remain pending.

## 2026-10-27 - Settings village change updates product feeds

- Existing registered-user village confirmation now also persists the confirmed
  village through shared selectBrowsingVillage after saving the profile/session.
  Home and Marketplace react to that browsing selection using their existing
  query keys. Screen/UI and initial-registration browsing preservation unchanged.
- Verification: 74 mobile tests, mobile typecheck, targeted ESLint and whitespace
  checks passed. Native interaction verification remains pending.

## 2026-10-27 - Reusable read-only My Requests

Status: IMPLEMENTED - DEPLOYED/DEVICE VERIFICATION PENDING.

- ActivityScreen provides Sent/Notifications for buyers and Sent/Received/
  Notifications for sellers, using existing isSeller capability, APIs, pagination,
  theme and translations. The notification route opens Notifications. Header
  refresh, empty/loading/offline/error/retry and placeholder images are retained.
- Request cards are read-only; removed Call/Seen/Responded controls and status
  management. Quantity and optional message remain visible. Creation and server
  mutation APIs, coordinator screens and bottom navigation are unchanged.
- Existing request API optionally returns consented received buyer mobile with
  interest/availability/participant checks. Notifications optionally expose stored
  readAt, without marking records read. Older strict clients retain response shape.
  Existing collections are reused, without duplicate requests or a migration.
- Verification passed: 74 mobile tests, monorepo typecheck, targeted mobile/server
  ESLint, and isolated Atlas integration covering request ownership, seller sent
  history, consented/withheld phone, unavailable listing, notification ownership,
  read state and old response shape. Native small-screen/large-font visual checks
  and deployment remain pending. Deploy backend before updating mobile.

## 2026-10-27 - Optional Notify Seller message

Status: IMPLEMENTED - DEPLOYED/DEVICE VERIFICATION PENDING.

- Existing Notify Seller confirmation adds optional multiline Message / संदेश
  input, max 500 characters, using current Input styling. Empty notes are omitted.
  Notes restore and remain locked alongside quantity in pending request retries.
- Existing API validation, notification model/body, deduplication/idempotency and
  private request list support the note. My Requests displays it when returned;
  includeMessages=true preserves older clients' strict request-response shape.
  No new endpoint/channel/collection/index or real SMS feature was added.
- Quantity, consent, privacy, auth, availability and notification limits remain.
  Added message normalization/limit/retry and isolated persistence/read/conflict
  coverage. Deployment, updated mobile app and native keyboard/layout checks pending.
- Verification: full monorepo typecheck, mobile tests (73), web tests (14), isolated
  contact-access integration tests, targeted mobile/server ESLint and git diff
  whitespace checks passed. Deploy the backend before updating the mobile app.

## 2026-10-27 - Marketplace category filter counts

Status: IMPLEMENTED - DEPLOYED/DEVICE VERIFICATION PENDING.

- Existing Marketplace category labels/accessibility labels show English/Marathi
  formatted counts, preserving category icons/styles/actions. Missing/loading
  metadata shows a dash instead of a false zero.
- Listings aggregation adds product-group counts before productGroup/pagination
  filtering, honoring current search/category/village and visibility/own-offer
  rules. Marketplace opts in with includeProductGroupCounts=true; existing clients
  receive their original strict response shape. Shared optional schema/type updated.
- Added isolated real-route coverage for village, search, cross-category totals,
  pagination, zero groups, expiry/stock, own-offer exclusion and legacy responses.
- Backend deployment and mobile update/device visual checks remain pending.
- Verification: 72 mobile tests, full monorepo TypeScript, focused mobile/web
  ESLint and whitespace checks passed. Isolated real-route counts integration
  passed all scenarios above; the random test database was cleaned up. No app
  data was modified. Deploy backend first, then update the mobile client.

## 2026-10-27 - Direct-login browsing default and cross-village seller contact

Status: IMPLEMENTED - DEPLOYED/DEVICE VERIFICATION PENDING.

- First Village Selection Login clears saved browsing/product context before
  existing auth. OTP initializes from the registered profile and buyer/seller
  login without a product return opens Home. Product-return auth preserves
  browsing and returns to the same detail. No extra login-source flag or screen.
  Guest Contact Seller offers Login/Create account/Not now in the existing native
  popup, reusing current translated labels and form modes.
- Contact, Call/interested, Notify and authorized consented request callbacks
  use a listing-based eligibility helper without buyer-village/connection gates.
  Request canCall uses the listing's active village. Scoped reporting and all
  coordinator/connection operations retain their original helper/authorization.
- Availability, demo/self/active account/seller/listing village/category, stock,
  expiry, phone checks, quotas, no-store, quantity/consent, participant privacy and
  idempotency remain. Database profiles/products/registration data are unchanged.
- Added targeted isolated real-route cross-village contact tests and mobile
  direct-login/return-context coverage. Updated old contact-scope expectations.
- Deployment and native OTP/navigation/Call/Notify/Android Back checks pending.
- Verification: 72 mobile tests, 14 web unit tests, full monorepo TypeScript,
  mobile/web lint and whitespace checks passed. Focused real-route MongoDB
  integration passed unrelated Narayangaon/Kalamb guest browsing and authenticated
  contact/Call/Notify, both request callback directions, canCall, participant-only
  access, consent rejection/legacy callback privacy, self/demo/stock/status/expiry,
  active seller/listing village/category checks, blocked accounts and missing
  registered village contact. It also verified scoped reporting still rejects
  unrelated village reports and profile/connection data is unchanged.
- Tests used only random isolated contact databases, guarded and cleaned up.
  The broader listing integration's old village-denial assertions were updated
  but that full suite was not rerun for this change. No hosted deployment claimed.

## 2026-10-26 - Single browsing village through auth

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Removed separate guestVillage state/writes. Guest selection and header dropdown
  share browsingVillage and its existing SQLite key; legacy guest metadata is a
  read-only startup fallback. Registered village stays in the authenticated profile.
- Central session publication preserves browsing selection and initializes it
  from the registered village only when absent. Startup hydrates the choice before
  restoring auth. Login/OTP and the existing pending-product return preserve it.
  Profile village confirmation no longer writes a second browsing/guest setting.
- Home/Marketplace use existing sourceVillageId plus exact villageId filtering.
  Removed the independent connected-village chips in favor of the existing header
  dropdown. Search/category/voice/card/pagination UI remains. Village-keyed queries
  refresh on manual changes; registered village and protected-contact scope stay.
- Logout clears canonical/legacy browsing settings after pending writes and clears
  auth/context before returning to the existing first village screen.
- Updated coverage for fallback/direct login, guest product-return login with a
  different registered village, token refresh, restart/legacy metadata, exact feed
  parameters, profile isolation, logout cleanup and outstanding selection writes.
- Native Android flow, hardware Back and storage across device restart pending.
- Verification: all 71 mobile tests, mobile/web TypeScript, mobile lint, focused
  lint on the final helper/session/store/test changes and whitespace checks passed.
- Isolated real-route MongoDB checks passed selected-village guest/authenticated
  reads, registered-profile isolation and contact protection, plus existing request
  privacy/idempotency checks. The broader listing suite stalled in its remaining
  checks and was stopped after more than 10 minutes; no full-suite pass is claimed.
  Its exact random test database was verified and removed; app data was untouched.

## 2026-10-26 - Temporary login/registration OTP request-limit bypass

Status: IMPLEMENTED - HOSTED/DEVICE VERIFICATION PENDING.

- User-approved temporary OTP_REQUEST_LIMITS_ENABLED=false source constant skips
  send-phone/send-network quota calls and resendAt matching; response resendAt is
  immediate so the existing mobile resend control follows it. Restore the single
  constant to true to re-enable the original checks. No environment flag, package,
  SMS implementation, production-counter deletion or unrelated auth change.
- Provider generation/sending, OTP hashing/expiry/consumption, wrong-attempt and
  verification-network limits, account validation, registration and sessions stay.
- Extended isolated auth integration to cover >30 immediate registration sends
  despite pre-existing full counters, repeated login sends, latest-challenge
  verification and preservation of verification/account security checks.
- Hosted deployment and physical-device login/registration remain pending.
- Verification: 14 web unit tests, web TypeScript, focused ESLint and whitespace
  checks passed. Isolated MongoDB auth integration passed registration and village
  confirmation, >30 immediate issuance requests with exhausted counters, repeated
  existing-account login, preserved profiles/roles, session refresh/logout,
  concurrency/single-use, invalid/expired OTP, attempt/network verification limits,
  unknown/blocked/deleted account rejection and configured production test sessions.
  Only the random test database was created and cleaned up; app data was untouched.

## 2026-10-26 - Logout to first village selection

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Successful shared logout revokes the session, clears secure credentials and
  legacy tokens, resets authenticated state/drafts/challenge/contact return,
  clears query cache and dismisses navigation history before replacing it with
  the existing first village selection screen. SQLite clears only guest/browsing
  village settings. Database accounts, profiles, listings and local product drafts
  remain intact. Storage/revocation failures retain the existing retry/error flow.
- Removed history-flag startup/tab redirects to Login. The first village screen
  uses Continue and the exact bilingual Already Registered? Login text link below
  it. Login needs no village selection, uses the existing auth mode and preserves
  existing unknown-number rejection, OTP and buyer/seller permissions restoration.
- Added buyer/seller cleanup/relogin, restart-routing and storage-failure coverage.
  Native Android Back, SecureStore/SQLite restart and visual checks remain pending.
- Verification: all 68 mobile tests, mobile TypeScript, mobile lint and diff
  whitespace checks passed. No backend or database changes were needed.

## 2026-10-26 - Buyer/seller My Requests header

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Buyer/seller Activity page title is My Requests / माझ्या विनंत्या. Removed
  the repeated Requests section title and moved the existing refresh action to
  an accessible header icon, preserving offline/busy/fetching restrictions and
  received-notification refresh. Embedded/coordinator request views stay intact.
- Reused the scene header with an optional action slot; other headers are
  unchanged. Native layout and refresh interaction remain unverified.
- Verification: mobile TypeScript, focused ESLint and diff whitespace checks
  passed.

## 2026-10-26 - My Products seller header and actions

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- My Products derives seller first/last names and localized registered village
  directly from the reactive session profile; legacy display name is a fallback.
  No duplicate data, new APIs or database writes were introduced.
- Moved the existing New Product action below the filter tabs and above both
  listing/draft views, with the same Add Product navigation. Removed this page's
  Marketplace shortcut. Mark as Sold now has a 2px theme-green outline,
  transparent background, existing rounded corners and dark text/icon.
- Follow-up: hide the upper New Product button whenever the confirmed
  first-product empty state is visible, retaining its Add first product action.
- New Product is compact and right-aligned above the listings instead of
  stretching across the screen (user-requested layout follow-up).
- Existing product cards, action handlers, confirmation dialogs, menus, filtering,
  pagination, refresh, offline restrictions and translations are retained.
- Native small-screen/Marathi layout and profile-update checks remain pending.
- Verification: mobile TypeScript, focused ESLint on MyListingsScreen and diff
  whitespace checks passed. Product mutation handlers were unchanged.

## 2026-10-26 - Registered buyer/seller default browsing village

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Login/account switch and app startup default buyers/sellers to their registered
  village instead of an old device browsing preference. Home and Marketplace
  retain one shared center and allow manual selection during the launch.
- Same-account session refresh preserves a manual choice. Guest/coordinator
  persistence, registered profile data and contact scope remain unchanged.
- Added coverage for buyer/seller login, startup restoration, manual selection,
  token refresh, account switching and guest/coordinator defaults.
- Verification: all 66 mobile tests, mobile TypeScript, focused ESLint and diff
  whitespace checks passed. Physical-device login/restart/feed checks pending.

## 2026-10-26 - Guest header sign-up prompt

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Guest Home hides the sign-in arrow. Shared guest profile button on Home and
  Marketplace opens a native localized "Please sign up first" popup with Sign up
  and Not now. Not now keeps browsing; Sign up clears a stale contact return,
  explicitly selects registration mode and opens the existing registration form.
- Signed-in notification/profile actions and browsing-village selection remain.
  Added English/Marathi copy and documented the approved onboarding entry.
- Guest Settings now places Create account first as the primary highlighted
  button, followed by Sign in as a secondary button (user-approved follow-up).
- Guest Contact seller and Become a seller now reuse the header's localized
  Sign up / Not now popup. Confirmation opens registration with product return
  for Contact seller, and login mode for Become a seller as requested. Dismissal
  leaves auth and navigation state unchanged. Native interaction remains pending.
- Verification: mobile TypeScript, focused ESLint on the changed mobile files,
  all 65 existing mobile tests and git diff whitespace checks passed.
  Physical-device popup, dismissal and registration navigation remain unverified.

## 2026-10-25 - Optional product photos in Atlas GridFS

Status: IMPLEMENTED - DEPLOYED APK/DEVICE VERIFICATION PENDING.

- New product photo uploads use the existing Atlas/Mongoose connection and
  GridFS, including NODE_ENV=production. New uploads never write server files.
  Reusable listing-photo-storage service and GridFS adapter retain the existing
  upload response/key/URL contract; no dependencies or Express server were added.
- Existing picker/preview/Add/Edit layouts remain. Optional English/Marathi label
  and Remove photo action reuse existing components; supported picker compression
  uses quality 0.7, and server resizing/metadata removal/WebP compression applies
  before storage. PNG selection can remain lossless before network upload.
- Create without photo remains valid. Omitted edit photos preserve the old key
  and image ID; replacement attaches the new image, explicit removal clears both.
  Existing default placeholder and marketplace/owner/detail display remain shared.
- Listing.photoImageId stores the GridFS ObjectId alongside photoObjectKey. The
  manifest validates upload owner and preserves immutable operation replay. Upload
  streams use unique attempt IDs before atomic publication. Attachment/deletion
  share a manifest transaction lock; unused-image DELETE is owner-only, retryable,
  and rejects photos referenced by any listing, including inactive/history rows.
  Replacements/removals do not automatically delete existing image bytes.
- Legacy asset/CDN references remain. migrate:listing-photos supports dry run and
  --apply: copies referenced legacy local uploads to GridFS, backfills image IDs,
  and retains original files and keys. No live application migration was run.
- Verification: 65 mobile tests, 14 web unit tests, full monorepo typecheck, mobile
  and web lint passed. Isolated MongoDB CRUD integration passed production-mode
  upload/read, malformed/oversized/unauthenticated rejection, idempotency/conflict,
  WebP resizing/metadata stripping, optional create/edit, image-ID persistence,
  unchanged-photo preservation, removal, in-use/non-owner deletion rejection,
  explicit deletion replay, no upload filesystem writes, and legacy migration
  with originals retained. The final expanded integration run also passed
  simultaneous duplicate uploads (one published file), replacement with a new
  image ID, preservation of the old upload, and explicit deletion of both files.
  Test fixtures were updated with existing profile names and the language argument
  required by the current APIs; no product business rules changed for fixtures.
- Remaining: deploy backend, run legacy migration on the computer holding source
  files if needed, rebuild APK for new optional copy/removal control, and verify
  shared-APK uploads/display across physical devices. No deployment or APK build
  is claimed. Interrupted pre-publication writes may leave unreferenced GridFS
  files; no automatic destructive cleanup is enabled. Profile photos are unchanged.

## 2026-10-25 - Separate mobile login and registered-device logout

Status: IMPLEMENTED - DEVICE VERIFICATION PENDING.

- Existing send-otp API validates mobile-only login against an active existing
  account after network/phone throttles. Unknown numbers get REGISTRATION_REQUIRED
  without issuing a challenge. Verification cannot create an account for login,
  including account deletion between request and verification. Named registration
  payload and configured test OTP 123456 are preserved.
- Existing SQLite settings persist a non-sensitive has-authenticated flag through
  logout; existing secure sessions migrate it. Logout clears tokens, session, auth
  drafts/challenge, pending product return and query cache and opens Login. App
  restart on that device opens Login. First-time/new-device guest onboarding and
  explicit Sign in remain. Buyer Home / seller My Listings / coordinator Manage
  routing and requested product return are retained, with existing unfinished
  village onboarding still enforced after authentication.
- Reused components, Zustand, SQLite, SecureStore, API schemas, rate limits and
  Marathi/English errors. No account/listing deletion, dependency install or user
  schema change. Auth changes are in mobile session/preferences/navigation and
  server/services/mobile-auth.ts; tests and onboarding/API/security docs updated.
- Verification: 64 mobile tests, 14 web unit tests and full monorepo typecheck
  passed. Mobile and web lint and git diff whitespace checks passed.
  Isolated MongoDB mobile integration passed: named registration, seller
  profile/permissions restoration, unknown/inactive rejection before OTP, repeated
  unknown-number throttling with zero challenges, deleted-account login rejection,
  invalid/expired OTP, concurrency, session rotation/logout and legacy identities.
  Updated stale integration village-save calls to the current object contract.
- Not yet verified: physical-device/APK navigation, hardware Back, actual native
  SQLite/SecureStore across restart and live deployment. No APK built or backend
  deployed by this change. Existing SMS provider remains unfinished; approved test
  OTP works only when explicitly configured. The explicit unknown-number response
  reveals account existence; phone/network limits mitigate rather than eliminate
  distributed enumeration. Existing logout network failure retains the session
  and reports an error so server revocation can be retried.

# Temporary hosted fixed-OTP testing — 2026-10-23

- Explicit user-approved exception: removed production-environment blocks on
  configured test OTP generation/verification, bearer-session authentication,
  refresh and mobile-change OTPs. OTP_PROVIDER=test and OTP_TEST_CODE=123456
  can now serve remote APK testers on the existing deployment/database, for
  all mobile numbers without an allowlist. No real SMS is sent or claimed.
- Existing secret validation, hashing, expiry, single-use consumption, attempt
  limits, throttles, active-account checks, logout and contact/role/admin
  authorization remain. Disabling the provider blocks new test OTPs; existing
  sessions retain normal expiry/revocation behavior. Photo storage gates stay.
- Verification: 14 web unit tests, isolated profile/auth integration (including
  NODE_ENV=production login, wrong-code rejection, authenticated reads, refresh,
  logout and mobile-number change), web TypeScript and focused ESLint passed.
  Test writes used only the isolated random DB/photo directory and were cleaned.
- Deployment pending: set the test-provider/code and a valid MOBILE_AUTH_SECRET
  in Vercel and redeploy these backend changes. The same API URL requires no
  APK rebuild. Real SMS integration and removal of this temporary mode remain
  future work. The older broader onboarding integration suite has pre-existing
  stale profile-call expectations and was not used for this verification.

# Add/Edit shelf-life dropdown labels — 2026-10-23

- Shared Add/Edit Product category options now append the existing backend
  defaultShelfLife in brackets, including the selected dropdown value. Marathi
  localizes day/standing labels and digits; durations are not hardcoded.
- Display-only change; listing expiry and category saving are unchanged.
  Mobile TypeScript and focused ESLint passed. Phone visual check pending.

# Independent Home/Marketplace browsing village — 2026-10-23

- Both headers share a location/chevron control and existing searchable village
  picker, loading active backend villages with bilingual search and pagination.
  Selection is synchronized in the global store and persisted separately as
  SQLite `browsing-village`, with validated startup recovery and ordered writes.
  Failed saves retain the old choice. No registration/profile/assignment writes.
- Home, Marketplace and product-detail queries use the browsing source; existing
  Marketplace chip/voice scope follows it. Signed-in listing GETs now honor the
  validated active source while preserving public DTOs, manual discovery links,
  own-offer exclusion and registered-account contact/write authorization.
- Verification: all 63 mobile tests, isolated listing/contact integration,
  workspace TypeScript, focused mobile/web ESLint and Android export passed.
  Tests cover restart/write-failure recovery, cross-tab ordering, registered
  village and assignment isolation, unrelated-village reads and a failed contact
  scope-override attempt. Device layout/keyboard/scroll/restart checks remain
  pending. See `03-api/BROWSING_VILLAGE.md` for behavior and defaults.

# My Profile with protected registered names — 2026-10-23

- Replaced Settings' Update profile placeholder with `/my-profile`, following
  the supplied form/card reference and reusing current theme/components.
  Existing User.firstName/lastName are read-only; there is no Full Name input
  or duplicated name storage. Unknown legacy name parts remain unknown.
- Self-only profile GET/PATCH adds optional address, alternativeMobile and
  occupation on User. Save strictly rejects registered-name, primary-phone,
  role/ID and photo mutations, with optimistic version conflict handling.
  Existing User.name remains the display source throughout account/seller
  screens. No names, capabilities or application records were migrated.
- The user explicitly approved the missing full-profile implementation,
  including new mobile-change OTP and photo functionality. Mobile changes
  use separate user/old-number-bound hashed challenges, throttles/attempts/TTL,
  transactional one-time consumption, uniqueness rechecks, old login-challenge
  invalidation and other-device session revocation. Registration is unchanged.
- Photo updates reuse the existing picker/upload/provider with owned-reference
  attachment, stable operation keys and durable account-scoped pending-photo
  recovery. Existing village change is reused. Address/phone profile reads stay
  in memory; there is no persistent offline profile-text draft/write queue.
- Verification: workspace TypeScript, focused mobile/web ESLint, all 59 mobile
  tests, isolated profile/OTP/photo integration and existing listing/contact
  integration passed. Android JS export passed. Profile integration uses only
  a fresh random DB and checked temporary photo directory, then cleans both.
- Device layout, native camera/gallery, OTP interaction and photo restart
  recovery remain pending. Existing OTP and upload/storage providers support
  local development only; real SMS and production object-storage wiring remain
  launch gates. See `03-api/MOBILE_PROFILE.md` for contracts and limitations.

# Product registration return and seller actions — 2026-10-23

- Seller-card styling follow-up: the phone sits directly beneath the village
  in the seller text column; Call/Notify outlines use the existing light-green
  theme color. Mobile TypeScript and focused ESLint passed; phone visual check
  remains pending.
- Product Details consumes the pending product destination only when focused
  with a confirmed account village. OTP waits for guest-village confirmation
  before redirecting, so intermediate session updates cannot lose the product
  destination or navigate prematurely to village selection.
- The existing Seller Information card automatically reads authorized contact
  details and shows equal-width outlined Call/Notify buttons with phone/bell
  icons. The shared Button gained an optional transparent outline variant.
  Call reuses the existing interest/dialer flow; Notify retains the existing
  quantity/consent confirmation and durable request behavior.
- Mobile TypeScript, focused ESLint, diff whitespace and all 56 mobile tests
  passed, including a regression for product-return preservation through
  session publication/registration cleanup and priority over role home routes.
  Full OTP return, card appearance, native dialer and notification interactions
  remain pending verification on a phone. No backend or database changes.

# Guest Contact seller sign-in popup — 2026-10-23

- A guest tapping Contact seller on Product Details sees a native "You need
  to sign in first" popup with Sign in and Not now, localized in Marathi and
  English. Sign in opens Create your account and sets the existing product
  return destination. Cancel/dismiss keeps the product open without starting
  registration. Signed-in contact behavior remains unchanged.
- Mobile TypeScript, focused ESLint and all 55 existing mobile tests passed.
  Popup layout and button navigation still need verification in Expo Go.

# Searchable village dropdown — 2026-10-23

- Get started and signed-in village selection share a compact name-only picker.
  Marathi/English search is debounced and sent to the existing village endpoint;
  changing the search resets pagination and hides stale results while waiting.
  The picker loads 20 results per page automatically as the user scrolls.
- Taluka/district appear only for duplicate names among loaded results. The
  selected field displays only the village name. Existing location suggestions,
  manual fallback, offline/error/retry behavior and confirmed selection remain.
- Mobile TypeScript, focused ESLint and all 55 existing mobile tests passed.
  Native keyboard, scrolling and duplicate-name visual checks remain pending
  on a phone. No dependencies, API contracts or database records were changed.

# Guest API database startup fix — 2026-10-23

- Guest requests now initialize the mobile database connection before querying
  models. Previously optional authentication returned before connecting, so a
  first guest village read could hit Mongoose's buffer timeout and return 500.
- The focused isolated MongoDB startup integration passed: the first guest
  village read connects without prior sign-in, returns active villages only,
  and still rejects an invalid bearer token. Web TypeScript passed. The running
  LAN village endpoint returned HTTP 200 with 20 villages (21 total).
- The existing broader mobile integration remains outdated: it passes a string
  to `saveMobileVillage`, which now takes an object, and stopped with
  `VILLAGE_UNAVAILABLE`. That suite was not changed. Phone verification remains
  pending; no configured application database records were changed.

# Create account names before OTP — 2026-10-22

- Create account collects first name, last name and mobile number, then OTP.
  Sign-in still asks for the mobile number only. After a new account is
  verified, the guest's saved village is confirmed and the app returns to the
  product that opened registration, revealing the seller's phone. A signed-in
  buyer already sees that phone. Back from Create account returns to Home.
- A signed-in seller opens My Products, and a coordinator opens Manage.
  Buyers still open Home. A product chosen before registration still opens
  that product first.
- Phone visual check remains pending. Mobile typecheck and 54 mobile tests passed.

# Guest browsing — 2026-10-22

- Get started now keeps the language and adds a village dropdown. A guest with
  a saved village opens Home, Marketplace and Product Details without an
  account. Seller, coordinator and activity tools stay signed-in only.
- Contact seller opens the existing registration or sign-in screen. After the
  account has a village, navigation returns to that product and the existing
  contact read reveals the phone. Call and in-app notify stay available to the
  signed-in buyer.
- Public listing, village and product-master reads accept a missing bearer
  token. Guest listing responses use the existing public DTO, so seller phone
  numbers are not included. Contact and listing writes remain authenticated.
- The guest village is stored in SQLite beside the language. Mobile typecheck
  and 53 mobile tests passed. Web typecheck and the listing integration test
  passed, including a guest read that contains no seller name or phone and a
  rejected guest contact read. Phone visual checks remain pending.

# Direct seller details on Product Details - 2026-10-21

- Removed this screen's Report Product button and Interested-first contact step.
  Seller name, phone and listing village now appear below Description, with Call
  Seller and Notify Seller inside the same card. Existing Marathi/English copy,
  quantity/consent confirmation, offline feedback and retry controls are reused.
- Added authenticated no-store GET /listings/:id/contact, reusing transactional
  eligibility checks and contact-read rate limiting. Viewing writes no interest
  or notice. Call and confirmed Notify record interest explicitly; existing
  interested endpoints remain compatible and contacts are never persisted locally.
- Verification: isolated MongoDB listing/contact/notification integration passed,
  including new direct-read auth/origin/visibility/self/invalid-phone/rate-limit
  checks and no interest/notification side effects. All 20 mobile dashboard tests
  passed. Workspace TypeScript, focused mobile/web ESLint and diff whitespace
  checks passed. Native layout, dialer and notification-sheet checks remain
  pending on a phone.

# Product form fields — 2026-10-21

- Add, edit, and product details no longer show minimum quantity, available
  until, approximate distance, or pickup. New and edited listings still keep
  the existing saved expiry, minimum, and pickup values. Phone visual check
  remains pending.

# Registration names on village selection — 2026-10-21

- Account registration and sign-in ask for the mobile number only. After OTP, a
  new account enters first and last name on the village screen; both are saved
  with the confirmed village. Accounts that already have names only choose a
  village. Phone visual check remains pending.

# My products expiry filter — 2026-10-21

- The My products status tabs replace Low stock with Expired. The tab loads
  this seller's expired listings, including active listings whose expiry time
  has passed, and shows the inventory expired count. Product cards follow the
  existing theme: a status pill with a dot, and Mark as Sold for active stock
  through the existing sold-out API. Phone visual check remains pending.

# Marketplace product grid — 2026-10-21

- Marketplace listings render as a two-column card grid. Each card shows the
  photo, name, price, quantity and village, and the whole card opens product
  details. Posting age is on the product details screen. Home cards no longer
  show posting age. Phone visual check remains pending.

# Product Master - 2026-10-21

- Marketplace listing cards now show posting age in minutes, hours or days using
  the listing's original creation time and existing Marathi/English translations.
  The existing listing clock refreshes the age while the screen remains open.
  Focused ESLint and mobile TypeScript passed; native visual check pending.
- Marketplace voice search: installed Expo SDK 57-compatible native speech
  recognition, enabled microphone/speech permissions and Android service queries,
  and connected the existing mic to mr-IN/en-IN recognition with localized
  permission/service/network/no-speech errors, settings recovery, listening/cancel
  UI and bounded recording. Native-module absence preserves manual search.
  Final text uses Product Master/cache plus lightweight phrase/plural matching,
  populates the search field and selects the known product group. Existing
  listing API expands exact active master names to paired names/product IDs for
  historical single-language rows without changing data or visibility rules.
  Cancellation covers permissions in flight, late callbacks, blur/background,
  manual input and language/account changes. Workspace TypeScript, focused
  mobile/web ESLint, 53 mobile tests, listing and Product Master API integrations,
  Expo permission introspection, merged Android permissions and Android JS export
  passed. The arm64 Android debug APK built successfully with the speech module.
  The first native attempt exhausted C: disk space; its new version cache was
  relocated to ignored E: `.gradle` storage, existing dependency/wrapper caches
  were copied, and the retry passed. Metro excludes `.gradle` build caches while
  preserving Expo defaults. Existing SDK emulator metadata/deprecation warnings
  remain. Expo's dependency check reports four pre-existing recommended
  patch upgrades (expo/constants/linking/router), left outside this change.
  Phone speech accuracy/permission behavior and native iOS acceptance remain
  pending. See `docs/03-api/VOICE_SEARCH.md` for rebuild/setup instructions.
- Coordinator role visibility: mobile profile/session responses now expose the
  active admin-granted `isCoordinator` capability separately from assigned
  villages. Navigation and identity prioritize Coordinator even while village
  assignment is pending; Manage/Activity show a localized pending state without
  issuing scoped requests. Existing sessions retain assignment-based fallback.
  Foreground/30-second profile refresh syncs both role and assignments; server
  authorization still requires an explicit active village assignment. No account
  roles or village assignments were changed in the configured application DB.
  Workspace TypeScript, focused mobile/web ESLint, all 44 mobile tests and the
  isolated coordinator API integration passed, including role-only identity,
  denied unassigned work, assignment discovery and role revocation using the
  same bearer session. Native visual verification remains pending.
- My Products simplification: removed Total products/Active summary cards and
  the Filter / Sort control and modal. Existing status tabs and bilingual search
  remain, using default newest ordering. Added the Marketplace-style microphone
  icon with its localized unavailable message; speech recognition is pending.
- Marketplace header uses a subtle village illustration confined to the right
  of the top row over a plain cream base, preserving the soft green and yellow
  palette. Brand and search remain; the village is a static label with no
  dropdown. Notification and initials/profile controls have been removed from
  this header, leaving room for the right-side farm illustration.
  The village label sits at the right edge and the brand tagline stays on one
  line in both languages.
  Native visual check pending.
- Activity/Settings art placement: PageSceneHeader now uses the existing
  soft-green/yellow village scene as a full-header background over a cream base,
  at reduced opacity. The artwork's quiet left area keeps the page title and
  subtitle readable, with the farm scene on the right. Native visual check pending.
- Activity/Settings header correction: Home retains the personal identity
  header. Activity and Settings now reuse only its village landscape behind a
  Product page style back button, localized page title and subtitle. Name,
  greeting, role, location, bell and avatar are absent from these page headers.
  Buyer/seller and coordinator Activity use the same treatment; coordinator
  assigned-village controls and Activity actions remain below. The standalone
  notifications/back route keeps its own navigation. Native visual check pending.
- Shared identity-header reference follow-up: Home, Settings and Activity now
  share a compact, full-width mint header with generated village landscape,
  actual greeting/name/role/location, notification bell and initials avatar.
  Coordinator Activity opts into the same header while retaining its assigned
  village controls and scoped activity. The standalone notifications/back screen
  retains its existing navigation. Typography wraps for long names/Marathi and
  does not insert sample badge counts. Mobile TypeScript, focused ESLint, all 43
  mobile tests and Android export passed. Native visual acceptance remains pending.
- Seller reference follow-up: replaced native-shape header art with a bundled
  generated farm/vegetable-crate scene. Added real Total products/Active summary,
  bilingual debounced product search, sort options and counted All/Active/Drafts/
  Low stock/Sold out tabs. Orders and sales tiles are omitted. Owner API filters
  search before pagination and scopes inventory counts to the authenticated
  seller. Low stock uses minimum purchase quantity (one-unit fallback). See
  `docs/03-api/SELLER_PRODUCTS.md`. Workspace TypeScript, focused mobile/web
  ESLint, all 43 mobile tests, Product Master/seller read integration, existing
  listing CRUD integration and Android export passed. Native visual acceptance
  remains pending.
- Seller Products header follows the supplied reference: localized title and
  stock-management subtitle, Home back action, and a subtle native countryside /
  produce-crate illustration on the right. Existing cream/soft-green/yellow
  tokens are reused. Marketplace/Add actions and the three working status tabs
  remain below; no total-order or total-sales tiles are included. Native visual
  and large-text acceptance remains pending.
- Seller text follow-up: bottom tab uses Products / उत्पादने, with Marathi
  product wording and shorter edit/delete actions. Tab and shared button labels
  use native font metrics with vertical padding instead of tight fixed line
  heights; tab bar reserves extra scalable height. Seller headings/status tabs
  have extra glyph room. Native Marathi clipping/large-text acceptance pending.
  Add/Edit description is now the last field, before submission feedback/actions.
- Category-label follow-up: Add/Edit dropdown removes the Default Shelf prefix,
  retaining the configured duration in parentheses. Marathi replaces day/days
  with दिवस; existing form styling and stored category values are unchanged.
- Added category-free ProductMaster model/repository/service, unique code index,
  validated insert-only import CLI and authenticated active-only bilingual API.
  Supplied JSON is preserved verbatim; configured application database import
  inserted 151 and verified 151. Second apply inserted 0, matched/verified 151.
- Seller/farmer Add/Edit use the existing dropdown styling with bilingual search,
  localized labels, automatic name/group/default-unit selection, persisted
  productId and saved edit prefilling. Server owns linked identity metadata.
- Legacy no-ID listings, staged requests, Admin categories, lifecycle, ownership,
  versions, contacts and filters remain compatible. No listing migration or
  inferred links. Raw catalog groups and exact Marketplace filters are retained.
- SQLite reference cache supports offline drafts and network fallback with clear
  status. Native visual/keyboard/accessibility acceptance remains pending.
- Verified: workspace TypeScript, focused mobile/web ESLint, 43 mobile tests,
  14 web unit tests, isolated Product Master integration and existing listing
  CRUD/read integrations passed. Android export and web production build passed;
  web build reports an existing dynamic filesystem tracing warning in the local
  photo provider. See `docs/03-api/PRODUCT_MASTER.md` for API/import contracts.

# Marketplace village product filters — 2026-10-21

- Added All and per-village chips below Marketplace category icons, showing the
  saved source village and confirmed active nearby villages with server counts.
  Selected chip narrows products without changing the account's saved village.
- Listing API accepts optional villageId limited to current discovery scope.
  villageCounts respects search/group/stock/seller/category/own-offer visibility
  across eligible villages before village selection/pagination. Zero-count villages
  remain selectable, and disconnected/foreign village requests are rejected.
- Query keys include the selected filter; account/source changes reset its
  effective value. Missing historical villageCounts defaults to an empty array.
  Native chip/count/selection/scroll acceptance remains pending.
- Verification: workspace TypeScript, focused mobile/web ESLint, all 39 mobile
  tests and isolated listing/coordinator integrations passed. Checks cover exact
  village results, category/search counts, pagination, zero-count villages,
  foreign-village denial and loss of filtering access after disconnection.

# Marketplace branded village header — 2026-10-19

- Header simplification: Marketplace shows only a plain village name/location
  icon, with no dropdown, chevron, district/taluka subtitle or village-change
  action. Search placeholder is now Search products / उत्पादने शोधा, with explicit
  single-line input and shrink-safe sizing. Device visual check pending.
  Mobile TypeScript and focused ESLint passed for this text/layout revision.
- Replaced the plain Marketplace heading/village row with a compact countryside
  banner using the existing Gaavli mark, localized tagline, selected village and
  taluka/district dropdown, notification bell and initials avatar. Search is below
  the row inside the banner with a selected-language product-category placeholder.
- Existing village, Settings and protected notifications navigation is reused.
  No sample identity/location/count is added. Category filters, API search,
  microphone availability message, offline states and listing navigation remain.
- Mobile TypeScript, focused ESLint, all 39 mobile tests and Android export passed.
  Native banner/long-location/large-text/keyboard acceptance remains pending.

# Marketplace illustrated categories and Homemade group — 2026-10-19

- Replaced Marketplace's All/text chips with five circular colorful icon filters:
  Vegetables/भाजीपाला, Fruits, Grains, Dairy Products and Homemade Products.
  Vegetables starts selected; localized 14px labels, selected ring and horizontal
  scrolling preserve readable category controls. Existing search/listing/detail
  navigation and offline/query behavior remain.
- Added `homemade` to shared product-group types, search/create/edit validation,
  Listing enum and mobile Add/Edit/draft options. It uses the existing exact
  server group filter. Legacy null/Other records and shelf-life categories remain
  unchanged; no application data migration or sample records were added.
- Native icon/font/scroll/category-switch acceptance remains pending.
- Verification: workspace TypeScript, focused mobile/web ESLint, all 39 mobile
  tests and isolated listing-read/CRUD integration passed. Added Homemade query,
  search, pagination, create/replay, edit and draft/owner round-trip checks.

# Shared identity header on Home and Settings — 2026-10-19

- Header spacing follow-up: removed the fixed minimum height, reduced vertical
  padding and role-to-village gap, and shortened the village row's visible height
  with extra touch padding. Existing font sizes remain. Device check pending.
  Focused ESLint passed; no new tests were added for this spacing-only change.
- Added shared `AccountHeader` with saved display name, localized greeting/role,
  initials avatar, notification bell and village/taluka/district. Existing local
  countryside artwork and font/theme styles provide the supplied reference's
  visual treatment. Role precedence mirrors native navigation: active coordinator
  assignments, then seller, then buyer. No names or unread counts are fabricated.
- Home replaces its old village/greeting blocks; Settings replaces the duplicate
  identity card. Existing marketplace, settings, language, logout and seller actions
  remain. This supersedes earlier unchanged Home/Settings header wording.
- Header village opens the existing selector and avatar opens Settings. The bell
  opens protected `/notifications`, reusing existing Received activity/notifications
  via an optional ActivityScreen initial direction. Existing Activity tab defaults
  remain unchanged; no notification API or new unread-count semantics were added.
- Mobile TypeScript, 39 mobile tests and focused ESLint passed. Added identity,
  role precedence/revocation, initials and selected-language location checks.
  Android export also passed with the new shared header and notifications route.
  Native visual/large-text/header-navigation acceptance remains pending.

# Manage compact header and three summary cards — 2026-10-19

- Filter readability adjustment: use existing 13px description typography with
  semibold text, no automatic shrinking, and allocate pill widths by label length.
  Reduced padding/gaps keeps three pills on one row. Long labels stay single-line
  with full accessibility labels. Supersedes the earlier 11px badge text.
  Focused ESLint passed. Native visual acceptance remains pending.
- Add Village filter spacing: all three pills share one non-wrapping row, using
  existing compact badge typography, smaller horizontal padding and single-line
  labels. Marathi GPS label shortened to जवळची गावे; the accessibility label
  still describes GPS discovery. Native narrow-screen/large-text check pending.
  Focused ESLint passed; no new tests were added for this styling/text change.
- Connection removal now uses a custom centered confirmation popup matching the
  supplied reference: pale red circle/trash icon, localized question, selected
  village name/explanation, red Yes and secondary No. Existing font styles and
  server-scoped removal/recovery are reused. A submit lock/loading state prevents
  repeated deletion; No dismisses without a write. Failures surface through the
  existing page recovery UI. Mobile TypeScript, focused ESLint and all 38 mobile
  tests passed. Device modal/large-text/back acceptance remains pending.
- Manage spacing revision: removed space-evenly/flex expansion between action
  tiles and reduced the gaps to 12px, with 8px above Quick Actions. This supersedes
  the earlier full-height distribution. Device visual acceptance remains pending.
  Focused ESLint passed; no new tests were added for this spacing-only change.
- Village three-dot menu now contains only Remove connection. Selecting it asks
  whether to delete the connection, with localized Yes/No buttons; only Yes calls
  the existing scoped DELETE. Both villages/listings remain intact. Existing
  theme/typography retained. Mobile TypeScript, focused ESLint and all 38 mobile
  tests passed; native menu/confirmation visual acceptance remains pending.
- Add Village now uses the requested pill filters: actual source Taluka name
  (default), Other Talukas, Nearby by GPS. Existing theme/typography reused;
  selected-language labels preserved. Other Talukas filters other populated
  talukas in the source district on the server before search/count/pagination.
  GPS switches only after permission/location succeeds; regional pills clear GPS.
  Workspace TypeScript, focused mobile/web ESLint, all 38 mobile tests and isolated
  coordinator integration passed, including other-taluka exclusion, district
  boundaries, search and pagination. Device visual/GPS acceptance remains pending.
- Typography/language follow-up: village screens reuse existing headings,
  card titles, descriptions, input and button styles. Removed bilingual village
  names; coordinator subtitle and Quick Actions follow the selected language.
  Existing server-side source Taluka/District filtering remains in use, with the
  active area shown and the GPS radius cleared when changing area. Native visual
  and font-size acceptance remains pending.
  Verification: mobile TypeScript, focused ESLint, all 38 mobile tests and a fresh
  isolated coordinator integration run passed, including area/search/pagination.
- Add Village picker now follows the supplied multi-select reference: compact
  title/count, search, All/Taluka/District filters, checkbox rows and fixed bottom
  selected-count/Add (N) bar. Choices persist across queries/pages during a visit.
  Candidate area filters apply on the server before pagination; confirmed bulk
  selections reuse sequential durable idempotent writes and stop on partial or
  uncertain failure. Confirmed choices clear, remaining choices stay selected.
  All-confirmed success returns to connections. Distances use actual API data;
  GPS is explicitly requested through the locate icon. Native visual, keyboard,
  large-text and multi-select transition acceptance remain pending.
  Verification: workspace TypeScript, focused mobile/web ESLint, all 38 mobile
  tests and isolated coordinator integration passed. Added partial-failure/retry
  coverage and server area-filter/search/pagination checks. Final footer/search
  layout adjustment also passed focused ESLint; no device visual check was run.
- Village Connections reference layout: compact Back/title, green source-village
  card, connected total and Add village action. Confirmed zero connections show
  the first-village empty state; nonzero results show compact rows and overflow
  removal with the existing confirmation. Add/remove invalidation and focus
  refresh drive transitions; server errors/loading do not show false empty states.
  Actual distance is shown only when available, otherwise taluka/district.
  Native visual/overflow/add-remove transition acceptance remains pending.
  Verification: mobile TypeScript, focused ESLint and all 37 mobile tests passed.
- Village-list follow-up (superseded 2026-11-05): Add Buyer now lists all active villages from the
  existing paginated village API, with Load more/loading/error/empty handling.
  Optional targetVillageId saves the selected buyer village; server assignment
  checks remain on the actor's source scope and active target is checked during
  creation and replay. Audit uses the target village. Unassigned target villages
  grant no directory/editing access; their success screen omits View Buyer.
  Supersedes the earlier assigned-only dropdown. Workspace TypeScript, focused
  mobile/web ESLint, all 37 mobile tests and isolated coordinator integration
  passed, including target persistence, duplicate-free replay, missing/inactive
  targets, inactive-target replay and unchanged directory access boundaries.
  Native dropdown visual/interaction acceptance remains pending.
- Spacing follow-up: Manage distributes action tiles through available height.
  Add Buyer has an inline Back/title row and compact top padding; removed its
  assigned-village section. An assigned-village dropdown now follows Mobile.
  Name/mobile input survives village changes; pending/in-flight writes lock the
  selector and existing village-scoped recovery/authorization remain intact.
  Native keyboard, village switching and visual acceptance remain pending.
  Verification: mobile TypeScript, focused coordinator ESLint and all 37 mobile
  regression tests passed for this spacing/dropdown revision.
- Added the reference Quick Actions heading with lightning icon and Coordinator
  work caption above Manage actions, with extra separation from counts and 16px
  gaps between action tiles. Marathi/English copy included. Visual check pending.
  Mobile TypeScript and focused ESLint passed for this heading/spacing change.
- Follow-up reference styling: Manage now shows a dark green round coordinator
  monogram, the signed-in user's saved name and coordinator role, Village
  Coordinator subtitle and a small pale green village badge with location icon.
  Multiple assigned villages remain selectable. Device visual acceptance pending.
  Follow-up checks: mobile TypeScript and focused header ESLint passed.
- Reduced Manage top padding and spacing; moved village selection into the
  Coordinator header with regular-weight village text. Other coordinator screens
  retain their existing layout.
- Added exactly three summary cards: Sellers, Buyers and Villages. Seller/buyer
  totals come from the existing selected-village directory API; Villages counts
  active coordinator assignments. No No App summary card or sample counts added.
- Existing Manage actions, authorization, offline handling and mutation recovery
  are preserved. Native visual and large-text acceptance remains pending.
- Verification: mobile TypeScript, mobile lint and all 37 existing mobile tests
  passed. Device rendering was not checked for this layout revision.

# Village Coordinator Manage and Activity — 2026-10-19

Status: **IMPLEMENTED — VERIFICATION PENDING** for native device acceptance.

- Active assigned coordinators now have Home | Manage | Activity | Settings in
  the existing app. Home and Settings screens are unchanged. Buyer/seller tabs
  and personal requests remain intact; coordinators have links to their personal
  requests and owner listings. Active assignments refresh on foreground/30 seconds;
  unauthorized coordinator reads/writes immediately remove the protected UI.
- Manage implements assisted buyer pre-registration/success/duplicate handling,
  manual connections with village search/GPS suggestions/removal confirmation,
  and a scoped, filtered user directory/detail/name correction flow. Existing
  admin assignments and the unified User collection are reused. OTP verification
  links a pre-registration to the same account and preserves its provenance.
- Added server-authoritative coordinator APIs under `/api/v1/coordinator` with
  current role/assignment/village checks, strict validation, bounded pagination,
  safe DTOs, versions, rate limits, transactional audit and authorized replay.
  Coordinator name corrections are limited to the actor's active, unverified
  pre-registered buyers; mobile/role/village/status and stock/rate edits are denied.
- Confirmed active connections extend marketplace/detail/contact/notifications
  and callbacks bidirectionally by one hop. GPS never grants discovery scope by
  itself. Disconnecting preserves villages, listings and historical requests.
- Activity has six actual counts, chronological feed, summary drilldowns,
  user/listing/mapping/report filters, validated UTC date ranges, pagination and
  authorized detail navigation. Historical seller activation dates are not guessed.
- Added real product complaints and scoped report detail/moderation (dismiss,
  flag, hide, escalate), with audit history and preserved quantities/prices. The
  existing Super Admin Reports page now lists complaints and escalations.
- Exact pending mutation keys/payloads persist in SecureStore before networking.
  A per-storage/account/village promise queue prevents overlapping screens from
  replacing an uncertain operation. Offline actions are not reported as confirmed;
  scoped directory phone data is held only in temporary memory.
- Workspace TypeScript/lint, 37 mobile and 14 web tests, plus isolated coordinator,
  onboarding, listing-read/request and listing-CRUD integration suites passed.
  Android export and web production build passed. The final client queue change
  also passed mobile tests, TypeScript, lint and a fresh Android export. The web
  build retains its pre-existing local-photo filesystem tracing warning.
- Native visual/large-text/keyboard/back/tab acceptance, GPS permission on a real
  device, and phone dialer acceptance remain unverified. No application accounts,
  assignments or villages were seeded/migrated. See
  `03-api/COORDINATOR_MOBILE.md` for created/modified areas and full API contracts.

# Product descriptions, category shelf labels and partial search — 2026-10-16

- Added optional multiline descriptions (up to 2,000 characters) to Add/Edit,
  shared create/PATCH validation, Listing storage and safe owner/buyer DTOs.
  Product Details displays saved text in its original language. Empty/legacy
  descriptions remain absent; explicit null clears. Draft restoration defaults
  old forms to empty without altering pending request bodies or retry identity.
- Shelf-life dropdowns display actual API category names and defaultShelfLife,
  with localized Default Shelf labels. Free-text defaults remain informational;
  they do not infer expiry or replace the user's availability days.
- Product search matches every literal partial term across name, Marathi name
  and description, ignoring case and word order. Marketplace's existing input,
  search icon and keyboard Search use the same API; pagination, counts, group
  filtering, village/visibility/owner boundaries and escaped regex input remain.
  No Elasticsearch dependency/service or Atlas Search index was introduced.
- Workspace TypeScript/lint and 32 mobile/14 web unit tests passed. Isolated
  listing read and CRUD integration suites passed, including description
  create/edit/preserve/clear/durable replay, historical null data and searches
  tomato/toma/TOMA/organic tomato, reversed partial terms, whitespace, filters
  and literal metacharacters. Application records were not migrated or seeded.
  Native description input, long category labels, keyboard/search and visual
  acceptance remain pending; status is IMPLEMENTED — VERIFICATION PENDING for
  device acceptance. See `03-api/ADD_LISTING.md`, `LISTING_CRUD.md` and
  `MOBILE_MARKETPLACE.md` for current contracts.

# Listing camera and gallery options — 2026-10-16

- Add and Edit Listing now offer localized Take photo and Choose from gallery
  actions. Camera permission is requested on demand with localized denial
  guidance. Both sources reuse image validation, private draft copies, stable
  upload IDs and existing upload/retry behavior; cancel keeps the current photo.
- Enabled camera in Expo configuration and the checked-in Android manifest.
  Existing custom native/development apps require a rebuild. No dependency or
  microphone feature was added. Mobile TypeScript, lint and all 31 existing
  regression tests passed; camera capture/permission denial/cancel/cropping and
  visual acceptance on physical devices remain pending. See
  `03-api/PHONE_PHOTO_UPLOADS.md`.

# Product Details photo-led layout — 2026-10-15

- Replaced the thumbnail/chips/options grid with a large 4:3 photo, product name,
  themed price badge and aligned quantity/minimum/date/distance/pickup/village rows.
  Narrow screens and large text stack labels/values. Existing single-language
  contact reveal, call, notify and request flows remain intact.
- Dates and standing supply come from actual API expiry. Missing distance and
  description explicitly show Not provided; description storage/form/API remains
  separate work. No fabricated gallery count, favourite action or data is added.
  Mobile TypeScript, lint and 31 regression tests passed. Native visual acceptance
  remains pending.

# Exclude own offers from buyer browsing — 2026-10-15

- Marketplace and Home's shared listing feed now exclude the authenticated user's
  own products at the repository query, before pagination/count/category facets.
  My Listings remains the owner management view. No client-side contact/seller ID
  exposure, database migration or owner/detail API change is introduced.
- Isolated integration coverage checks own-only empty feeds, accurate filters/
  counts/pages, other-seller browsing and continued owner-list access. Web
  TypeScript, lint and the isolated listing integration suite passed. See
  `03-api/MOBILE_MARKETPLACE.md`.

# Home product-card spacing and navigation grouping — 2026-10-15

- Fresh in your village cards no longer show category/shelf-life labels. Photo
  space increases to 120 high with containment; body/bottom padding is reduced.
  Existing theme, product navigation and development demo disclosures remain.
- Replaced Explore your village with localized Marketplace and services, grouping
  Marketplace, Services, Transport and Village information vertically in one
  section. Mobile TypeScript and lint passed. Native visual acceptance remains pending.

# Buyer/seller Sent and Received requests — 2026-10-15

- My Activity now has account-scoped Sent/Received request cards with actual
  product photos, names, requested quantity/unit, counterpart/village, date and
  server status. Buyers default to Sent, sellers to Received; both tabs remain
  available. Existing non-request system notifications remain under Received.
- Notify seller collects validated quantity and explicit callback permission.
  New requests snapshot product/unit/photo and counterpart/village data in the
  existing notification record. Legacy quantity stays unknown and legacy notices
  do not grant callback access. No separate collection or fake migration is added.
- Implemented participant-only request lists, recipient-only monotonic Seen/
  Responded actions, and protected per-action callback lookups. Received calls
  record Seen; Responded requires explicit seller confirmation and never means
  an automatically detected answered call. Requests do not reserve inventory.
- Pending sends persist the exact quantity/permission payload and key, with safe
  restart retry and compatibility for old key-only attempts. Client/server quantity
  limits and 24-hour differing-quantity conflict handling avoid silent changes.
- Root typecheck/lint, 31 mobile/13 web tests and isolated listing integration
  passed, including participants/statuses/callbacks/legacy privacy/snapshot tests.
  Android export and web build passed (existing local-photo tracing warning).
  Native visual/dialer/keyboard acceptance remains pending. See
  `03-api/ACTIVITY_REQUESTS.md` for APIs, database, privacy and recovery details.

# Notify seller confirmation, success and in-app delivery — 2026-10-15

- Notify seller now opens a themed confirmation sheet, Cancel/close sends nothing,
  and API-confirmed success shows a green tick and Call again. No Request Status,
  View Request or Back to Listings action is added. Selected-language text explains
  the in-app delivery and buyer-name inclusion; Call again reuses the dialer flow.
- Added authorized idempotent notify-farmer and recipient-only
  notifications APIs. A prior interest and currently eligible listing are required.
  Stable replay keys and 24-hour buyer/listing deduplication prevent duplicate
  notices; rate limits and scope/active-account checks remain server authoritative.
- Extended the existing notification model with the contact-notice type, Marathi
  copy and internal buyer/listing references. My Activity now reads real recipient
  notices with pagination, focus refresh, loading/offline/error states. No phone,
  token, external provider, paid channel or marketing opt-in is added.
- Mobile persists the retry key before sending and retains it across uncertain
  failures/restart. Cleanup failures safely retain confirmed keys. Root typecheck,
  lint, 29 mobile/13 web tests and isolated listing integration passed. Android
  export and web build passed (existing local-photo filesystem tracing warning).
  Native popup/dialer acceptance remains pending. See `03-api/NOTIFY_SELLER.md`.

# Restore saved product interest — 2026-10-15

- Reopening Product Details now reads the existing authenticated buyer/listing
  interest and restores authorized seller contact, Call and disabled Notify controls
  without another Interested tap. Restoration survives navigation/restart/new login
  through database state, with current availability checks. Loading/error states
  show loading/retry; offline cold restoration requires connectivity.
- Added a read-only no-store GET on the existing interested endpoint. It never
  creates/updates interest, returns no contact for another/uninterested account,
  and has a separate 120 reads/user/hour limit. Contact remains only in scoped
  in-memory queries with zero retention after unmount, not SQLite.
- Typecheck, lint, 28 mobile/13 web tests and isolated listing integration passed,
  including new-session restoration, account isolation, no writes on restore
  and missing/blocked/expired contact rejection. Android export/web build passed
  (existing local-photo tracing warning). Native acceptance remains pending.
  See `03-api/BUYER_CONTACT.md`.

# Interested-first contact controls — 2026-10-15

- Product Details now reveals contact through Interested first; Call seller and
  the disabled Notify seller fallback appear only after successful reveal. Returning
  from the dialer and transient network failures preserve already revealed screen
  state. Authorization/unavailable rejections still clear it. Native phone-return
  acceptance remains pending; mobile TypeScript and lint passed.
- Notify seller remains unimplemented/disabled and sends no notification.

# Buyer product photo and seller contact — 2026-10-15

- Enlarged the product preview to 140 by 140 with containment, and seller name/
  number to larger bold type. Existing theme and selected language are preserved.
- Connected Interested and Call seller to a new authenticated contact action.
  Explicit taps reveal database seller details; Call opens the native dialer.
  Browsing DTOs remain contact-free. The server rechecks listing/village/account
  eligibility and writes one unique buyer/listing interest transactionally, with
  safe concurrent retries and persistent throttling. No dependency was added.
- Mobile contact state is scoped to account/village/product and not persisted.
  Calls revalidate server eligibility. Offline/error states remain explicit;
  notification fallback and a background interest queue are separate work.
- Typecheck, mobile/web lint, 28 mobile/13 web tests and isolated listing-route
  integration passed. Android/Hermes export and web production build passed;
  web retains the existing local-photo filesystem tracing warning.
  Native visual/dialer acceptance remains pending. See
  `03-api/BUYER_CONTACT.md` for the API, database and privacy contract.

# Returning-user mobile-only sign-in — 2026-10-15

- Successful logout opens Sign in with mobile + OTP; new-account registration
  remains available and requires first/last name. Cold starts with saved language
  offer Sign in, while first welcome retains registration. Both languages and
  existing theme are supported; OTP resend preserves the chosen mode.
- Extended the existing send-otp API with a strict mobile/language payload.
  Existing accounts restore their identity, village and roles after OTP. Unknown
  accounts require registration only after valid verification; login never creates
  nameless users. Existing throttling, expiry, atomic verification, server logout
  revocation and secure credential handling remain intact. Temporary challenge
  names are nullable and cleared on login sends; no user data is deleted/migrated.
- Root typecheck, lint, 27 mobile/13 web tests and isolated MongoDB onboarding
  integration passed, including post-logout login, profile/seller restoration,
  missing-account rejection and legacy names. Android/Hermes export and web
  production build passed. Web build reports a filesystem tracing warning in the
  existing development local-photo provider; it is unrelated to authentication.
  Native device acceptance pending.
  See `03-api/MOBILE_ONBOARDING.md` for the revised contract.

# Add/Edit photo spacing — 2026-10-15

- Photo preview and Choose/Change photo controls now occupy equal-width columns
  in the shared Add/Edit form; the preview remains square. Mobile TypeScript passed.
  Phone visual acceptance remains pending.

# Toast placement and success icon — 2026-10-15

- Shared toasts now appear at the bottom above the device safe-area inset.
  Success ticks use the existing Home icon green; error icons retain error color.
  Mobile TypeScript and lint passed. Phone visual acceptance remains pending.

# Add/Edit phone-only photo controls — 2026-10-15

- Removed stock-photo and No photo choices from the shared Add/Edit form. Phone
  selection/replacement sits beside a fixed 120 by 120 contained preview. Existing
  server photos and saved older stock-photo drafts remain displayable.
- Removed routine draft-saved/saving and photo-saved text; recoverable draft
  persistence and save-failure feedback remain. Photos remain optional as before.
- Confirmed existing edit/delete success toasts follow successful API completion.
  Mobile typecheck, lint and 26 tests passed. Phone visual acceptance remains pending.

# Compact My Listings, shared edit form and confirmed deletion — 2026-10-15

- Replaced owner cards with compact photo/name/rate/quantity rows, three-dot
  actions, Marketplace/new-product header controls, and Active/Sold out/Drafts tabs.
  Existing theme tokens and selected-language text are used throughout.
- Edit loads actual owner data into Add Listing, saves a separate local edit draft,
  and sends only changed fields with the original version and stable retry key.
  Unedited photos, other-language names and exact expiry remain intact. Conflicts
  require confirmed reload rather than silently replacing newer server data.
- Delete uses a Yes/No popup and the existing authenticated versioned API. Safe
  retries survive restart; confirmed deletion clears the product's local edit
  draft, refreshes owner/buyer caches and shows success. Server history is retained.
- Root typecheck/lint/tests passed (26 mobile and 12 web tests); the isolated listing
  CRUD integration suite passed with mobile edit, replay, conflict and buyer-removal
  checks. Android/Hermes export also passed. Native visual/interaction acceptance remains pending. See
  `03-api/MOBILE_OWN_LISTINGS.md` for scope and remaining lifecycle UI work.

# Listing publication success/error toasts — 2026-10-15

- Added a shared themed toast overlay above navigation, with success/error icons,
  selected-language copy, screen-reader announcements, close control and five-second
  dismissal. A new notice replaces the old one and old timers cannot dismiss it.
- Add Listing shows success after confirmed creation/profile persistence and draft
  cleanup, so it remains visible after navigation to My Listings. Failed validation,
  upload or publication shows an error toast plus the existing inline message.
  A confirmed create followed by local/profile failure explicitly says the product
  was added and can be retried safely; queued/offline work never reports success.
- Mobile TypeScript, lint and 24 regression tests passed. Phone visual acceptance remains
  pending. No dependency or backend/database change was required.

# Expo 57 phone-photo transport correction — 2026-10-15

- Confirmed local API health and Android USB mappings for 3000/8081. Found a
  deterministic photo-upload incompatibility: the old native URI-only multipart
  object is rejected by the installed Expo 57 fetch converter before networking;
  the generic catch reported NETWORK_ERROR and misleadingly suggested API failure.
- Uploads now append an actual Expo File, retaining exact draft file/upload IDs,
  bearer handling, boundary generation and retry/timeout behavior. A pure body
  builder rejects legacy URI-only objects; regression coverage parses an actual
  multipart request and checks photo bytes/content type.
- Mobile TypeScript, lint, 24 regression tests and Android/Hermes export passed.
  Device publication still needs a retry with the refreshed app. No network URL,
  database record or USB script was changed. See `03-api/PHONE_PHOTO_UPLOADS.md`.

# Add Listing dropdown layout — 2026-10-15

- Product group, active API category and unit now use themed dropdown fields with
  scrollable selected-language option dialogs. Available quantity and unit share
  one row, with controls aligned at the bottom when labels wrap.
- Existing validation, draft persistence, pending-request locks and upload/publication
  behavior are preserved. No dependency, database or API change was needed.
- Mobile TypeScript, lint and all 23 regression tests passed, including listing
  field/expiry/minimum/photo validation. Native visual acceptance remains pending.

# Phone photo selection and development uploads — 2026-10-15

- Added SDK-compatible Expo ImagePicker and direct Expo FileSystem usage; gallery
  selection/cropping, private durable draft copy, local preview and existing stock/
  no-photo options use current theme and selected-language copy. No camera or
  microphone feature is added. Picker cancellation preserves the current photo.
- The draft saves a relative local filename, MIME, stable upload ID and returned
  uploaded key. Validate other fields before upload, save the key before staging
  publication, and reuse upload/listing IDs on retry. Missing server objects clear
  the stale uploaded key for retry; draft files are cleaned after replacement or
  confirmed publication. Multipart requests preserve native boundary generation
  and have a dedicated 60-second timeout.
- Added authenticated POST `/api/v1/listings/photos` with origin checks, bounded
  multipart parsing, file/type/pixel limits, user throttling and Sharp validation,
  auto-orientation/resize/WebP conversion and metadata removal. Normalized files
  are immutable and owner-scoped; repeated operations replay and conflicts reject.
  Create/PATCH check uploaded-object existence and preserve ownership enforcement.
- Development files are stored in `apps/web/.local/listing-photos/` (git-ignored),
  served through a validated WebP-only route; MongoDB stores only the photo key.
  This local provider fails closed in production. Durable R2/S3 integration and
  orphan cleanup remain pending; the read-only public base URL is not an upload
  provider. Phone gallery uploads are now implemented for local development.
- Verified shared/mobile/web TypeScript and lint, 23 mobile and 12 web regression
  tests, isolated MongoDB/file tests for upload/auth/origin/size/format/injected
  fields/replay/conflict, output dimensions/metadata stripping, image serving and
  attaching the photo to buyer detail, plus Android/Hermes export. Test files and
  database were removed. Actual phone picker/permissions/restart/network acceptance
  and production deployment remain pending. See `03-api/PHONE_PHOTO_UPLOADS.md`.

# Add Listing form and local photos — 2026-10-15

- Replaced the Add Listing placeholder with a selected-language form using existing
  theme/Input/Button styles. Fields cover product name, group, active shelf-life
  category, quantity, unit, per-unit rate, optional minimum purchase, expiry and
  seller-declared pickup/transport. Village comes from the actual account. No fake
  seller/contact/distance/posted values or database record is created for a draft.
- Added selectable tomato/onion/potato/rice/mango stock photos and no-photo option.
  Server assets live together in `apps/web/public/listing-photos/listings/assets/`;
  exact shared allowlisted keys resolve through the existing owner/buyer DTOs in
  development and production. Create/PATCH retain cross-account key protection.
  Mobile reuses its existing bundled product images. Camera/gallery uploads and
  external object-storage upload integration remain pending by this temporary
  asset-photo approach; no third-party package was installed.
- Connected the existing authenticated database create endpoint with validation
  and cache refresh/navigation to My Listings. Existing database fields already
  cover buyer cards/detail; no schema migration or duplicate endpoint was needed.
  Safe profile persistence retains seller capability after first publication.
- Added account/village-scoped SQLite drafts and a shared ordering queue across
  screen instances. Before publishing, save the exact normalized body/expiry and
  stable operation ID. Uncertain failures preserve a locked replay snapshot across
  restart; definite rejections unlock editing. Save/load failures are visible.
  Offline drafts are supported; a general automatic background sync engine and
  owner edit/lifecycle UI remain pending.
- Verified shared/mobile/web TypeScript and lint, 21 mobile and 12 web tests,
  isolated MongoDB CRUD with mobile-prepared persisted draft/create/replay/buyer
  detail round trip, photo URL and private-field protection, Android/Hermes export,
  formatting and whitespace. Native phone layout/keyboard, real SQLite restart and network-loss
  acceptance and web production build remain pending. See `03-api/ADD_LISTING.md`.

# Settings tab reference layout — 2026-10-14

- Replaced the visible Profile tab label/icon with translated Settings and a gear.
  Retained the existing profile route for compatibility. Reworked the screen into
  the reference's identity card, Account and Notifications groups, icon rows,
  radio language selector titled Change language and logout using existing theme
  tokens. Radio options expose checked/disabled accessibility state and retain
  the existing persisted language behavior.
- Removed the change action from the identity section. Village change is now an
  Account row; village navigation, SQLite-persisted language and authenticated
  logout preserve their existing working behavior and error/busy handling.
- Identity shows actual session name, village and capability. No sample phone
  is displayed because the safe current user DTO does not contain a mobile number.
  Profile edit and favourites show translated unavailable messages. Notifications
  has a visibly disabled switch and explains that delivery/preferences integration
  is pending; it never claims notification consent or delivery was enabled.
- Verified mobile TypeScript, lint, formatting and all 18 regression tests.
  Native phone visual/accessibility acceptance remains pending. No API/database
  changes or dependencies were needed for this layout revision.

# Seller confirmation and My Listings — 2026-10-14

- Implemented explicit authenticated seller activation using existing User.roles,
  preserving buyer and other capabilities. Safe user DTOs now include isSeller
  across OTP, refresh, profile, village changes and activation; secure local session
  persistence precedes the mobile state/tab change. Repeat requests are safe.
- Home opens the supplied confirmation structure using existing theme tokens and
  selected-language copy. No cancels; Yes has loading/error handling and is disabled
  offline. Success replaces the visible Marketplace tab with My Listings, retains
  Home's buyer browsing links, and updates Home/Profile seller capability displays.
- My Listings reads real owned records with pagination/refresh/loading/errors and
  shows the reference sprout/first-product state only after a successful empty read.
  The button opens the existing add-listing placeholder. Add/edit forms, image
  upload, offline drafts/queues and contact disclosure are still pending.
- Verified shared/mobile/web TypeScript, lint, 18 mobile/12 web regression tests,
  isolated MongoDB CRUD plus seller activation/auth/origin/injection/retry/profile/
  village/refresh persistence and secure session restoration. Test data is isolated
  and removed. Android/Hermes export passed. Phone visual acceptance and web
  production build checks remain pending. Contract: `03-api/SELLER_ACTIVATION.md`.

# Listing CRUD backend — 2026-10-14

Status: IMPLEMENTED — backend automated verification passed; client write flows pending.

- Added bearer owner create/PATCH/DELETE, owned history/detail, sold-out/relist
  and active category endpoints. Soft delete retains listing/history/photo refs.
  First publication grants seller while preserving buyer and unrelated roles.
  Strict bounded shared schemas/types reject seller/status/village/role injection;
  publishing/edit/relist require current active village/category and owned images.
- Added categoryId while mirroring existing category codes, explicit versions,
  minimum-purchase and seller-declared fulfillment metadata, and sold_out/
  deactivated statuses/deactivatedAt. Explicit-null recurring expiry is supported;
  old missing expiry/version data is not bulk inferred/migrated. Owner history
  includes expired and deactivated rows; buyer reads remain safe/visible only.
- Transactional persistent operation records (unique user/key, request hash and
  original response) provide safe retries and reject conflicting key reuse.
  Owner write locks serialize duplicate/active-limit checks; stale edits return
  current owned version/status. Successful mutations append versioned events.
  Unicode name normalization/edit distance detects near duplicates without an LLM.
- Active ceiling defaults to 10; audited versioned Super Admin settings API allows
  configuration. Admin stock/category counts now include standing supplies and new
  lifecycle states using shared stock rules and existing chart colours.
- Existing mobile details now display actual optional minimum/fulfillment values
  and handle standing expiry. No add/edit/My listings write form, SQLite queue,
  contact disclosure, image upload or notification delivery is claimed.
- Verified mobile/web TypeScript and lint, 12 web policy/security/auth tests,
  17 mobile regression tests, isolated MongoDB CRUD/ownership/concurrency/replay/
  version/duplicate/ceiling/lifecycle/audit/standing-supply tests and existing read
  integration, formatting and whitespace checks. Test databases were removed;
  application users/listings were not changed by these tests.
- Pending: production build/deployment checks and client/phone acceptance, seller
  write UI/conflict UX/persistent offline queues, upload/object verification,
  protected contact/notifications, admin moderation, nearby mapping and scheduled
  expiry jobs. Restart development backend after schema changes.
  Complete contract/examples/fields: `docs/03-api/LISTING_CRUD.md`.

# Product detail reference layout — 2026-10-14

- Reworked Product Details to the supplied structure: inline circular back/title,
  compact database image beside selected-language name/rate, quantity and village
  chips, minimum-purchase/delivery panels, seller/contact panel and green call/
  yellow notify actions using existing theme tokens. No second-language subtitle
  or posted-date/time is rendered. Demo labels and actual database photo/rate/unit
  values remain intact; narrow screens/large text stack the information panels.
- Current DTO does not supply minimum purchase, delivery or seller contact.
  Missing values explicitly say not provided; seller/contact explains integration
  is pending. Call/notify actions are visibly disabled and send nothing. No fake
  seller, phone, crate conversion or delivery promise was introduced.
- Mobile TypeScript, lint, formatting and all 17 existing tests passed. Phone
  visual/large-text checks and protected contact/notification integration remain
  pending; this is a layout change without API/model/database writes.

# Marketplace product filters and voice icon — 2026-10-14

- Restored fixed translated All/Vegetables/Fruits/Grain/Dairy products chips.
  Added explicit optional Listing productGroup and validated server query filter,
  separate from shelf-life categories. Search/filter/count/pagination still run
  against the database. Unclassified legacy rows remain under All until assigned.
- Classified only the existing five Narayangaon demo rows (3 vegetables, 1 fruit,
  1 grain), preserving all other fields, expiry and timestamps. Seed supports a
  guarded `--update-groups` for these owned demo records only.
- Added a 48 dp accessible microphone icon with a translated unconnected-feature
  message. Actual speech recognition is pending by user instruction when it needs
  an integration/dependency; no package/service/recording permission was added.
- Mobile/web TypeScript and lint, 17 mobile tests and isolated MongoDB integration
  passed. Integration checks each group, empty groups, combined search and rejected
  unknown values. Native filter layout and icon interaction checks remain pending.

# USB mobile API connection recovery — 2026-10-14

- Diagnosed API server healthy at port 3000 and mobile configured for localhost,
  with USB adb forwarding only for port 8081. Restored `tcp:3000 → tcp:3000` on
  the connected Android phone. Verified forwarding list and phone TCP connection;
  backend health returns HTTP 200 from localhost/127.0.0.1/LAN address.
- Added root `mobile:usb` to restore API/Metro mappings and check backend health,
  plus `dev:mobile:usb` to perform the checks before starting Expo Go. Documented
  localhost USB versus LAN/emulator configuration and reconnection behavior.
  Existing mobile environment and server/application data were preserved.
- Script syntax, formatting and live forwarding/health checks passed. In-app
  retry/OTP/listing behavior after reconnection remains a phone acceptance check.

# Listing photos and Narayangaon demo products — 2026-10-14

- Added database `photoObjectKey`/`isDemo`, server photo-provider URL resolution,
  safe nullable `photoUrl`/demo DTO fields and mobile remote-image rendering with
  missing/error placeholders in Home, Marketplace and Product Details. Object keys
  reject traversal and arbitrary origins; development uses backend static files,
  production requires an HTTPS R2/S3/CDN public base. Demo queries are hidden in
  production. No seller image upload/private-signing endpoint is claimed.
- At the user's explicit request, inserted five labelled database demo products
  into existing Narayangaon (`6acdcb80d312658421fd1da5`, Junnar, Pune): Tomato,
  Onion, Potato, Rice and Mango with Marathi names, active category codes, kg
  quantities, rates, 14-day expiry and photo keys. Dedicated demo seller has no
  fabricated phone/email; existing seller/village/listings preserved. Insert-only
  stable IDs, dry-run and transactional apply are in `scripts/seed-narayangaon.mts`.
  Existing generated sample photographs were copied to backend static storage;
  provenance is in `public/listing-photos/ARTWORK.md`. Demo labels prevent these
  sample prices/photos from appearing to be actual seller offers.
- Verified application database: five demo records produce correct photo URLs
  through the real listing service/DTO; all five static WebPs return HTTP 200 and
  image/webp. Mobile/web TypeScript and lint passed, 17 mobile tests passed, isolated
  MongoDB route integration (including photo traversal/credential rejection and
  production demo exclusion) passed, web build and Android export passed.
- Native photo/error/offline appearance remains pending. Production object uploads,
  seller upload UI/API, verified distance/nearby mappings, coordinator/contact APIs
  and durable offline listing/photo storage remain unfinished. Configuration and
  dataset details: `docs/03-api/MOBILE_MARKETPLACE.md`.

# Database-only mobile listing reads — 2026-10-14

Status: IMPLEMENTED — native acceptance pending (live read slice only).

- Added bearer-authenticated `GET /api/v1/listings` and
  `GET /api/v1/listings/:id`: Node Route Handler → auth → strict Zod inputs →
  service → repository → existing MongoDB Listing/User/Village/Category models.
  Safe DTOs, no-store, literal English/Marathi name search, database category
  choices, bounded pagination/count and newest-first sorting. Confirmed active
  village scope; active/unexpired positive-quantity listings, active sellers and
  villages only; known inactive categories are hidden.
- Home, Marketplace and Product Details now use these APIs only, with no fixture
  fallback. Preserved compact layouts, selected-language names, stored units/null
  rates, detail navigation and current-user seller capability from the database.
  Removed sample distances, listing photos and seller contacts from live screens;
  absent photos have a generic placeholder. Coordinator/contact APIs remain future
  work. Historical fixtures remain for tests without runtime screen imports.
- Added loading, empty, error/retry, server search/filter, Load more and marketplace
  pull-to-refresh. Queries are scoped by account/village/filter, reuse session
  renewal and cancel requests. Existing database-derived memory results have an
  offline freshness warning; local expiry checks run every 30 seconds/foreground.
  SQLite listing caching, cold offline reads and write queues are NOT delivered.
- Model compatibility: optional `productNameMr`, new village/status/newest compound
  index, no record rename/migration or application sample seeding. Existing string
  categories are supported. No create/edit/delete listing API is implemented.
- Verified: mobile/web TypeScript and lint; 16 mobile tests; 10 web tests; real
  MongoDB listing-route integration in an isolated random test DB; web production
  build; Android export; changed-source formatting. Integration verifies bearer/
  cookie/origin checks, validation, visibility/scope, bilingual literal search,
  pagination, empty data, null fields, no-store and omission of private contacts.
  The test DB was cleaned up; application data was not seeded or changed.
- Pending: phone visual/search/navigation/offline acceptance, nearby-village
  mappings, photo providers, coordinator data, protected contact/interest writes,
  full listing lifecycle/category-ID migration and durable offline storage.
  Current contract/setup: `docs/03-api/MOBILE_MARKETPLACE.md`.

# Compact buyer dashboard product cards — 2026-10-14

- Removed seller names and available quantities from Home product cards. Reduced
  card width, image height, padding and typography while keeping category, selected
  language name, rate and recency. Existing theme and detail navigation retained.
- Mobile TypeScript and lint passed; source formatting checked with Prettier.
  Phone visual and large-text checks remain pending.

# Marketplace details button placement — 2026-10-14

- Moved the compact View details button to the right of the product information
  and village/distance block inside each marketplace card. Existing theme and
  navigation retained. Mobile TypeScript and lint passed; source formatted.
  Phone visual and large-text checks remain pending.

# Marketplace card distance and centered action — 2026-10-14

- Removed posting-time labels from marketplace cards. View details is now a
  compact centered button using the existing theme, below the village line.
  Quantity remains directly under the rate and names follow the chosen language.
- Village lines include approximate distance from explicitly labelled sample
  metadata (about 4 km). Listings still come from `mockHomeData.ts`, not MongoDB
  or a listing API; distances are not derived from the user's village or GPS.
- Mobile TypeScript, lint and changed-source formatting passed. Phone visual
  checks and live listing/distance integration remain pending.

# Compact marketplace cards — 2026-10-14

- Reduced card padding, thumbnail and typography sizes. Product names now use
  only the selected language; available quantity appears directly under the rate.
  Replaced the full-width button with an inline View details action beside village
  and posting information. Marathi action text is Marathi only. Existing theme,
  product navigation and accessible 48 dp action target are preserved.
- Mobile TypeScript, lint and source formatting passed. Phone visual and
  large-text checks remain pending; this remains a labelled sample marketplace.

# Mobile marketplace layout — 2026-10-14

- Replaced the marketplace grid with one full-width card per listing using the
  existing Home theme, shared panels/buttons and local product images. Cards show
  localized/bilingual names, price per kg, available kg, sample listing village,
  posting day and View details, without seller/contact fields in the feed.
- Added crop search in Marathi/English and All/Vegetables/Fruits/Grains/Milk
  filters over explicitly labelled fixtures, including an empty-results message.
  The header uses the saved village and links to village selection. Sample listing
  villages remain fixture metadata rather than inheriting the account village.
- Verification: mobile TypeScript, lint and all 14 existing tests passed;
  changed source files formatted with Prettier. Native visual, keyboard,
  search/filter interaction and large-text checks remain pending. Live listing
  APIs and durable offline marketplace data remain future integration work.

# Previous mobile branding restored — 2026-10-13

- Reverted user-provided logo integration, size and compact-spacing changes.
  Restored leaf-and-sun welcome branding, native registration/startup Brand,
  earlier form spacing, Expo icon/splash configuration and Android artwork.
  Replacement component/PNG derivatives/preparation script were removed.
- Retained workspace startup fix and existing onboarding/dashboard/backend work.
  Mobile TypeScript, lint, formatting and Android export passed; only the previous
  welcome logo is bundled. Phone/native rebuild verification remains pending.
- Subsequent historical entries for the replacement logo and compact onboarding
  layouts are superseded by this user-requested restoration.

# Compact mobile onboarding spacing — 2026-10-13

- Welcome logo/copy/button are grouped with smaller gaps and a responsive farm
  footer. Registration uses a single back/logo header row and reusable compact
  Screen/Input styles. Touch targets remain at least 48 dp; existing form logic,
  keyboard handling and translation scaling remain intact.
- Removed bounce/overscroll and scroll indicators. Content that fits does not
  scroll; genuine overflow from keyboard/errors/large text remains reachable.
- Mobile TypeScript, lint and Android export passed. Phone fit, keyboard and
  large-text visual checks are pending. No new dependencies or backend changes.

# Expo workspace startup correction — 2026-10-13

- Diagnosed the live Metro manifest serving `node_modules/expo/AppEntry` after
  Expo was started at the monorepo root. The mobile package already declares
  `expo-router/entry`; no root App component or Metro workaround was added.
- Added root `dev:mobile:go` and mobile `start:go` scripts, and documented the
  workspace launch command and cache reset. Restarted the identified Expo server
  from `apps/mobile` in Expo Go mode.
- Verified the live manifest selects `expo-router/entry` and the Android
  development bundle returns HTTP 200 (1,395 modules). Package formatting passed.
  Physical-device launch remains unverified. No dependencies changed.

# User-provided mobile logo — 2026-10-13

- Replaced existing welcome, registration and startup logos with shared
  `GaavliLogo`, using a transparent cutout of the supplied Marathi green-and-gold
  logo. Expo icon/adaptive icon/splash and existing Android resources are updated.
- Mobile TypeScript, lint and Android export passed. Asset dimensions/transparency
  and logo/icon/splash artwork were inspected. Native build/device appearance is
  pending; launcher/splash changes need a client rebuild. No new dependencies or
  backend changes. Provenance: `apps/mobile/assets/LOGO_ARTWORK.md`.

# Mobile home layout refinement — 2026-10-13

- Coordinator information is inline below the village header with a compact Call
  button; removed the separate card. The translated Buyer/Seller badge is beside
  the greeting, and seller actions now follow village exploration at the bottom.
- Mobile TypeScript, lint and all 14 existing mobile tests passed. Phone visual
  and large-text checks remain pending. No backend or dependency changes.

# Mobile buyer dashboard preview — 2026-10-13

- Implemented HomeScreen and reusable dashboard components, 5 local product
  thumbnails, typed mock data, Marathi/English text and the requested bright-green/
  yellow palette through the existing shared theme. Header uses saved identity/
  village; marketplace and coordinator samples are visibly labelled.
- Expo Router native tabs provide Home, Marketplace, My Activity and Profile.
  Product cards → Product Details → Seller Contact routes are connected. Seller
  conversion versus dashboard actions and optional coordinator rendering consume
  fixture data. Other feature routes are honest next-phase previews.
- Profile retains actual language persistence, village changes and logout. Dialer
  links confirm sample contacts; Couldn't Reach does not claim notification delivery.
  No server code or account/role/history records changed. Live data, authorization/
  contacts, seller writes, notifications and durable offline listing storage remain
  pending; see `docs/06-ui/MOBILE_HOME_PREVIEW.md`.
- Installed requested Expo-compatible icon/font packages using npm/root lockfile.
  Mobile TypeScript/lint, 14 tests, Expo dependency check, Android export and web
  TypeScript passed. Native visual, navigation, dialer, seller/coordinator variants
  and large-text acceptance remain pending. Artwork prompts/paths:
  `apps/mobile/assets/products/ARTWORK.md` (built-in image tool).

# Shared mobile village theme — 2026-10-13

- Applied village colours app-wide through `apps/mobile/src/theme.ts`, including cream backgrounds, medium-green buttons, soft-green surfaces, focus borders and shared text/interaction styles. Removed screen-local colour literals and duplicate village control styles.
- Shared UI now supplies buttons, inputs, cards, back arrows, dropdown/action cards, location pin and offline banner. Existing language, OTP and village API/session behavior is retained.
- Mobile TypeScript, lint, all 10 existing tests and Android export passed. Native visual and accessibility/large-text checks remain pending. Usage is documented in `apps/mobile/README.md`; no dependencies were added.

# Mobile village dropdown — 2026-10-13

- User-requested village screen now has one Village dropdown, a soft-green location card, Continue, back arrow and local rural footer artwork. Removed the mobile search input/button; district/taluka remain descriptive choice metadata, not separate controls.
- Paginated choices, network retry, explicit selection and existing authenticated save/session behavior are retained. Nearby lookup failure or empty results falls back to the complete manual dropdown.
- Mobile TypeScript, lint, all 10 existing tests and Android bundle export passed. Physical-device visuals and interaction/location checks remain pending. Exact artwork prompt: `apps/mobile/assets/VILLAGE_ARTWORK.md`.

# Mobile welcome artwork — 2026-10-13

- Replaced centered language cards with compact top-right safe-area language pills; Marathi remains the default. Cream welcome screen now uses local generated logo/farm image assets, centered branding and a rounded bottom illustration. Get started retains language persistence and registration navigation.
- Short screens and enlarged text can scroll below the fixed language header. Native splash uses the cream background and updated logo (requires a native rebuild).
- Verified mobile TypeScript, lint, all 10 existing mobile tests and Android bundle export with both image assets. Device visual checks, including narrow screens and enlarged text, remain pending.
- Asset provenance and exact prompts: `apps/mobile/assets/WELCOME_ARTWORK.md`.

# Mobile onboarding Phases 2–4 — 2026-10-13

Status: **IMPLEMENTED — VERIFICATION PENDING** (physical-device acceptance).

- Welcome screen combines Marathi/English selection with Get started and local
  lightweight countryside shapes. Native splash remains a launch screen.
- Required first/last name and normalized Indian mobile registration; inline
  validation, send/loading/retry, six-digit OTP, resend countdown and translated
  expiry/incorrect/rate-limit errors. Back from OTP preserves the form draft.
- Development-only OTP provider, HMAC-hashed challenges, expiry/attempt limits,
  MongoDB rate limits and transactional one-time verification. Permanent users
  are created only after verification; repeat login resumes existing accounts.
- Separate opaque mobile sessions, hashed server tokens, active-user checks,
  access renewal, logout revocation and atomic SecureStore persistence. Existing
  admin sessions/names/capabilities are retained; legacy names are not split.
- Verified users can temporarily have no village. Authenticated paginated PIN,
  taluka and Marathi/English village search; foreground location suggestions;
  explicit server-validated confirmation. Missing PIN/coordinates are not guessed.
- Admin village add/edit supports optional PIN; editing metadata no longer
  requires coordinates. Actual village data was not fabricated or bulk migrated.
- Server restores the saved village; mobile restores its secure account snapshot
  on startup and network failure. Product listings remain next-phase work.
- Added Expo-compatible Location only. Local ignored mobile API environment is
  configured for the current LAN address; local test-provider settings added
  without overwriting existing backend configuration.

Verification: 20 unit tests PASS (10 mobile, 10 web); shared/mobile/web TypeScript
PASS; workspace lint PASS; Expo dependency compatibility PASS; Android Hermes
bundle export PASS; Next.js production build PASS. Isolated MongoDB integration
PASS for no pre-verification user, incorrect/expired/limited OTP, concurrent
verification, repeat login without duplicates, legacy names/roles, refresh/logout,
blocked accounts, production test-session rejection, PIN/taluka/name pagination,
nearby missing-coordinate behavior, inactive selection and saved-village reads.
Temporary integration database was removed; application records were untouched.
Nine live HTTP checks PASS for JSON/no-store, invalid input, unauthenticated
mobile/admin routes and cross-origin rejection.

No Android devices were attached (`adb devices` was empty). Actual device UI,
permissions, SecureStore/SQLite persistence, restart, offline and large-text
checks remain pending. Test-provider SMS is intentionally not sent. Real SMS
integration is a release gate; production rejects both test OTP and test sessions.
Native builds need rebuilding for Expo Location. API/DB/security/offline details:
[Mobile onboarding contract](03-api/MOBILE_ONBOARDING.md).

The prior Phase 1 records below are historical and do not describe current scope.

# Mobile Phase 1 foundation — 2026-10-13

Status: IMPLEMENTED — VERIFICATION PENDING (native device checks unavailable).
Added Expo SDK 57/React Native/TypeScript/Router mobile foundation, small local
brand/splash, native green/cream UI components, Marathi/English selection,
SQLite settings migration/restore/retry and translated registration scaffold.
No guest route, account creation, OTP, village/products or sync queue execution.
TanStack Query/Zustand, SecureStore helpers and NetInfo/AppState integration are
present. Typed API client validates responses and handles timeout/cancellation.

Established npm workspaces and shared types/validation/constants/utils with one
root lockfile. All 578 original web dependency entries were preserved during
migration; no unrelated upgrades. Existing admin protections remain unchanged.
Public GET `/api/v1/health` supplies minimal no-store liveness, not DB readiness.
Docs record the user-approved registration-first/mobile-language revision and
later first/last-name/nullable-village model migration requirements.

Verification: shared/mobile/web TypeScript PASS; 6 mobile + 6 existing web tests
PASS; Expo compatibility check PASS; Android Hermes export PASS (3.7 MB JS bytecode,
not APK size); web production build PASS. Live HTTP verification PASS for the
mobile client/health contract, GET-only behavior and protected Admin API.
Root workspace lint, targeted formatting and diff checks PASS. No Android device/emulator
was attached, so actual SQLite/SecureStore, restart, offline, visual/large-text
and iOS native checks remain pending. These are not claimed complete.

# Admin Categories tab — 2026-10-13

Added `/categories` navigation and the reference's four-column directory:
Category, Default shelf life, Notify mode, Active listings. Send timing is omitted
from both the table and Add category form. Search, sorting, pagination and
loading/empty/error states use protected, validated Admin APIs. Category creation
and audit logging are transactional. Four approved default tiers were initialized
with insert-only upserts; existing records were preserved on rerun.

TypeScript, lint, production build, six tests and local authenticated API integration PASS,
including authorization, origin checks, invalid input, duplicates, audit,
literal search, page clamping and counts for canonical/legacy category links.
Temporary fixtures were removed, audit evidence retained. Browser visual QA is
pending. Category
edit/delete, listing-tier migration, automatic expiry and notification scheduling
remain unfinished. Existing generic Produce listings have no inferred tier.
Status: IMPLEMENTED — VERIFICATION PENDING. No dependencies or mobile changes.

# Add Village without coordinates — 2026-10-12

User-requested Add Village form now omits coordinates. Admin creation API accepts
an omitted coordinate pair, stores no location, and returns null coordinates.
Edit retains coordinate validation. TypeScript, 5 tests and local village CRUD
API verification PASS, including coordinate-free creation and assignment.
Temporary fixtures cleaned up; browser visual QA not run. API spec updated.

# Explicit Karjat coordinator assignment — 2026-10-12

Saved the administrator-requested Karjat → Kavita Patil mapping after verifying
her active coordinator role and Karjat membership. Transaction retained the
single-coordinator invariant, version locks, audit and Marathi in-app notice.
Verified the authenticated village listing API returns Kavita Patil, and web
TypeScript checks pass. Other villages' assignments remain unchanged. This
explicit repair does not infer assignments from home-village membership.

# Coordinator dropdown and assignment diagnosis — 2026-10-12

Add/Edit Village now uses a single coordinator dropdown, preselected from the
saved assignment. Database inspection found 3 coordinator users but no saved
village assignments, explaining Unassigned in the directory. Administrators must
select a user and save to establish the explicit mapping; no assignments were
inferred or created automatically. Local API checks verified that saved mappings
return the correct coordinator user name and preserve existing protections.
Generated test records were cleaned up. Browser visual QA remains pending; app
status records static checks.

# Single coordinator and village actions update — 2026-10-12

User-approved product revision: at most one assigned coordinator per village.
A coordinator may still cover multiple villages. Single selection, API validation
and a provisioned unique villageId index enforce this; previous multi-coordinator
wording in historical entries is superseded. Listing now shows Assigned
Coordinator and an Actions menu with Edit/Delete. Delete checks linked records
again in a versioned, audited transaction and is blocked while users, listings,
assignments, mappings, preferences, services or subscriptions exist. Confirmation
offers deactivation and directs administrators to reassign/remove dependencies.

TypeScript, lint, production build, 5 tests and local integration passed, including single assignment,
correct listing mapping, dependency-blocked deletion and successful deletion of
an empty generated test village. Existing data was preserved; test fixtures were
cleaned up. Browser and concurrent-race verification remain pending. App-local
status records final tests/build and migration details.

# Village add/edit implementation update — 2026-10-12

Admin village creation/editing, validated coordinates, English/Marathi names,
taluka/district and explicit many-to-many coordinator assignments are implemented.
Directory names open the editor; Add Village creates a new active village.
Deactivation/reactivation preserves linked records and uses confirmation with
existing-model dependency counts. Writes are Super Admin-only, validated,
versioned and transactional with audit and stored assignment notices. Coordinator
role revocation clears assignments atomically. Nearby mappings and notification
delivery remain pending. Permanent deletion is disabled pending comprehensive
dependency/reassignment safeguards.

TypeScript, lint, final production build and 5 tests passed. Local API integration passed for create/edit,
coordinate round-trip, many-to-many assignments, stale/invalid input rejection,
dependencies, status transitions, notices/audit and role-revocation cleanup.
Generated test fixtures were cleaned up with audit evidence retained. Browser
visual QA, concurrent-race and failure-injection verification remain pending;
see app-local status for detailed build verification. No dependencies or mobile
offline behavior were changed.

# Local MongoDB transactions update — 2026-10-12

The existing local MongoDB Windows service now runs as single-node replica set
rs0. Original configuration was backed up; data directory and localhost-only
binding were preserved. App URI now includes `replicaSet=rs0`. Writable primary,
transaction commit, local API login, coordinator listing and audited PUT user
save passed; the saved sample's profile and roles were preserved. Existing data
counts remain 8 villages, 13 users and 10 listings. The local standalone
transaction blocker reported in prior entries is resolved in this environment.
POST creation, failure rollback, notification role-change atomicity and browser
click-through remain unverified. App-local status records setup script details.

# User edit HTTP method update — 2026-10-12

Admin Edit User now uses PUT with complete editable fields and version; creation
uses POST and status-only changes retain PATCH. Existing authorization,
validation and transaction protections are preserved. TypeScript and lint passed. Runtime
saves were not exercised; local standalone MongoDB still cannot run transactions.

# Coordinator form roles and samples update — 2026-10-12

Add/Edit User now supports overlapping Seller, Buyer and Coordinator roles through
Super Admin-only APIs. Buyer remains universal and service capabilities survive
edits. Coordinator grants/removals persist dedicated audit entries and Marathi
in-app notification records in the user transaction. End-user notice delivery and
read APIs/UI, many-to-many village assignments and assignment cleanup remain
pending. Stored records do not demonstrate notification delivery.

Three development samples (Anjali Joshi, Santosh Chavan, Kavita Patil) were added
with all three roles using insert-only stable IDs. TypeScript, lint, production
build and 4 tests passed. Local standalone seed insertion and rerun succeeded;
all three sample users retained all roles. Dataset is 8 villages, 13
users and 10 listings. Admin mutation transactions require a replica set/Atlas;
the current standalone database cannot run those saves. Browser and transactional
role-change verification remain pending. Detailed evidence is in the app status.

# User listing roles update — 2026-10-12

User listing now displays Seller, Buyer and Coordinator badges in that order,
with Sellers/Buyers/Coordinators filter tabs and database-derived counts.
Coordinator query filtering is validated server-side. User form terminology is
now Seller. Coordinator granting, revocation and village assignment workflows
remain pending; existing role preservation rules are unchanged. TypeScript,
ESLint and 3 tests passed, including coordinator query acceptance and mutation
injection rejection. Browser and database-backed filtering remain unverified.

# Village directory implementation update — 2026-10-12

`apps/web` now contains application code, so the historical documentation-only
snapshot below is no longer the current web state. Detailed prior implementation
evidence is in `apps/web/docs/IMPLEMENTATION_STATUS.md`; this update does not
reclassify unrelated features or claim the approved monorepo migration is done.

Village listing: **IMPLEMENTED — VERIFICATION PENDING**. `/villages` now includes
Village, Coordinator, Users, Nearby Mapped and Status columns, search, district
and status filtering, pagination and loading/empty/error states. The protected
`GET /api/v1/admin/villages` reads safe MongoDB-derived village/user-count DTOs
through a server-only service/repository with live Super Admin authorization and
Zod validation. Existing active-village dropdown behavior is preserved.

TypeScript, ESLint, production build, targeted formatting checks and 3
security/validation tests passed. Browser visual QA and
authenticated database-backed behavior remain unverified. Coordinator assignment
and authoritative proximity persistence remain unimplemented; their DTO fields
are null and the UI displays “Not configured”. Village mutations, assignment
notifications and proximity editing remain future work. No schemas, dependencies,
mobile code or offline sync behavior changed.

# Historical Repository Snapshot — 2026-10-07

This checkout contains project documentation only. At inspection time it had no `package.json`, `package-lock.json`, or application source. The `apps/mobile` and `apps/web` directories contain only their `AGENTS.md` instruction documents, not app implementations. No application migration has been performed.

| Area | Approved target | Current status |
| --- | --- | --- |
| AI development | Codex; root and app `AGENTS.md` instructions | Documentation updated |
| Package management | npm workspaces, `package-lock.json` | NOT STARTED; no manifests/lockfile present |
| Mobile | `apps/mobile`, React Native + Expo | NOT STARTED; no app implementation present |
| Web/API/Admin | `apps/web`, Next.js Route Handlers and shared server services | NOT STARTED; no app implementation present |
| Database | MongoDB Atlas + Mongoose, server-only | PLANNED; no integration present |
| Shared packages | `packages/types`, `validation`, `constants`, `utils` | NOT STARTED; no packages present |

This snapshot describes the checkout inspected for the documentation migration. Update it when implementation files are added and verified.

## Documentation Architecture Decision Log — 2026-10-07

| Area | Previous documentation direction | Current approved direction | Status |
| --- | --- | --- | --- |
| AI development | Mixed Claude Code/Codex guidance with root `CLAUDE.md` authority (historical; superseded) | Codex primary; root `/AGENTS.md` and app-local instructions | Documentation updated; no code migration |
| Backend | Node.js + Fastify API (historical; superseded) | Next.js Route Handlers in `apps/web`, with shared server-side services | Documentation updated; backend NOT STARTED |
| Applications | Separate `apps/api` and `apps/admin` targets (historical; superseded) | `apps/mobile` and `apps/web` | Documentation updated; app code NOT STARTED |
| Package management | pnpm + Turborepo (historical; superseded) | npm workspaces and `package-lock.json` | Documentation updated; package manifests NOT STARTED |
| UI/UX design | Mixed design and implementation agent responsibilities | Lovable design-only; Codex production implementation | Documentation updated |

These are documentation decisions only. They do not indicate that applications, workspaces, APIs, or database integrations have been migrated or implemented.

---


# `docs/IMPLEMENTATION_STATUS.md`

````md
# Gaavli — Implementation Status

## 1. Purpose

This document tracks the current implementation status of the Gaavli application.

It is a living project-status document and must reflect the actual state of the codebase, not the intended architecture or future requirements.

The purpose of this document is to allow AI coding agents and developers to quickly understand:

- What has been implemented
- What is partially implemented
- What has not yet been implemented
- What is blocked
- What has been verified
- What still requires testing or verification
- Which features are MVP-critical
- Which features are intentionally deferred

This document must remain synchronized with the actual repository.

---

# 2. AI Coding Agent Instructions

## Mandatory Reading

AI coding agents MUST read this file before starting implementation work.

This includes:

- Codex
- Developers continuing an incomplete feature

Read this file together with the applicable source-of-truth documents defined in `AGENTS.md`.

---

## Status Update Rules

AI coding agents MUST update this file after:

- Completing a feature
- Completing a significant implementation task
- Changing an existing feature
- Completing a major bug fix
- Completing a database/schema migration
- Completing an API contract change
- Completing an offline-sync workflow
- Completing an authentication/authorization workflow
- Completing an infrastructure/provider integration
- Changing implementation status from blocked/deferred to active
- Discovering that a previously marked feature is not actually complete

Do not update this file merely to make the project appear more complete.

---

## Completion Rule

NEVER mark a feature as `COMPLETE` unless:

1. The feature has actually been implemented.
2. The relevant code exists in the repository.
3. The implementation follows the applicable requirements and architecture documents.
4. The implementation has been tested at the appropriate level.
5. Important error/edge cases have been considered.
6. No known critical blocker remains.
7. The feature has been verified in the actual application or appropriate automated tests.

If implementation exists but verification is incomplete, use:

`IMPLEMENTED — VERIFICATION PENDING`

Do not use `COMPLETE`.

---

## Preserve History

When updating this document:

- Preserve existing status history where applicable.
- Do not silently rewrite previous implementation history.
- Add a new entry when a significant status change occurs.
- Do not delete historical information merely because the current status changed.
- Keep historical entries concise and factual.

---

# 3. Status Definitions

Use only the following primary statuses unless there is a strong reason to introduce another status.

| Status | Meaning |
|---|---|
| `NOT STARTED` | No implementation work has started |
| `PLANNED` | Planned but implementation has not started |
| `IN PROGRESS` | Active implementation is underway |
| `IMPLEMENTED — VERIFICATION PENDING` | Implementation exists but required verification is incomplete |
| `COMPLETE` | Implemented and appropriately verified |
| `BLOCKED` | Cannot proceed because of a known dependency/blocker |
| `DEFERRED` | Intentionally postponed to a later phase |
| `REWORK REQUIRED` | Existing implementation does not satisfy current requirements |

Do not mark work as complete simply because:

- The UI exists
- The API endpoint exists
- The code compiles
- A happy-path test passes
- A mock implementation exists
- A placeholder is present
- An AI coding agent generated the code

---

# 4. Verification Levels

Where useful, record the verification level.

### `V0 — Not verified`

No meaningful verification has been performed.

### `V1 — Static verification`

Examples:

- TypeScript compilation
- Lint
- Formatting
- Static checks

### `V2 — Automated verification`

Examples:

- Unit tests
- Integration tests
- API tests
- Component tests

### `V3 — Feature verification`

Feature tested through the relevant application workflow.

### `V4 — End-to-end verification`

Complete workflow verified across the relevant components.

Example:

```text
Mobile → API → MongoDB → Notification/Provider
````

### `V5 — Production-like verification`

Feature verified under realistic conditions such as:

* Slow network
* Intermittent network
* Offline → online transition
* Low-end Android device
* Production-like configuration
* Real external provider sandbox/test environment

Not every feature requires V5.

---

# 5. Project Phase

Current project phase:

**Phase:** `MVP DEVELOPMENT`

Update this when the project moves to another major phase.

Possible phases:

1. FOUNDATION
2. MVP DEVELOPMENT
3. MVP VERIFICATION
4. PILOT
5. PILOT FEEDBACK / HARDENING
6. PRODUCTION RELEASE
7. POST-MVP DEVELOPMENT

---

# 6. Overall Status

| Area                       | Status      | Verification | Notes |
| -------------------------- | ----------- | ------------ | ----- |
| Repository / Monorepo      | NOT STARTED | V0           |       |
| Shared Types               | NOT STARTED | V0           |       |
| Mobile Application         | NOT STARTED | V0           |       |
| Backend API                | NOT STARTED | V0           |       |
| Admin Application          | NOT STARTED | V0           |       |
| Authentication / OTP       | NOT STARTED | V0           |       |
| User / Roles               | NOT STARTED | V0           |       |
| Villages / Proximity       | NOT STARTED | V0           |       |
| Marketplace / Listings     | NOT STARTED | V0           |       |
| Search                     | NOT STARTED | V0           |       |
| Services Directory         | NOT STARTED | V0           |       |
| Interested / Contact Flow  | NOT STARTED | V0           |       |
| Notifications              | NOT STARTED | V0           |       |
| WhatsApp / SMS             | NOT STARTED | V0           |       |
| Offline / Sync             | NOT STARTED | V0           |       |
| Photo Upload               | NOT STARTED | V0           |       |
| Admin Operations           | NOT STARTED | V0           |       |
| Security / Audit           | NOT STARTED | V0           |       |
| Testing                    | NOT STARTED | V0           |       |
| Monitoring / Observability | NOT STARTED | V0           |       |
| Deployment                 | NOT STARTED | V0           |       |

> These values must be updated based on the actual repository. They are not claims that the features are currently implemented.

---

# 7. MVP Feature Status

## 7.1 Project Foundation

| Feature / Task                  | Status      | Verification | Notes |
| ------------------------------- | ----------- | ------------ | ----- |
| npm workspace root configuration | NOT STARTED | V0           | No package manifest present |
| npm workspaces                   | NOT STARTED | V0           | No package manifest or lockfile present |
| Root configuration              | NOT STARTED | V0           |       |
| Shared TypeScript configuration | NOT STARTED | V0           |       |
| Shared types package            | NOT STARTED | V0           |       |
| Shared validation package       | NOT STARTED | V0           |       |
| Shared constants package        | NOT STARTED | V0           |       |
| Shared utilities package        | NOT STARTED | V0           |       |
| Environment configuration       | NOT STARTED | V0           |       |
| Development scripts             | NOT STARTED | V0           |       |
| CI checks                       | NOT STARTED | V0           |       |

---

# 8. Mobile Application

## 8.1 Application Foundation

| Feature                  | Status      | Verification | Notes |
| ------------------------ | ----------- | ------------ | ----- |
| Expo application         | NOT STARTED | V0           |       |
| TypeScript               | NOT STARTED | V0           |       |
| Expo Router              | NOT STARTED | V0           |       |
| Navigation structure     | NOT STARTED | V0           |       |
| Zustand setup            | NOT STARTED | V0           |       |
| TanStack Query setup     | NOT STARTED | V0           |       |
| API client               | NOT STARTED | V0           |       |
| Error handling           | NOT STARTED | V0           |       |
| Localization framework   | NOT STARTED | V0           |       |
| Marathi language support | NOT STARTED | V0           |       |
| Hindi language support   | NOT STARTED | V0           |       |
| English language support | NOT STARTED | V0           |       |

---

# 9. Authentication

| Feature                       | Status      | Verification | Notes |
| ----------------------------- | ----------- | ------------ | ----- |
| Mobile number entry           | NOT STARTED | V0           |       |
| OTP request                   | NOT STARTED | V0           |       |
| OTP verification              | NOT STARTED | V0           |       |
| OTP expiry                    | NOT STARTED | V0           |       |
| OTP attempt limits            | NOT STARTED | V0           |       |
| Resend cooldown               | NOT STARTED | V0           |       |
| Authentication rate limiting  | NOT STARTED | V0           |       |
| Secure token storage          | NOT STARTED | V0           |       |
| Session restoration           | NOT STARTED | V0           |       |
| Logout                        | NOT STARTED | V0           |       |
| Account deactivation handling | NOT STARTED | V0           |       |
| Guest browsing                | NOT STARTED | V0           |       |

---

# 10. User and Roles

| Feature                           | Status      | Verification | Notes |
| --------------------------------- | ----------- | ------------ | ----- |
| User profile                      | NOT STARTED | V0           |       |
| Unified user account              | NOT STARTED | V0           |       |
| Buyer capability                  | NOT STARTED | V0           |       |
| Seller capability                 | NOT STARTED | V0           |       |
| Seller status after first listing | NOT STARTED | V0           |       |
| Service provider capability       | NOT STARTED | V0           |       |
| Coordinator role                  | NOT STARTED | V0           |       |
| Super Admin role                  | NOT STARTED | V0           |       |
| Role authorization                | NOT STARTED | V0           |       |
| Ownership checks                  | NOT STARTED | V0           |       |

---

# 11. Village and Proximity

| Feature                          | Status      | Verification | Notes |
| -------------------------------- | ----------- | ------------ | ----- |
| Village master data              | NOT STARTED | V0           |       |
| Village selection                | NOT STARTED | V0           |       |
| User village association         | NOT STARTED | V0           |       |
| Coordinator village management   | NOT STARTED | V0           |       |
| Manual village proximity mapping | NOT STARTED | V0           |       |
| GPS candidate suggestion         | NOT STARTED | V0           |       |
| Haversine calculation            | NOT STARTED | V0           |       |
| Server-side proximity validation | NOT STARTED | V0           |       |
| Authoritative manual mapping     | NOT STARTED | V0           |       |

**Important rule:**

GPS must only suggest proximity.

GPS/Haversine must never silently become the authoritative village relationship when manual administrative mapping is required.

---

# 12. Marketplace / Listings

| Feature                     | Status      | Verification | Notes |
| --------------------------- | ----------- | ------------ | ----- |
| Category structure          | NOT STARTED | V0           |       |
| Create listing              | NOT STARTED | V0           |       |
| Edit listing                | NOT STARTED | V0           |       |
| Delete/deactivate listing   | NOT STARTED | V0           |       |
| Listing expiry              | NOT STARTED | V0           |       |
| Quantity/unit               | NOT STARTED | V0           |       |
| Optional rate               | NOT STARTED | V0           |       |
| Photo attachment            | NOT STARTED | V0           |       |
| Perishable category         | NOT STARTED | V0           |       |
| Recurring supply category   | NOT STARTED | V0           |       |
| Mid shelf-life category     | NOT STARTED | V0           |       |
| Long shelf-life category    | NOT STARTED | V0           |       |
| Available Now               | NOT STARTED | V0           |       |
| Previously Available        | NOT STARTED | V0           |       |
| Relist                      | NOT STARTED | V0           |       |
| Duplicate listing detection | NOT STARTED | V0           |       |
| Seller ownership validation | NOT STARTED | V0           |       |
| Listing state transitions   | NOT STARTED | V0           |       |

---

# 13. Search

| Feature                   | Status      | Verification | Notes |
| ------------------------- | ----------- | ------------ | ----- |
| Basic search              | NOT STARTED | V0           |       |
| Typeahead                 | NOT STARTED | V0           |       |
| Typo tolerance            | NOT STARTED | V0           |       |
| Marathi search            | NOT STARTED | V0           |       |
| Hindi search              | NOT STARTED | V0           |       |
| English search            | NOT STARTED | V0           |       |
| Category filtering        | NOT STARTED | V0           |       |
| Village filtering         | NOT STARTED | V0           |       |
| Available Now filtering   | NOT STARTED | V0           |       |
| Previously Available      | NOT STARTED | V0           |       |
| MongoDB Atlas Search      | NOT STARTED | V0           |       |
| Device speech recognition | NOT STARTED | V0           |       |

Offline search must only operate on cached data and must clearly communicate its limited scope.

---

# 14. Services Directory

| Feature                | Status      | Verification | Notes |
| ---------------------- | ----------- | ------------ | ----- |
| Service categories     | NOT STARTED | V0           |       |
| Create service profile | NOT STARTED | V0           |       |
| Edit service profile   | NOT STARTED | V0           |       |
| Search services        | NOT STARTED | V0           |       |
| Profession search      | NOT STARTED | V0           |       |
| Keyword search         | NOT STARTED | V0           |       |
| Village filtering      | NOT STARTED | V0           |       |
| Self-declared status   | NOT STARTED | V0           |       |
| Verification status    | NOT STARTED | V0           |       |
| Medical disclaimer     | NOT STARTED | V0           |       |

Service providers must not be presented as verified unless verification actually exists.

---

# 15. Interested / Contact Flow

| Feature                       | Status      | Verification | Notes |
| ----------------------------- | ----------- | ------------ | ----- |
| Interested action             | NOT STARTED | V0           |       |
| Interested offline queue      | NOT STARTED | V0           |       |
| Idempotent Interested request | NOT STARTED | V0           |       |
| Seller notification           | NOT STARTED | V0           |       |
| Notify Farmer fallback        | NOT STARTED | V0           |       |
| Contact privacy               | NOT STARTED | V0           |       |
| Contact disclosure rules      | NOT STARTED | V0           |       |

Gaavli does not control the transaction after connecting the parties.

---

# 16. Notifications

| Feature                       | Status      | Verification | Notes |
| ----------------------------- | ----------- | ------------ | ----- |
| In-app notifications          | NOT STARTED | V0           |       |
| Push notifications            | NOT STARTED | V0           |       |
| Notification preferences      | NOT STARTED | V0           |       |
| Notification consent          | NOT STARTED | V0           |       |
| WhatsApp provider abstraction | NOT STARTED | V0           |       |
| SMS provider abstraction      | NOT STARTED | V0           |       |
| WhatsApp consent              | NOT STARTED | V0           |       |
| SMS consent                   | NOT STARTED | V0           |       |
| STOP/opt-out handling         | NOT STARTED | V0           |       |
| 6 AM digest                   | NOT STARTED | V0           |       |
| Skip empty digest             | NOT STARTED | V0           |       |
| Language-specific templates   | NOT STARTED | V0           |       |

Registration must never automatically imply marketing consent.

---

# 17. Offline-First / Synchronization

Refer to:

`docs/OFFLINE_SYNC.md`

| Feature                    | Status      | Verification | Notes |
| -------------------------- | ----------- | ------------ | ----- |
| Expo SQLite                | NOT STARTED | V0           |       |
| Local schema               | NOT STARTED | V0           |       |
| SQLite migrations          | NOT STARTED | V0           |       |
| Cached reads               | NOT STARTED | V0           |       |
| Local drafts               | NOT STARTED | V0           |       |
| Persistent sync queue      | NOT STARTED | V0           |       |
| Sync engine                | NOT STARTED | V0           |       |
| Stable operationId         | NOT STARTED | V0           |       |
| API idempotency            | NOT STARTED | V0           |       |
| Retry policy               | NOT STARTED | V0           |       |
| Permanent failure handling | NOT STARTED | V0           |       |
| Conflict handling          | NOT STARTED | V0           |       |
| Pending sync UI            | NOT STARTED | V0           |       |
| Manual retry               | NOT STARTED | V0           |       |
| Manual Sync Now            | NOT STARTED | V0           |       |
| Offline listing creation   | NOT STARTED | V0           |       |
| Offline listing editing    | NOT STARTED | V0           |       |
| Offline Interested         | NOT STARTED | V0           |       |
| Offline opt-in             | NOT STARTED | V0           |       |
| Offline relist             | NOT STARTED | V0           |       |
| Offline photo handling     | NOT STARTED | V0           |       |
| Restart recovery           | NOT STARTED | V0           |       |

### Critical Offline Verification

The following workflow must eventually be verified:

```text
Create listing
    ↓
Network unavailable
    ↓
Listing saved locally
    ↓
App closed
    ↓
App restarted
    ↓
Listing still present
    ↓
Network restored
    ↓
Sync occurs
    ↓
Server accepts request
    ↓
Local state updated
    ↓
No duplicate listing created
```

This is a critical MVP acceptance test.

---

# 18. Photo Handling

| Feature                         | Status      | Verification | Notes |
| ------------------------------- | ----------- | ------------ | ----- |
| Photo selection                 | NOT STARTED | V0           |       |
| Image compression               | NOT STARTED | V0           |       |
| Local temporary storage         | NOT STARTED | V0           |       |
| R2/S3 upload                    | NOT STARTED | V0           |       |
| Upload retry                    | NOT STARTED | V0           |       |
| Upload failure handling         | NOT STARTED | V0           |       |
| Server confirmation             | NOT STARTED | V0           |       |
| Cleanup after successful upload | NOT STARTED | V0           |       |

Do not store image binaries directly inside MongoDB unless explicitly approved.

---

# 19. Backend API

| Feature                   | Status      | Verification | Notes |
| ------------------------- | ----------- | ------------ | ----- |
| Next.js application       | NOT STARTED | V0           |       |
| `/api/v1` routing         | NOT STARTED | V0           |       |
| Authentication middleware | NOT STARTED | V0           |       |
| Authorization middleware  | NOT STARTED | V0           |       |
| Zod validation            | NOT STARTED | V0           |       |
| Error handling            | NOT STARTED | V0           |       |
| API pagination            | NOT STARTED | V0           |       |
| Idempotency handling      | NOT STARTED | V0           |       |
| Conflict handling         | NOT STARTED | V0           |       |
| Rate limiting             | NOT STARTED | V0           |       |
| Audit logging             | NOT STARTED | V0           |       |
| Health check              | NOT STARTED | V0           |       |
| API tests                 | NOT STARTED | V0           |       |

---

# 20. Database

Refer to:

`docs/04-database/DATABASE.md`

| Area                 | Status      | Verification | Notes |
| -------------------- | ----------- | ------------ | ----- |
| MongoDB Atlas        | NOT STARTED | V0           |       |
| Mongoose setup       | NOT STARTED | V0           |       |
| User model           | NOT STARTED | V0           |       |
| Village model        | NOT STARTED | V0           |       |
| Listing model        | NOT STARTED | V0           |       |
| Category model       | NOT STARTED | V0           |       |
| Service model        | NOT STARTED | V0           |       |
| Interest model       | NOT STARTED | V0           |       |
| Notification model   | NOT STARTED | V0           |       |
| Consent model        | NOT STARTED | V0           |       |
| Audit model          | NOT STARTED | V0           |       |
| Idempotency records  | NOT STARTED | V0           |       |
| Required indexes     | NOT STARTED | V0           |       |
| Atlas Search indexes | NOT STARTED | V0           |       |

Database implementation must follow `docs/04-database/DATABASE.md`.

---

# 21. Admin Application

| Feature                       | Status      | Verification | Notes |
| ----------------------------- | ----------- | ------------ | ----- |
| Next.js application           | NOT STARTED | V0           |       |
| Admin authentication          | NOT STARTED | V0           |       |
| Coordinator role              | NOT STARTED | V0           |       |
| Super Admin role              | NOT STARTED | V0           |       |
| Village management            | NOT STARTED | V0           |       |
| Proximity management          | NOT STARTED | V0           |       |
| Listing management            | NOT STARTED | V0           |       |
| User management               | NOT STARTED | V0           |       |
| Service management            | NOT STARTED | V0           |       |
| Notification management       | NOT STARTED | V0           |       |
| Platform settings             | NOT STARTED | V0           |       |
| Audit log view                | NOT STARTED | V0           |       |
| Server-side pagination        | NOT STARTED | V0           |       |
| Filtering                     | NOT STARTED | V0           |       |
| Search                        | NOT STARTED | V0           |       |
| Destructive action protection | NOT STARTED | V0           |       |
| Conflict handling             | NOT STARTED | V0           |       |

Admin application must never bypass backend authorization.

---

# 22. Security and Privacy

| Feature                 | Status      | Verification | Notes |
| ----------------------- | ----------- | ------------ | ----- |
| Authentication security | NOT STARTED | V0           |       |
| Authorization           | NOT STARTED | V0           |       |
| OTP rate limiting       | NOT STARTED | V0           |       |
| API rate limiting       | NOT STARTED | V0           |       |
| Input validation        | NOT STARTED | V0           |       |
| Mongo query safety      | NOT STARTED | V0           |       |
| Contact privacy         | NOT STARTED | V0           |       |
| Location privacy        | NOT STARTED | V0           |       |
| Notification privacy    | NOT STARTED | V0           |       |
| Local data minimization | NOT STARTED | V0           |       |
| Secure token storage    | NOT STARTED | V0           |       |
| Admin audit logging     | NOT STARTED | V0           |       |
| Deactivation handling   | NOT STARTED | V0           |       |

Refer to:

`docs/SECURITY_PRIVACY.md`

---

# 23. Testing Status

| Test Area              | Status      | Verification | Notes |
| ---------------------- | ----------- | ------------ | ----- |
| TypeScript checks      | NOT STARTED | V0           |       |
| Lint                   | NOT STARTED | V0           |       |
| Formatting             | NOT STARTED | V0           |       |
| Unit tests             | NOT STARTED | V0           |       |
| API integration tests  | NOT STARTED | V0           |       |
| Mobile tests           | NOT STARTED | V0           |       |
| Admin tests            | NOT STARTED | V0           |       |
| Authentication tests   | NOT STARTED | V0           |       |
| Authorization tests    | NOT STARTED | V0           |       |
| Idempotency tests      | NOT STARTED | V0           |       |
| Conflict tests         | NOT STARTED | V0           |       |
| Offline tests          | NOT STARTED | V0           |       |
| Restart/recovery tests | NOT STARTED | V0           |       |
| Notification tests     | NOT STARTED | V0           |       |
| Security tests         | NOT STARTED | V0           |       |
| End-to-end tests       | NOT STARTED | V0           |       |

---

# 24. Observability and Monitoring

| Feature                         | Status      | Verification | Notes |
| ------------------------------- | ----------- | ------------ | ----- |
| Application logging             | NOT STARTED | V0           |       |
| API error logging               | NOT STARTED | V0           |       |
| Sentry                          | NOT STARTED | V0           |       |
| Sync metrics                    | NOT STARTED | V0           |       |
| API performance monitoring      | NOT STARTED | V0           |       |
| Notification failure monitoring | NOT STARTED | V0           |       |
| Provider failure monitoring     | NOT STARTED | V0           |       |
| Health endpoint                 | NOT STARTED | V0           |       |

Do not log:

* OTPs
* Authentication tokens
* Passwords
* Sensitive personal information
* Full contact information unless necessary
* Sensitive request payloads

---

# 25. Deployment

| Area                             | Status      | Verification | Notes |
| -------------------------------- | ----------- | ------------ | ----- |
| API deployment                   | NOT STARTED | V0           |       |
| Admin deployment                 | NOT STARTED | V0           |       |
| MongoDB production configuration | NOT STARTED | V0           |       |
| R2/S3 production configuration   | NOT STARTED | V0           |       |
| Mobile build configuration       | NOT STARTED | V0           |       |
| Android build                    | NOT STARTED | V0           |       |
| iOS build                        | NOT STARTED | V0           |       |
| Environment secrets              | NOT STARTED | V0           |       |
| Production monitoring            | NOT STARTED | V0           |       |
| Backup/recovery process          | NOT STARTED | V0           |       |

---

# 26. Intentionally Deferred / Future Features

The following features are intentionally outside the current MVP unless explicitly re-approved.

| Feature                     | Status   | Reason                                 |
| --------------------------- | -------- | -------------------------------------- |
| In-app chat                 | DEFERRED | Not required for MVP                   |
| Payments                    | DEFERRED | Gaavli does not control transactions   |
| Delivery management         | DEFERRED | Not required for MVP                   |
| Ratings/reviews             | DEFERRED | Not required for MVP                   |
| CRM                         | DEFERRED | Not required for MVP                   |
| Live transport coordination | DEFERRED | Future module                          |
| Complex transport tracking  | DEFERRED | Future module                          |
| Microservices               | DEFERRED | Modular monolith preferred             |
| Redis/BullMQ                | DEFERRED | Add only when required                 |
| Kafka                       | DEFERRED | Not required for MVP                   |
| Elasticsearch/OpenSearch    | DEFERRED | MongoDB Atlas Search sufficient        |
| Runtime LLM dependency      | DEFERRED | Deterministic implementation preferred |
| Kubernetes                  | DEFERRED | Not required                           |
| GraphQL                     | DEFERRED | REST sufficient                        |

AI coding agents must not implement deferred features unless explicitly instructed.

---

# 27. Known Issues / Blockers

Use this section for currently known blockers or significant implementation issues.

| ID | Issue | Area | Severity | Status | Owner | Notes |
| -- | ----- | ---- | -------- | ------ | ----- | ----- |
|    |       |      |          |        |       |       |

Severity:

* `CRITICAL`
* `HIGH`
* `MEDIUM`
* `LOW`

Do not hide known blockers by changing the feature status to complete.

---

# 28. Technical Debt

Record meaningful technical debt here.

| ID | Area | Technical Debt | Impact | Priority | Status |
| -- | ---- | -------------- | ------ | -------- | ------ |
|    |      |                |        |          |        |

Only record actionable technical debt.

Do not use this section as a general TODO list.

---

# 29. Current Sprint / Active Work

## Current Focus

**Feature / Task:**
**Status:**
**Started:**
**Expected scope:**

### Current Tasks

* [ ]
* [ ]
* [ ]

### Verification Required

* [ ]
* [ ]
* [ ]

### Dependencies / Blockers

*

---

# 30. Recently Completed

Record significant recently completed work.

| Date | Feature / Task | Status   | Verification | Notes |
| ---- | -------------- | -------- | ------------ | ----- |
|      |                | COMPLETE | V            |       |

Keep this section reasonably short.

Older entries should move to the historical log.

---

# 31. Implementation History

Preserve significant status changes here.

Format:

```text
YYYY-MM-DD
Feature:
Previous status:
New status:
Verification:
Summary:
```

Example:

```text
2026-10-10
Feature: Offline listing creation
Previous status: IN PROGRESS
New status: IMPLEMENTED — VERIFICATION PENDING
Verification: V1
Summary: Local SQLite persistence and sync queue implemented. Restart and
offline-to-online verification still pending.
```

Another example:

```text
2026-10-12
Feature: Offline listing creation
Previous status: IMPLEMENTED — VERIFICATION PENDING
New status: COMPLETE
Verification: V4
Summary: Offline creation, app restart, network recovery, server sync and
duplicate prevention verified successfully.
```

Do not remove historical entries when status changes.

---

# 32. Verification Evidence

For important features, record concise evidence of verification.

Example:

```text
Feature: Offline Listing Creation

Verification:
- TypeScript: PASS
- Unit tests: PASS
- API integration tests: PASS
- Android device test: PASS
- Offline → online sync: PASS
- App restart recovery: PASS
- Duplicate prevention: PASS

Verified by:
Date:
Build / commit:
Notes:
```

Do not paste large logs into this document.

Reference the relevant test, issue, PR, commit, or report where available.

---

# 33. Release Readiness

Before an MVP release, review the following.

## Product

* [ ] MVP requirements implemented
* [ ] No critical MVP feature remains incomplete
* [ ] No unauthorized scope has been introduced
* [ ] Deferred features remain deferred

## Authentication

* [ ] OTP flow verified
* [ ] OTP abuse protections verified
* [ ] Session handling verified
* [ ] Logout/deactivation verified

## Marketplace

* [ ] Listing lifecycle verified
* [ ] Ownership verified
* [ ] Duplicate prevention verified
* [ ] Expiry/relist verified
* [ ] Contact/privacy rules verified

## Offline

* [ ] Offline listing creation verified
* [ ] Offline edit verified
* [ ] Interested verified
* [ ] Queue persistence verified
* [ ] App restart verified
* [ ] Retry verified
* [ ] Conflict handling verified
* [ ] Duplicate prevention verified

## Notifications

* [ ] Consent verified
* [ ] Opt-out verified
* [ ] In-app notifications verified
* [ ] WhatsApp/SMS provider behavior verified
* [ ] Digest behavior verified

## Admin

* [ ] Coordinator authorization verified
* [ ] Super Admin authorization verified
* [ ] Destructive action protection verified
* [ ] Audit logging verified
* [ ] Concurrent edit/conflict behavior verified

## Security

* [ ] Authentication tests passed
* [ ] Authorization tests passed
* [ ] Input validation verified
* [ ] Rate limits verified
* [ ] Sensitive logging reviewed
* [ ] Contact/location privacy reviewed

## Production

* [ ] Production environment configured
* [ ] Secrets configured securely
* [ ] Monitoring configured
* [ ] Error reporting configured
* [ ] Database backup/recovery verified
* [ ] Android release build verified

---

# 34. AI Agent Finalization Checklist

Before marking a feature `COMPLETE`, the AI coding agent MUST verify:

### Requirements

* [ ] Relevant requirements document was read
* [ ] Relevant architecture rules were followed
* [ ] No requirement was invented
* [ ] No deferred feature was accidentally implemented

### Implementation

* [ ] Production-quality implementation exists
* [ ] No placeholder/mock implementation remains
* [ ] No unnecessary dependencies were introduced
* [ ] No unrelated refactoring was performed
* [ ] Existing behavior was not unintentionally broken

### Testing

* [ ] Relevant automated tests added/updated
* [ ] Relevant tests pass
* [ ] Error cases considered
* [ ] Authorization/ownership tested where applicable
* [ ] Offline behavior tested where applicable
* [ ] Idempotency tested where applicable
* [ ] Conflict behavior tested where applicable

### Verification

* [ ] Feature was actually verified
* [ ] Verification level recorded
* [ ] Known limitations documented
* [ ] Implementation status updated

### Documentation

* [ ] API_SPEC.md updated if API changed
* [ ] DATABASE.md updated if data model changed
* [ ] OFFLINE_SYNC.md updated if offline behavior changed
* [ ] SECURITY_PRIVACY.md updated if security/privacy behavior changed
* [ ] Relevant AGENTS.md updated if development rules changed
* [ ] IMPLEMENTATION_STATUS.md updated

---

# 35. Rules for AI Agents

AI coding agents MUST:

1. Read `docs/IMPLEMENTATION_STATUS.md` before implementation work.
2. Check whether the requested feature is already implemented.
3. Check whether the feature is marked deferred or blocked.
4. Avoid duplicating existing functionality.
5. Update the status after meaningful implementation work.
6. Preserve historical status information.
7. Record verification honestly.
8. Use `IMPLEMENTED — VERIFICATION PENDING` when implementation exists but verification is incomplete.
9. Use `REWORK REQUIRED` when existing implementation does not meet current requirements.
10. Record blockers instead of pretending the feature is complete.
11. Update related documentation when implementation changes architecture, API, database, security, or offline behavior.
12. Never mark a feature `COMPLETE` based solely on code generation.

AI agents MUST NOT:

* Mark unfinished work as complete
* Delete status history
* Remove blockers to make the project look healthier
* Claim tests passed when they were not run
* Claim manual verification that did not happen
* Treat compilation as feature completion
* Implement intentionally deferred features without approval
* Replace authoritative documentation with assumptions

---

# 36. Definition of "Complete"

A feature is `COMPLETE` only when:

```text
Requirement understood
        ↓
Implementation completed
        ↓
Relevant code reviewed
        ↓
Automated checks/tests passed
        ↓
Relevant edge cases considered
        ↓
Feature behavior verified
        ↓
Related documentation updated
        ↓
Implementation status updated
        ↓
COMPLETE
```

If any required stage is missing:

```text
Do NOT mark COMPLETE
```

Use the appropriate intermediate status instead.

---

# 37. Project North Star

Gaavli is built for real village conditions.

The application should remain:

* Simple
* Lightweight
* Reliable
* Marathi-first
* Useful on low-cost Android devices
* Usable with weak/intermittent networks
* Safe with user data
* Honest about data freshness
* Honest about verification
* Free from unnecessary complexity

The implementation status must reflect reality.

**Code status is not the same as requirement status.**

**A feature is complete only when it works and has been verified.**

```
