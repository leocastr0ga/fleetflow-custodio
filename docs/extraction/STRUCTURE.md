# FleetFlow AI demo: extracted structure and visual form

Scope: the public demo at `https://beconfidency.agency/works/demo/fleetflow` and the app it embeds.
Method: REA `capture-browser-scenario` (Playwright, 1280x720, en-US unless noted) for screens, accessibility trees and DOM; REA `analyze-web-bundle` over a loopback CDP page for the bundle; the CSS custom properties and component chunk names read from the downloaded bundle (`rea/` holds the raw Evidence; no bundle file is kept in this tree).
Everything below is what the files on disk show. Where a value comes from the accessibility tree it is a label as rendered; where it comes from CSS it is the literal value in the stylesheet.

---

## 1. Real origin and how it is served

- **Wrapper** `https://beconfidency.agency/works/demo/fleetflow`: HTML with `<title>FleetFlow AI Live | Be Confidency</title>`, `robots: noindex, nofollow`. Top bar text `FleetFlow AI · live production site · produced by Be Confidency`, a "Back to case study" link to `/works/fleetflow`, and one full-height `<iframe src="https://fleetflow.beconfidency.agency" title="FleetFlow AI, live website">`.
- **App origin** `https://fleetflow.beconfidency.agency`: static SPA (Vite build). Entry `/assets/index-_9v5AofK.js`, CSS `/assets/index-DCWFRwO-.css`, about 90 lazily loaded chunks under `/assets/`. Deep links are served by the same origin (client-side routing).
- **Stack evidenced in the bundle:** React (`version` string `19.3.0` found; not confirmed as React core), react-router (`react-router/dom`, `route-pattern`), i18next and react-i18next (bundled), Radix primitives (section 6), Tailwind CSS v4 (`@theme` custom properties, `rtl:` and `font-latin` variants), Okta SSO reference (`westbay.okta.com` string).
- **Data:** no backend API paths were found (`fetch` appears once, generic). Sample data (shipments, drivers, customers) is seeded in the bundle. Static analysis found 0 endpoints (`analyze-web-bundle`).

### Route table

Route source: the router `path:` literals read from the downloaded bundle, cross-checked against the in-app "Screen index" (`/screens`), which lists 85 linked screens.

| Path | Screen (H1) | Notes |
|---|---|---|
| `/` | Good morning, Sarah (Overview) | sidebar "Overview"; `?state=loading`, `?state=offline`, `?state=error`, `?overlay=search\|notifications\|assistant\|profile` |
| `/shipments` | Shipments | tabs/filters; `?state=loading`, `?state=empty`, `?state=selected` |
| `/shipments/new` | New shipment | `?state=errors` |
| `/shipments/SF-48291` | Shipment SF-48291 | `?state=rerouted`, `?modal=approve-reroute\|reassign-driver\|share-tracking` |
| `/dispatch` | Dispatch | `?modal=auto-assign\|assign-load` |
| `/tracking` | Live tracking | `?state=rerouted` |
| `/routes/R-1042` | Route optimization | `?modal=edit-stops` |
| `/exceptions` | Exceptions | `?modal=log-exception\|rules`, `?state=empty` |
| `/exceptions/EX-2291` | Failed delivery at Davis | `?modal=resolve` |
| `/drivers` | Drivers | |
| `/drivers/new` | Add driver | |
| `/drivers/marcus-johnson` | Marcus Johnson | driver detail |
| `/vehicles` | Vehicles | |
| `/vehicles/new` | Add vehicle | |
| `/vehicles/V-204` | Sleeper tractor · V-204 | `?modal=schedule-service` |
| `/customers` | Customers | `?modal=import` |
| `/customers/new` | New customer | |
| `/customers/acme-retail` | Acme Retail | `?modal=brief` |
| `/communication` | Inbox | `?modal=new-message\|templates` |
| `/communication/acme-retail` | Inbox (mobile thread) | |
| `/agents` | AI agents | `?modal=pause-all` |
| `/agents/dispatch` | Dispatch Agent | `?modal=sandbox` |
| `/agents/activity` | Activity log | |
| `/analytics` | Analytics | `?modal=schedule-report` |
| `/documents` | Documents | `?modal=upload\|request`, `?state=empty` |
| `/settings/organization` | Settings / Organization | `?modal=add-location` |
| `/settings/team` | Settings / Team & roles | `?modal=invite\|edit-role` |
| `/settings/notifications` | Settings / Notifications | |
| `/settings/integrations` | Settings / Integrations | `?modal=add\|api-keys` |
| `/settings/ai` | Settings / AI & automation | |
| `/settings/billing` | Settings / Billing | `?modal=change-plan`, `?state=no-access` |
| `/settings/security` | Settings / Security | |
| `/settings/audit` | Settings / Audit logs | `?modal=retention` |
| `/more` | More (mobile navigation) | |
| `/screens` | Screen index | 85 linked screens, language radio EN/AR |
| `/login` | Sign in to FleetFlow | `?state=error`; `/login/verify` (2FA) |
| `/forgot-password`, `/forgot-password/sent` | Reset your password / Check your email | |
| `/reset-password` | Set a new password | |
| `/invite` | Join your team on FleetFlow | |
| `/kit`, `/kit/{ai,cards,charts,core,forms,map,ops}` | Components (design kit) | not in the sidebar |
| `*` | Not found: "We can't find that page" (Error 404) | `/this-page-does-not-exist` |
| `?state=error` on any page | "Something went wrong on our side" (Error 500 · Ref 7F3A-21C) | |

Note: the Screen index says "86 screens"; 85 linked entries were found in its tree.

---

## 2. Global layout

### Left rail (sidebar)
- Collapsed by default at 1280 px: `<html data-sidebar="collapsed">`. Icon rail 72 px (`--rail-w:72px`), expanded 232 px (`--rail-w:232px`), toggled by the "Expand sidebar" button. Labels show when expanded.
- Top: FleetFlow mark (link to `/`).
- **Operations**: Overview (`/`), Shipments (`/shipments`), Dispatch (`/dispatch`), Tracking (`/tracking`), Routes (`/routes/R-1042`), Exceptions (`/exceptions`, badge **24**, "24 new").
- **Network**: Drivers, Vehicles, Customers, Communication (`/communication`, badge **6**).
- **Intelligence**: AI agents (`/agents`, badge **3**), Analytics, Documents (`/documents`).
- Bottom: Settings (`/settings/organization`), Language button ("Language: English"), "Ask FleetFlow AI" button (opens the assistant overlay), user button "Your profile" (Sarah Bennett, Operations Manager, avatar; opens the account menu overlay).
- The "Routes" item has no badge.

### Page header (every screen)
- Breadcrumb line above the title, e.g. `Operations / Dispatch`, `Settings / Organization`, `Shipments / Acme Retail / SF-48291`, `Planning / Routes / R-1042`, `Insights / Analytics · Sep 4 to Oct 3`.
- H1 `text-h1` (28 px), `md:text-display-lg` (40 px) at desktop widths. Detail pages use a "Back to …" link above the H1.
- Right-side header controls (overview): global search field "Search shipments, drivers… Opens global search" with a `⌘K` hint; "Monitoring 1,284 · 3 approvals" pill (→ `/agents`); primary **New shipment** button (→ `/shipments/new`); **Notifications** bell with count badge `12`; **Help** icon button.
- Settings pages: header actions **Preview documents** and **Save changes** (not on every subsection; e.g. team uses **Export audit log** and **Invite member**).
- Page-specific actions are listed per screen in section 3.

### Right panels / side regions
- Overview: "Operations brief" card (right column, tinted purple), "Oakland → Sacramento" route card (left column, large), "Live network" map card, "Dispatch timeline".
- Dispatch: map (left), "Driver timeline" and "Dispatch queue" panels (right/bottom), "Dispatch Agent" card.
- Live tracking: "On the road" vehicle list (left), map (center), vehicle detail panel (V-204) on the right.
- Shipment detail: route card, load plan, documents, delivery-risk card, shipment timeline.

### Overlays (dialogs, opened by query string)
- **Global search** `?overlay=search`: dialog "Search FleetFlow", combobox, filter chips All 8 / Shipments 1 / Customers 1 / Drivers 1 / Routes 1, close (Esc).
- **Notifications** `?overlay=notifications`: "Mark all read", "Notification settings", "Close notifications", radios All / Approvals · 3 / Mentions / System. Empty state "Nothing new since 11:42 AM".
- **FleetFlow AI assistant** `?overlay=assistant`: "FleetFlow AI" panel, "6 agents · sees what you see", scope chips Shipments / "3 selected" / Today / Approve, Expand and Close buttons.
- **Account menu** `?overlay=profile`: availability ("Available · approvals come to you"), Keyboard shortcuts (⌘/), Help and support, Switch workspace (Westbay), language buttons English / العربية.

### User card and AI entry point
- User: "Sarah Bennett", role "Operations Manager", organization "Westbay Freight" (`/more` account button).
- AI entry points: sidebar "Ask FleetFlow AI", header "Monitoring" pill, "Operations brief" card, each agent card, assistant overlay.

### Mobile navigation
- `/more` is the mobile navigation page (labelled "More (mobile)" in the Screen index). Its groups: **Operations** (Shipments 1,284, Routes, Documents), **People and fleet** (Drivers 64, Vehicles 86, Customers 48, Inbox 6 new), **AI and insights** (AI agents 3 new, Analytics, Ask FleetFlow AI), **Workspace** (Settings, Screen index), **Sign out** (→ `/login`). Not clicked.

---

## 3. Screens

Notation: `[role] "label"`. Screen files are in `screens/` (name = index id). Sample values are as rendered.

### 3.1 Overview `/` (`s01-operations-overview.png`)
- H1 "Good morning, Sarah"; date line "Saturday, October 3 · 11:58 AM PT"; subtitle "Here's what needs your attention across today's operation."
- KPI band (region "Today at a glance"): Active shipments **1,284** (+8.4%, vs 1,184 last Saturday); In transit **842** (65.6%, 214 vehicles on road); Delivered today **612** (+11%, on pace for 1,040); Delayed **37** (+6, since 9:00 AM); At risk **18** ("AI watching"); Exceptions **24** (4 critical, 7 high · 13 open).
- Route card "Oakland → Sacramento": "Route agent flagged · 26 min ago", status badge "At Risk", SF-48291 · Acme Retail · 14 pallets; fields Window 15:00–15:30, ETA now 15:49 (+47 min vs plan), With detour 15:18 (inside window), Speed 38 mph, Fuel·range 64% · 412 mi, Reefer 34.1°F set 34°F, Load 14/26 pallets · 8,420 lb; driver Marcus Johnson, V-204. Route progress list (Oakland DC 09:48 → Richmond 10:41 → Truck is here → Fairfield 12:55 → Sacramento ETA 15:49).
- Operations brief card: "6 agents · 92% confidence · 11:56", summary "18 shipments may miss their delivery windows…"; contributing causes with % bars (Route delays on I-80 and I-580 100%; Oakland DC dock backlog 71%; Driver schedule conflicts 57%; Missing delivery confirmations 29%); "Proposed · needs your approval": Reroute 5 drivers (saves 2h 40m), Reassign 3 shipments, Notify 4 customers (drafts ready). Buttons "Brief options", "Review recommendations", link "View AI activity".
- Live network map (18 items): warehouses (Oakland DC, Sacramento Hub, Stockton Cross-dock), drop-offs (Acme Retail, Vertex Commerce, Atlas Home Goods, Northstar Supply), shipment pins (SF-48291 at risk, SF-49120 …), zoom/recenter/layers buttons.
- Dispatch timeline: rows per driver (Marcus J. SF-48291, Emily R. SF-49281, Luis H. available) with time blocks and "AI suggestion" blocks drawn dashed.
- Data shape (inferred from rendered fields): shipment {id, customer, pallets, weight_lb, route{origin,dest,window,eta,detour_eta}, status, risk}, driver {name, vehicle, hours_on_duty}, KPI {value, delta_pct, subtitle}.

### 3.2 Dispatch `/dispatch` (`s02-ai-dispatch-center.png`)
- Header action: **Auto-assign 12** (→ modal `auto-assign`), **New shipment**.
- Dispatch map with filter group (Vehicles 214 pressed, Delayed 37, At risk 18, Warehouses 3), legend On time / Delayed / AI proposed, map controls incl. Full screen.
- "Route comparison for SF-48291": current I-80 E +47 min, arrives 15:49; proposed I-680 −31 min, 15:18; buttons **Approve reroute**, **Compare**.
- Driver timeline (today 08:00–17:00): driver blocks with shipment and time ranges; button **Assign next load**; "View all".
- Dispatch queue: "46 loads · 12 need a decision today"; sort button; filter tabs All 46 / At risk 18 / Priority 9; queue cards: shipment (SF-48291 Acme Retail · 14 pallets · route times 09:14 and 15:49, driver Marcus Johnson), "Unassigned · 2 AI matches" for unassigned loads; link "View all 46 in Shipments".
- Dispatch Agent panel: "3 actions need you".

### 3.3 Tracking `/tracking` (`s03-live-tracking.png`)
- H1 "Live tracking"; layout radio group Map (checked) / Split / List; "Share ETA link"; search "Search vehicles, drivers and shipments".
- "On the road" list with filter tabs All 214 / Moving 186 / Alerts 7; vehicle rows (Marcus Johnson selected, Emily Rodriguez, Daniel Carter, Andre Williams, Robert Kim, Tyler Brooks).
- Map with "Show on the map" filters: All 1,284, Drivers 214, Shipments 842, Delayed 37, At risk 18, Completed 612.
- Vehicle detail V-204 "Sleeper tractor": buttons Message / Call Marcus Johnson, Close vehicle details; AI card "I-680 via Walnut Creek beats the I-80 slowdown" with **Approve reroute** / **Compare**.
- `?state=rerouted` variant (`s03b`, index label "Reroute approved").

### 3.4 Shipments `/shipments` (`s04-shipments.png`)
- H1 "Shipments"; view radio List (checked) / Board / Map; **Export**; **New shipment**.
- Status tabs: All 1,284 / In transit 842 / At risk 18 / Delayed 37 / Delivered 612 / Exceptions 24.
- Filter comboboxes: Date (Today), Customer (All), Lane (Northern California), Driver (Any), Risk (Any); **Add filter**, **Sort shipments**, **Columns**.
- Table "Shipments" columns: select checkbox, Shipment (id + "14 pallets · 8,420 lb"), Customer, Route (origin → destination, lane, miles), Driver (name · vehicle · type), Status (At Risk badge), ETA (time + "Window 3:00–3:30"), Risk (Medium), row "Actions for SF-…" menu.
- Sample row: SF-48291 · 14 pallets · 8,420 lb · Acme Retail · Oakland, CA → Sacramento, CA · I-80 E · 81 mi · Marcus Johnson V-204 · Sleeper tractor · At Risk · 3:49 PM · Window 3:00–3:30 · Medium.
- "Agents are watching 18 at-risk loads" button.
- Variants: `?state=selected` (bulk selection bar), `?state=loading`, `?state=empty` ("No results" shipments list).

### 3.5 Shipment detail `/shipments/SF-48291` (`s05-shipment-detail-sf-48291.png`)
- H1 "Shipment SF-48291"; breadcrumb "Shipments / Acme Retail / SF-48291"; **Share tracking**, **Call driver**, **Approve reroute**.
- Route card "Oakland → Sacramento" with Route progress; Load plan "53′ reefer TR-5531" (pallet list); "Documents · 3"; "Delivery risk · reroute via I-680" card with **Approve reroute**, **View route**, **Dismiss**; "Shipment timeline".
- Variant `?state=rerouted` (`s05b`); modals: `approve-reroute` (dialog "Approve route change?" with **Reject**, **Review details**, **Approve action**), `share-tracking`, `reassign-driver`.

### 3.6 Route optimization `/routes/R-1042` (`s06-routes-r-1042.png`)
- H1 "Route optimization"; breadcrumb "Planning / Routes / R-1042"; service-day radios Today / Tomorrow (checked) / Week; **Export manifest**, **Apply optimized route**.
- Panel "R-1042 · East Bay loop": 11 stops, each "Stop n, customer · city" with window and ETA (e.g. Stop 1 Acme · Emeryville window 7:00–9:00, ETA 7:24 AM; Stop 8 Harbor · Martinez "Was late · fixed", ETA 11:26 AM). Map with numbered stop markers and "Oakland DC, start and finish".
- "A better route is available": table columns Metric / Current / Optimized / Change; buttons **Apply to tomorrow**, **Edit stops**, **Keep current**.

### 3.7 Exceptions `/exceptions` (`s07-exceptions.png`)
- H1 "Exceptions"; **Rules**, **Log exception**; tabs Open 24 / Critical 4 / High 7 / Medium 9 / Low 4 / Resolved today 31; **Filter by status**, **Sort exceptions**.
- Table "Exceptions": Severity, Time, Shipment, Exception (link, e.g. "Address validation failed"), Impact, AI recommendation, Owner, Status; pagination Previous / 1 / 2 / 3 / Next.
- Variant `?state=empty`: "No open exceptions" with **View resolved today**, **Undo**, **Dismiss**.

### 3.8 Exception detail `/exceptions/EX-2291` (`s08-exception-ex-2291.png`)
- H1 "Failed delivery at Davis"; breadcrumb "Exceptions / EX-2291 · SF-48612"; **Assign**, **Open shipment**, **Mark resolved**.
- "Case facts"; "Impact"; recommendation card "Rebook SF-48612 for 8:00 AM tomorrow" with **Approve rebooking**, **Other slots**, **Dismiss**.
- "Draft message": Tone radios Professional (checked) / Concise / Reassuring; **Edit**, **Don't send**, **Send**.
- "Case timeline" with textbox "Internal note" and **Add note**; "Evidence" (photo "Receiving area at the store, closed for an inventory count", **Download BOL-48612.pdf**).
- Modal `?modal=resolve`: outcome combobox (Rebooked · Oct 4, 8:00 AM), redelivery cost textbox, reason chips Customer closed / Wrong address / Driver late / Weather.

### 3.9 AI agents `/agents` (`s10-ai-agents.png`)
- H1 "AI agents"; **Pause all agents** (modal: pause for 1 hour / until 6:00 PM / until I resume, reason textbox, "Tell the team in the Dispatch channel" checkbox).
- Summary "1,912 actions today. 94% needed no human, and 3 decisions are waiting for you."; groups "Runs on its own" / "Asks you first".
- Agent cards: Dispatch Agent, Route Agent, Exception Agent, Customer Agent, Fleet Agent, Operations Analyst.

### 3.10 Dispatch Agent `/agents/dispatch` (`s11-ai-agent-dispatch-agent.png`)
- H1 "Dispatch Agent"; switch "Agent active" (checked); **Test in sandbox**, **Save changes**; "Today" donut "31 approved, 8 dismissed, 3 pending"; "Reset to policy".
- "What this agent can do": one radiogroup per capability, five levels **Observe / Recommend / Draft / Approve first / Autonomous**. Capabilities: Assign drivers to new loads; Reassign active loads; Notify drivers; Change pickup appointments; Cancel shipments. Some levels disabled (e.g. Autonomous for reassign).
- Modal `sandbox` "Sandbox results": replay "Sep 26 to Oct 2 · 1,412 loads", compared with "Live policy v3.2", "6 decisions would change", **See all 6**, **Keep editing**, **Publish draft**.

### 3.11 Activity log `/agents/activity` (`s12-ai-activity-log.png`)
- H1 "Activity log"; "Back to AI agents"; **Export CSV**.
- Filters: Date (Today), Agent (All 6), Decision (Any), Outcome (Any), Shipment (Any).
- Table columns: Time, Agent, Action, Reason, Decision, Result; pagination 1–3 … 77; "Rows 25".

### 3.12 Customers `/customers` (`s13-customers.png`)
- H1 "Customers"; **Import** (modal), **New customer**.
- "Customer Agent insights" cards: Atlas Home Goods (**Open account brief**), BluePeak Distribution (**Draft proposal**), Summit Foods (**Send tracking link**).
- Table "Customer accounts": Company, Primary contact, Active, Completed, On-time, Revenue · 30d, Last interaction, Status; pagination 1–6.

### 3.13 Customer detail `/customers/acme-retail` (`s14-customer-acme-retail.png`)
- H1 "Acme Retail" (sub "Customers / Acme Retail · Enterprise"); **Message**, **Account brief** (modal).
- Tabs: Overview (selected), Shipments 296, Communication 48, Documents 36, Contracts 2, Billing, Addresses 6.
- Sections: Account health, Contacts, Top lanes · 30 days, Contracts · 2.
- Customer Agent card "account brief · updated 11:56 AM": **View analysis**, **Send ETA update**, **Offer Thursday dock slots**, **Schedule QBR · Oct 15**.
- Chart "On-time delivery · 30 days" with range radios 30d / 90d / 1y; latest 94.8%, low 93.6% (Sep 28), high 96.8% (Sep 13); alt table Date / On time / Late loads / Top cause.
- Modal `brief`: "Going well", "Watch", "Recommendation for the Oct 15 QBR"; **Export PDF**.

### 3.14 Communication `/communication` (`s15-communication.png`)
- H1 "Inbox"; **Templates** (modal), **New message** (modal).
- Segmented radios "Show conversations from": Customers (checked) / Drivers / Internal / AI drafts · 4.
- Thread "Conversation with Sarah Mitchell": **Call Sarah Mitchell**, **More actions**, link "Open shipment SF-48291".
- Draft message: Tone radios Professional / Concise / Reassuring; **Edit**, **Regenerate**, **Send**.
- Side panels: Shipment, Customer, Thread summary, Suggested replies (e.g. "Confirm 3:18 PM arrival", "Offer 8:00 AM tomorrow instead", "Share live tracking link").
- Modal `new-message`: To combobox, channel radios Email / SMS, About (SF-49412 · Mon, Oct 5), Subject textbox.

### 3.15 Drivers `/drivers` (`s16-drivers.png`)
- H1 "Drivers"; view radios Table (checked) / Cards / Map; **Export**; **Add driver**.
- Status tabs: All 64 / Driving 30 / Loading 6 / Available 9 / On break 3 / Off duty 16.
- Table "Drivers": Driver, Status, Location, Shipment, On-time, Hours today, Vehicle, Rating; pagination 1–7.

### 3.16 Driver detail `/drivers/marcus-johnson` (`s17-driver-marcus-johnson.png`)
- H1 "Marcus Johnson" (sub "DRV-2081 · CDL-A · Oakland DC"); **Call**.
- Regions: Today (route progress), Hours of service, Recent deliveries (link "All 162"), Profile, Documents.
- Agent card "Most reliable driver on the Sacramento lane": **Apply to schedule**, **Dismiss**.

### 3.17 Add driver `/drivers/new` (`s35-add-driver.png`)
- H1 "Add driver"; **Save draft**, **Add driver**; **Replace scans**, **Ask Kyle to upload**.
- "Step 01: Identity and contact": photo (Replace photo), First name, Last name, Date of birth, Mobile, etc.

### 3.18 Vehicles `/vehicles` (`s18-vehicles.png`)
- H1 "Vehicles"; view radios Cards (checked) / Table; **Service schedule**; **Add vehicle**.
- Filter buttons: All 86 / In service 74 / In shop 5 / Service due 6 / Low fuel 3 / Reefers 18.
- Driver avatars; "Fleet Agent" card with items (e.g. "Service V-077 reefer unit today", "Swap V-231 drive tires at Stockton", "Move V-118 brake service to Tuesday") each with **Approve**, **Review**, **Dismiss**.

### 3.19 Vehicle detail `/vehicles/V-204` (`s19-vehicle-v-204.png`)
- H1 "Sleeper tractor · V-204"; **Vehicle report**, **Schedule service**.
- Image "2023 Peterbilt 389, unit V-204"; chart "Engine hours per day" (average 9h 31m on 12 working days, 8% idle, target 10h; table Date / Driving / Idle).
- Recommendation "V-204 should get brake service within 12 days." with **Schedule service**, **Remind me**; "Service history"; "Live health".
- Modal `schedule-service`: service combobox (PM-B · oil, filters, lube), shop combobox, date radios (Tue Oct 6 best 6:00 AM, Wed Oct 7, Sat Oct 10), checkbox "Brake inspection · adds 40 min".

### 3.20 Add vehicle `/vehicles/new` (`s36-add-vehicle.png`)
- H1 "Add vehicle"; **Save draft**, **Add vehicle**, **Scan registration**, **Edit VIN**.
- "Step 01: Vehicle": Unit number (V-232), VIN, Model year, Type (combobox "Sleeper tractor"), Make (Volvo).

### 3.21 Analytics `/analytics` (`s20-analytics.png`)
- H1 "Analytics" (sub "Insights / Analytics · Sep 4 to Oct 3"); date range radios 7 days / 30 days (checked) / Quarter; **Export report**, **Schedule report**.
- "On-time delivery" chart (Sep 4 – Oct 3, latest 94.8%, low 93.6% Sep 28, high 96.8% Sep 13; alt table Date / On time / Late loads / Top cause).
- "Revenue by customer": Acme Retail $412.8k · 18%; Northstar Supply $318.4k · 14%; Vertex Commerce $276.1k · 12%; Atlas Home Goods $198.6k · 9%; BluePeak Distribution $154.2k · 7%.
- "Shipment volume" chart (peak 1,290 on Sep 30; alt table Date / Shipments / Delivered).
- Modal `schedule-report`: report combobox (Weekly operations summary), cadence radios Daily / Weekly (checked) / Monthly, send-at combobox (Mondays · 7:00 AM PT), recipients chips.

### 3.22 Documents `/documents` (`s21-documents.png`)
- H1 "Documents"; **Request from driver** (modal), **Upload** (modal).
- "Smart folders" buttons: Bills of lading 1,284 (all current loads covered); Proof of delivery 612 (3 missing today); Invoices 341 ($412.8k sent this month); Rate confirmations 96 (1 rate mismatch); Driver documents 64 (2 expiring in 45 days). "Review 4".
- Table "Documents": File, Type, Shipment, Uploaded by, Date, Status; row actions Download / More actions; "Table settings".
- Modal `upload`: drop zone "PDF, JPG or PNG · up to 25 MB each", selected files with remove buttons, **Cancel**, **Done**.
- Variant `?state=empty`: "Bring your paperwork into FleetFlow" with **Copy forwarding email**, **Upload documents**.

### 3.23 Settings (shared frame) `/settings/*`
- H1 "Settings"; left secondary nav (8 links): **Organization** `/settings/organization`, **Team & roles** `/settings/team`, **Notifications** `/settings/notifications`, **Integrations** `/settings/integrations`, **AI & automation** `/settings/ai`, **Billing** `/settings/billing`, **Security** `/settings/security`, **Audit logs** `/settings/audit`.
- Header actions vary: Organization "Preview documents", "Save changes"; Team "Export audit log", "Invite member"; Notifications "Send test", "Save changes"; Integrations "API docs", "Add integration"; AI "View audit log", "Save changes"; Billing "Download all invoices", "Change plan"; Security "Security report", "Save changes"; Audit "Retention policy", "Export CSV".

### 3.24 Settings / Organization `/settings/organization` (`s26-settings-organization.png`)
- Heading "Westbay Freight Co." with **Change logo**; "Operating defaults" with **Edit**; "Locations · 4" with **Add location** (modal: address, name, type Yard · parking and fuel, docks, hours 24 hours · 7 days, geofence 300 ft).
- "Customer facing identity": switch "Include live tracking link" (checked) and a sample message ("Westbay Dispatch: Your Vertex Commerce delivery arrives at 12:40 PM … Track live: wbf.link/49120").

### 3.25 Settings / Team & roles `/settings/team` (`s27-settings-team-roles.png`)
- **Export audit log**, **Invite member** (modal: work email, role radios Dispatcher (checked) / Operations Manager / Fleet Manager / Read only, location chips).
- Table "Workspace members": Member, Role, Scope, AI approvals, Last active, 2FA; row actions "Actions for <name>" (Sarah Bennett, Olivia Grant, James Whitaker, Hannah Price, Priya Nair, Kevin O'Brien); **Revoke**, **Resend**.
- Roles list: Admin (Full access, billing and AI policy, 1 member); Operations Manager (All high-impact approvals, 1); Dispatcher (Dispatch and routing, 3); Customer Success (CRM and customer messages, 1); Fleet Manager (Vehicles and maintenance, 1); Read only (Dashboards and reports, 0); **Edit roles** (modal with permission checkboxes View/Edit/Approve per area).
- "Admin audit log" section.

### 3.26 Settings / Notifications `/settings/notifications` (`s28-settings-notifications.png`)
- **Send test**, **Save changes**, **Reset to role defaults**.
- Table "What you get notified about": Event × channel (In app, Email, SMS, Push) plus "Needs your decision". Groups (AI approvals, Operations …) with checkboxes e.g. "Shipment at risk by Push", "Critical exceptions by SMS", "Driver hours risk by In app".

### 3.27 Settings / Integrations `/settings/integrations` (`s29-settings-integrations.png`)
- **API docs**, **Add integration** (modal with category buttons All / ELD and telematics / Accounting / Load boards / Messaging / Visibility).
- Integration cards with **Manage** / **Reconnect** / **Connect**: Samsara, Google Maps Platform, Caltrans QuickMap, Salesforce, Google Workspace, Twilio, QuickBooks Online (Reconnect), WEX Fleet, Slack (Connect).
- "API and webhooks" section with **Manage keys** (modal "API keys": keys with **Rotate** / **Revoke**, name textbox, expiry combobox "In 90 days · Jan 1, 2027").

### 3.28 Settings / AI & automation `/settings/ai` (`s30-settings-ai-automation.png`)
- **View audit log**, **Save changes**, **Reset to recommended**.
- "Default autonomy for agent actions" radios: Observe / Recommend / Draft / **Approve first** (default, checked) / Autonomous (each with a one-line description).
- "Permissions by capability": one radiogroup per capability (e.g. Assign and reassign drivers = Approve first; Send routine ETA updates = Autonomous; Rebook deliveries …).

### 3.29 Settings / Billing `/settings/billing` (`s31-settings-billing.png`)
- **Download all invoices**, **Change plan** (modal "Compare plans": Monthly / Yearly · save 15% (checked); plan cards Growth "Switch to Growth", Scale "Current plan" (disabled)).
- Plan region "Scale · yearly"; **Compare plans**, **Talk to sales**; "Usage this cycle" with **Usage history**; Invoices table (Invoice, Date, Amount, Status, Download) rows INV-2026-010 … 004, **View all**; "Payment and billing details".
- Variant `?state=no-access`: "Settings / Billing · No access".

### 3.30 Settings / Security `/settings/security` (`s32-settings-security.png`)
- **Security report**, **Save changes**.
- Sign in: "Single sign on with Okta" (switch, checked, **Okta settings**), "Two factor authentication" (checked), "Restrict to office networks" (off).
- Data protection: "Never train AI models on our data" (switch, checked, disabled), **Data processing terms**.
- "Your active sessions" with **Sign out other sessions** and per-session **Sign out**; "Security events"; "Compliance documents": **Download SOC 2 Type II**, **Download Data processing**, **Download Pen test summary**.

### 3.31 Settings / Audit logs `/settings/audit` (`s33-settings-audit-logs.png`)
- **Retention policy** (modal: People actions 2 years, Agent actions and evidence 2 years, Sign ins and sessions 1 year, Exports and API calls 1 year, Legal hold switch), **Export CSV**.
- Filters: Date (Today), Actor (People and agents), Type (All changes), Source (Any).
- Table "Audit events": Time, Actor, Action, Target, Source; pagination 1–3 … 140.

### 3.33 Modals (dialogs) — `?modal=` states
| Screen id | Path | Dialog title | Key controls |
|---|---|---|---|
| s09 | `/shipments/SF-48291?modal=approve-reroute` | Approve route change? | Reject, Review details, Approve action |
| s38 | `/dispatch?modal=auto-assign` | Auto-assign 12 loads? | checkboxes per load (Assign SF-49305 to Luis Hernandez, …), Book |
| s39 | `/dispatch?modal=assign-load` | Assign Marcus his next load | radio loads (SF-49436, SF-49441, SF-49447), Cancel, Assign SF-49436 |
| s40 | `/exceptions?modal=log-exception` | Log an exception | Shipment combobox, severity radios Low/Medium/High, type chips Delay/Temperature |
| s41 | `/vehicles/V-204?modal=schedule-service` | Schedule service for V-204 | service, shop, date radios, brake-inspection checkbox |
| s42 | `/shipments/SF-48291?modal=share-tracking` | Share live tracking | Copy link, recipient checkboxes, switches Live map and ETA, Reefer temperature |
| s43 | `/documents?modal=upload` | Upload documents | drop zone, pick shipment, Cancel, Done |
| s44 | `/settings/team?modal=invite` | Invite a teammate | Work email, role radios, location chips |
| s45 | `/analytics?modal=schedule-report` | Schedule a report | report, cadence, send-at, recipients |
| s46 | `/communication?modal=new-message` | New message | To, Email/SMS, About, Subject |
| s47 | `/agents?modal=pause-all` | Pause all agents? | duration radios, reason, team checkbox |
| s48 | `/shipments/SF-48291?modal=reassign-driver` | Reassign V-204 | driver radios (Lauren Diaz best fit, Marcus Johnson current, Kyle Dawson not ready), starts, reason |
| s49 | `/routes/R-1042?modal=edit-stops` | Edit stops on R-1042 | drag / move up / move down buttons per stop |
| s50 | `/exceptions/EX-2291?modal=resolve` | Resolve EX-2291 | outcome, redelivery cost, reason chips |
| s51 | `/exceptions?modal=rules` | Exception rules | Active 6 / Suggested 1 / Off 2 radios, rule switches, "Ask first" controls |
| s52 | `/agents/dispatch?modal=sandbox` | Sandbox results | replay window, compared-with, See all 6, Keep editing, Publish draft |
| s53 | `/customers?modal=import` | Import customers | CSV upload, column mapping comboboxes (Legal name, Website, …) |
| s54 | `/settings/team?modal=edit-role` | Edit role · Dispatcher | permission checkboxes View/Edit/Approve per area |
| s55 | `/settings/integrations?modal=add` | Add an integration | category filter buttons |
| s56 | `/settings/integrations?modal=api-keys` | API keys | Rotate, Revoke, name, expiry |
| s57 | `/settings/billing?modal=change-plan` | Compare plans | Monthly / Yearly radios, plan cards |
| s58 | `/settings/organization?modal=add-location` | Add a location | address, name, type, docks, hours, geofence |
| s59 | `/documents?modal=request` | Request documents from drivers | document chips (Proof of delivery, Bill of lading, Lumper receipt, Scale ticket, Inspection photos), driver checkboxes |
| s60 | `/settings/audit?modal=retention` | Retention policy | retention comboboxes, Legal hold switch |
| s61 | `/communication?modal=templates` | Message templates | template list (ETA update 412/mo Auto; Delay notice asks first; Delivery confirmation Auto; Dock appointment request; Invoice reminder; Exception apology asks first) |
| s62 | `/customers/acme-retail?modal=brief` | Acme Retail · account brief | Going well / Watch / QBR recommendation, Export PDF |

### 3.34 Create flows
- **New shipment** `/shipments/new` (`s34-new-shipment.png`): **Save draft**, **Create shipment**; "Filled by FleetFlow AI" dropzone (Rate confirmation or order file, Replace file, Paste email). Step 01 Customer and reference: Customer (Vertex Commerce), Contact (Rachel Adams), Customer PO (77341-118), Bill to (AP · Net 30), **Add a stop**. Pickup: Location (Oakland DC · Dock 4), Date (Mon, Oct 5), Window (8:00 to 10:00 AM). Delivery: Location (Vertex Commerce · San Jose), Date, Window (1:00 to 3:00 PM). Freight: Pallets 12, Weight 7,400, Commodity Consumer electronics, Equipment Dry van 53′, Special instructions. "Shipment preview" panel. Step sections 01–03 (Customer and reference; Pickup and delivery; Freight and equipment).
- Validation variant `?state=errors` (`s81`): alert with **Go to the first one**; Customer PO field `[invalid]`.
- **Add driver**, **Add vehicle**: see 3.17 and 3.20.
- **New customer** `/customers/new` (`s37-new-customer.png`): **Save draft**, **Create customer**, **Change domain**, **Import from email**. Step 01 Company and terms: Legal name (Redwood Market Co.), Website, Industry (Grocery · chilled), Headquarters (Sacramento, CA), Account owner (Sarah Bennett).

### 3.35 Auth flow (rendered in a centred card with a marketing panel)
- Marketing panel heading "Dispatch that runs itself. You approve what matters." with **Book a demo**; footer **Privacy**, **Terms**, **Status**.
- **Sign in** `/login` (`s63`): Work email, Password (**Show password**), checkbox "Keep me signed in for 30 days" (checked), **Sign in**, **Continue with SSO**, **Email me a sign-in link**. Error state `?state=error` (`s64`): alert + link "Reset your password".
- **Two-step verification** `/login/verify` (`s65`): heading "Enter your verification code"; six digit textboxes "Digit n of 6"; "Trust this browser for 30 days"; **Verify and sign in**, **Use a backup code**, **text me a code**.
- **Forgot password** `/forgot-password` (`s66`): Work email, **Send reset link**, status region. `/forgot-password/sent` (`s67`): "Check your email" with masked address.
- **Set new password** `/reset-password` (`s68`): "Set a new password" form (fields not inspected).
- **Accept invite** `/invite` (`s69`): "Join your team on FleetFlow"; Full name, Work email (disabled), Create a password, Terms checkbox, **Join Westbay Freight**, **Continue with SSO**.
- Not submitted or logged in. Sign out not clicked.

### 3.36 Empty, loading, error and special states
| Screen id | Path | Rendered state |
|---|---|---|
| s70 | `/shipments?state=loading` | Shipments page in loading state (visual not described) |
| s71 | `/?state=loading` | Overview loading |
| s72 | `/shipments?state=empty` | "No results" (index label) |
| s73 | `/exceptions?state=empty` | "No open exceptions", View resolved today |
| s74 | `/documents?state=empty` | "Bring your paperwork into FleetFlow", Copy forwarding email, Upload documents |
| s75 | `/?overlay=notifications&state=empty` | "Nothing new since 11:42 AM" |
| s76 | `/?overlay=search&state=empty` | "0 results" for SF-99812 |
| s77 | `/this-page-does-not-exist` | "We can't find that page", Search FleetFlow, Go to Overview |
| s78 | `/?state=error` | "Something went wrong on our side", Contact support, Try again, "Error 500 · Ref 7F3A-21C" |
| s79 | `/?state=offline` | Overview with status region and **Try again** |
| s80 | `/settings/billing?state=no-access` | Billing, no access |
| s81 | `/shipments/new?state=errors` | Validation alert, invalid field |

### 3.37 Design kit `/kit` and `/kit/{section}` (not in the sidebar; `kit-*.png`)
- Index H1 "Components". Sections and their headings:
  - `/kit/ai`: AI tag; Recommendation (expanded and item); Operations brief (signal and dark); Approval modal; Draft message; Agent card; Permission row (desktop, compact, mobile); Activity log; Assistant panel and action; FleetFlow AI; Intake banner.
  - `/kit/cards`: Operational cards; Vehicle cards; List rows; Metric card; Company mark; Timeline; Messages; Motion kit.
  - `/kit/charts`: Chart components; Engine hours (desktop, compact, mobile); Chart tooltip (hover); "Hover states · every chart has one".
  - `/kit/core`: Buttons; Status; Risk, severity, driver; Avatars; Controls; Fields; KPI band; Feedback; empty state "No shipments match these filters"; "Icons · 151".
  - `/kit/forms`: Settings nav (desktop, tablet); Settings rows; Integration cards; Profile menu; Create flow sections (Step 01–03); Radio cards and choice chips; Dropzone and files; Check rows.
  - `/kit/map`: Markers; Callout, controls, legend; Network canvas (Bay Area, shared by every map); map variants at 972×870 (desktop), 440×248 (overview card), 390×600 (mobile).
  - `/kit/ops`: Hero (Shipment focus), Oakland → Sacramento, Dispatch timeline (compact, all drivers), Route strip, Load plan (53 ft reefer), Hero (reroute approved).

---

## 4. Design tokens

Source: `index-DCWFRwO-.css` (Tailwind v4 `@theme`, values quoted exactly). Semantic names resolve to the `--ff-*` palette.

### Colors (`--ff-*`)
| Token | Value | Used as |
|---|---|---|
| `--ff-brand-50` / `-100` / `-200` | `#f4f0ff` / `#e7deff` / `#cfbeff` | brand tints (AI card background uses ai-50) |
| `--ff-brand-500` | `#6c3bff` | primary (purple) |
| `--ff-brand-600` / `-700` | `#5926f0` / `#4418c4` | hover / pressed |
| `--ff-ai-50` / `--ff-ai-400` | `#f7f4ff` / `#9b7bff` | AI surfaces |
| `--ff-lime-50` / `-400` / `-700` | `#f3fbdd` / `#c4f03a` / `#4a6600` | accent (lime) |
| `--ff-success-50` / `-500` / `-700` | `#eaf7ef` / `#18a058` / `#0e7a42` | on-time, approved |
| `--ff-warning-50` / `-500` / `-700` | `#fff6e5` / `#f5a524` / `#a86200` | at risk / "Ask first" |
| `--ff-danger-50` / `-500` / `-700` | `#ffefef` / `#f0484a` / `#c22427` | delayed, critical |
| `--ff-neutral-50` / `-500` / `-700` | `#f1f1ef` / `#909097` / `#55565c` | neutral chips |
| `--ff-bg-canvas` | `#f1f1ef` | page background |
| `--ff-bg-surface` | `#ffffff` | cards |
| `--ff-bg-subtle` / `--ff-bg-muted` | `#f6f6f4` / `#ebebe8` | subtle panels, hover |
| `--ff-bg-inverse` / `--ff-bg-inverse-2` | `#111113` / `#1e1e22` | dark panels |
| `--ff-border-default` / `-strong` / `-inverse` | `#e9e9e6` / `#d6d6d2` / `#2c2c31` | lines |
| `--ff-text-primary` | `#111113` | ink |
| `--ff-text-secondary` | `#55565c` | |
| `--ff-text-tertiary` | `#909097` | captions, overlines |
| `--ff-text-inverse` / `-inverse-muted` | `#ffffff` / `#a1a1a8` | on dark |
| Focus ring | `--shadow-focus: 0 0 0 3px #2e5cff3d` | `.focus-ring:focus-visible` (blue, not brand) |
| Black / white | `#000000` / `#ffffff` | |

Utility names observed in the DOM: `bg-canvas`, `bg-surface`, `bg-subtle`, `bg-muted`, `text-primary|secondary|tertiary`, `border-strong`, `bg-line`, `text-caption`, `text-overline`, `rounded-rail`, `rounded-panel`.

### Typography
- Families: `--font-sans: "Geist Variable", "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`; `--font-mono: "Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace`; `--font-arabic: "Geist Variable", "Noto Sans Arabic Variable", "Noto Sans Arabic", system-ui, sans-serif` (used as `--font-sans` in RTL). `.font-latin` forces Geist for Latin text inside RTL. Font files were not downloaded.
- Scale (size / line-height / weight / tracking):

| Token | Size | Line | Weight | Tracking |
|---|---|---|---|---|
| display-xl | 72px | 80px | 300 | -3.2px (one of two values) |
| display-lg | 40px | 44px | 300 | -1.6px |
| h1 | 28px | 34px | 400 | -0.9px |
| statement | 22px | 28px | 300 | -0.6px |
| h2 | 18px | 24px | 500 | -0.4px |
| h3 | 15px | 20px | 500 | -0.2px |
| body-md | 14px | 20px | 400 | -0.1px |
| body-sm | 13px | 18px | 400 | 0 |
| caption | 12px | 16px | 400 | 0 |
| overline | 11px | 14px | 500 | +0.6px, uppercase |
| metric-xl | 56px | 60px | 300 | -2.6px |
| metric-lg | 36px | 40px | 300 | -1.4px |
| metric-md | 24px | 28px | 400 | -0.8px |

Some tokens carry two values (e.g. display-lg tracking `-1.6px` and `0px`, h1 `-0.9px` and `0px`); these are most likely the mobile/desktop media-query pairs. Not verified in a media query.

### Radius, spacing, shadow, motion
- Radius: `xs 4px`, `sm 8px`, `md 10px`, `card 12px`, `rail 14px`, `lg 16px`, `panel 20px`, `xl 24px`; avatars `50%`.
- Spacing: `--spacing: .25rem` (4 px base).
- Shadows: `.shadow` = `0 1px 3px 0 #0000001a, 0 1px 2px -1px #0000001a`; drop shadows `0 2px 4px #12121414`, `0 4px 7px #1212140f`, `0 12px 16px #1212141a`, brand `0 4px 6px` at 18% brand.
- Blur: `--blur-md: 12px`.
- Motion: `--ease-out-soft: cubic-bezier(.22,1,.36,1)`; default `.15s cubic-bezier(.4,0,.2,1)`; fade-in .16s; scale-in .18s; slide-in-end .24s; sheet-up .26s; orbit 2.4s linear infinite; shimmer 1.6s linear infinite; `--slide-from: -24px`.
- Layout: rail widths 72 / 232 px (section 2).

### Icons
- Custom `Icon` component (chunk `Icon-*.js`): `<svg viewBox="0 0 256 256" fill="currentColor">`, props `name`, `size` (default 16), `label`, `mirror` (default true). Not a known library (names and 256 viewBox are not confirmed as any published set).
- 151 named icons: dashboard, package, send, tracking, route, alert, steering, truck, building, messages, aiBrain, analytics, file, settings, search, plus, minus, close, check, edit, copy, trash, download, upload, refresh, filter, sliders, sort, expand, link, pause, play, logout, more, moreVertical, drag, pin, pushPin, attach, view, viewOff, keyboard, command, microphone, emoji, image, chevron{Down,Up,Right,Left}, arrow{Right,Left,Up,Down,UpRight}, swap, info, help, checkCircle, errorCircle, warningCircle, critical, badgeCheck, bell, bellOff, clock, delay, timer, calendar, calendarCheck, flag, target, pulse, siren, prohibit, star, dot, warehouse, containerTruck, truckDelivery, deliverySent, packageDelivered, forklift, road, gps, locationUser, locationLine, layers, fuel, gauge, wrench, temperature, snowflake, barcode, qrCode, factory, storefront, users, userCircle, userAdd, userCheck, userGear, userFocus, userLock, handshake, headset, idCard, mail, mailOpen, aiMail, message, chatDots, phone, phoneCall, phone2fa, broadcast, inbox, ai, robot, magic, flash, idea, trendUp, chartLine, chartPie, chartDonut, invoice, fileText, fileUpload, fileNotFound, clipboard, checklist, stamp, signature, certificate, cloudUpload, database, code, plug, shield, shieldWarning, lock, key, password, wifiOff, searchRemove, globe, translate, bank, creditCard, currency.

---

## 5. i18n

- **Languages:** `en` (label English, `dir: ltr`, locale `en-US`) and `ar` (label Arabic, native "العربية", `dir: rtl`, locale `ar-u-nu-latn`, i.e. Arabic with Latin digits). Stored in `localStorage` key `fleetflow.lang`; selectable with `?lang=ar|en` and by the Language button / screen-index radio / account menu buttons.
- **Verified RTL:** `rea/04-arabic-rtl-scenario.json` shows `<html lang="ar" dir="rtl">` for `/?lang=ar` and `/settings/organization?lang=ar`; H1 becomes "صباح الخير، سارة". Screens: `screens/ar-home-rtl.png`, `screens/ar-settings-organization-rtl.png`.
- **RTL mechanics in CSS/DOM:** logical utilities (`ms-3`, `text-start`), `rtl:` variants (`rtl:text-right`, `rtl:data-[state=checked]:…`), `:root[dir=rtl] [lang=en]` font rule, `font-arabic` stack, `mirror` on icons.
- **Strings:** most UI copy is inline bilingual pairs `e("English", "Arabic")` (674 pairs found in the bundle, e.g. `e("Observe","مراقبة فقط")`). Keyed calls also exist (947 found), with prefixes: new, kpi, notifications, billing, team, security, log, organization, toast, search, integrations, ai, page, audit, table. The keyed resource dictionary was not fully extracted (see gaps).
- Libraries: i18next and react-i18next are bundled (`useTranslation` referenced 3 times); `i18n.languages` used.
- Numerals: the `tabular` class (`font-variant-numeric: tabular-nums`) is applied to figures; the `ar` locale uses Latin digits (`ar-u-nu-latn`).

---

## 6. Component inventory

### Radix primitives (identified by bundle strings and data attributes; package names are minified out)
- Dialog / Modal: `Dialog` strings (32 hits), modal chunk `Modal-*.js`, `DismissableLayer`, `FocusScope`, `Portal`, `Presence`.
- Menu / DropdownMenu: `data-radix-menu-content` (`Menu`, 76 hits), `Dropdown` strings.
- Popover and Popper: `data-radix-popper-content-wrapper`, `data-radix-popper-side`, `data-radix-popper-align`.
- Select: `data-radix-select-viewport` (`Select`, 191 hits).
- Tooltip: `Tooltip` strings (24 hits).
- Toast: `data-radix-toast-announce-*`.
- Tabs: `tablist` / `tab` roles in the DOM, `Tabs` strings.
- Switch: `role="switch"` in DOM; CSS `data-[state=checked]`.
- Checkbox: `role="checkbox"`; RadioGroup: `radiogroup` roles and `rtl:data-[state=checked]` CSS.
- RovingFocus and collection: `data-radix-collection-item` (used for radio and toolbar arrow keys).
- Label, Separator (`Label` 176, `Separator` 76 hits), Progress (1 hit), `data-radix-focus-guard`.
- Not found: Slider, Accordion, Avatar, ScrollArea, Collapsible (0 hits).

### Custom components (from Vite chunk names, not from minified symbols)
- Shell and primitives: `PageHeader`, `Card`, `Badge`, `Controls`, `Field`, `Modal`, `Trans`, `Icon`, `DataTable`, `GlobalSearch`, `NotificationsPanel`, `ProfileMenu`, `AssistantPanel`.
- Page components: `OverviewPage`, `DispatchPage`, `TrackingPage`, `ShipmentsPage`, `ShipmentDetailPage`, `RoutePage`, `ExceptionsPage`, `ExceptionDetailPage`, `DriversPage`, `DriverDetailPage`, `VehiclesPage`, `VehicleDetailPage`, `CustomersPage`, `CustomerDetailPage`, `CommunicationPage`, `AgentsPage`, `AgentDetailPage`, `ActivityLogPage`, `AnalyticsPage`, `DocumentsPage`, `NewShipmentPage`, `NewDriverPage`, `NewVehiclePage`, `NewCustomerPage`, `SettingsPage`, `SignInPage`, `VerifyPage`, `ForgotPasswordPage`, `CheckEmailPage`, `ResetPasswordPage`, `AcceptInvitePage`, `NotFoundPage`, `MorePage`, `ScreensPage`, `KitPage`.
- Feature chunks: `charts-*` (charts), `map-*` and `places-wp-*` (Bay Area network map), `cutout-reefer-truck-*` (vehicle image), `bay-area-mono-*`, `shared-*`, `format-*`, `forms-*`, `validation-*`, `state-*`, `hooks-*`, `ops-*`, `organization-*`, `settings-*`, `team-*`.
- No map SDK name (Leaflet, MapLibre, Google Maps SDK) was found as a package string; the map is a custom canvas/SVG component (the sidebar and kit show "Map view … arrow keys" keyboard support).

---

## 7. Gaps

1. **Analysis engines not usable for this target:** `analyze-javascript-application` expects an ASAR or extracted Electron app (not applicable to a web SPA). `doctor` reports unhealthy overall (Hopper, Ghidra, IDA, JADX, Kuna missing; `skill:identity` config drift); these are native-binary engines and were not needed.
2. **`analyze-web-bundle` result is partial:** `completeness.status = "partial"`, 23 scripts parsed, 0 endpoints, 0 route patterns. The router paths were therefore taken from the downloaded bundle's `path:` literals and from the Screen index, not from REA's route inventory.
3. **Interactions not captured:** the captures are deep-linked states (URL query and paths). Clicking tabs, dropdowns, map pins, drag, hover states, and the sidebar expand were not exercised (the scenario engine was used for navigation only, to avoid submitting anything).
4. **Viewports:** desktop 1280×720 only. No tablet or mobile captures (the `/more` page is the only mobile view captured; the kit lists desktop/tablet/mobile variants).
5. **Computed styles not captured:** tokens come from the stylesheet, not from computed styles on each element; media-query variants of some tokens are not resolved.
6. **Fonts:** Geist and Noto Sans Arabic are referenced by name; font files were not downloaded.
7. **Keyed i18n dictionary:** the ~947 keyed `t`-style strings were not dumped; only the bilingual inline pairs and the language config were read.
8. **Screen index count:** the page says 86 screens; 85 linked entries were found.
9. **Auth:** no credentials used; no form submitted; sign-out not clicked; `/login` and friends viewed as static states only.
10. **Data:** sample values are as rendered (seeded demo data); no backend contract (no endpoints observed).
11. **Route discovery coverage:** a route that exists only in the bundle and is not linked from any screen (other than those listed in section 1) would not have been visited.

---

## Files

- `rea/00-doctor.json`: `doctor --format json` (exit 1, unhealthy: native engines missing).
- `rea/01-root-scenario.json`: `/` with screenshot, DOM, accessibility, network and console events.
- `rea/02-routes-scenario.json`: 18 primary routes with per-step screenshot, DOM and accessibility.
- `rea/03-settings-scenario.json`: `/screens`, the 7 settings subsections and `/login`.
- `rea/04-arabic-rtl-scenario.json`: Arabic (RTL) home and settings.
- `rea/05-kit-scenario.json`, `rea/06-kit-sections-scenario.json`: `/kit` and seven `/kit/*` sections.
- `rea/10` to `rea/17-index-batch-0{1..8}.json`: all 85 Screen-index entries.
- `rea/20-analyze-web-bundle.json`: `analyze-web-bundle` over a loopback CDP page (see gap 2).
- `rea/21-capture-web-screenshot.json`: `capture-web-screenshot` over the same CDP page (`/shipments`).
- `screens/*.png`: 97 PNGs (85 index screens, `more`, `screen-index`, 2 Arabic, 8 kit pages).
