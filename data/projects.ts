import type { Project } from "@/lib/types";

// All organisations and projects below are fictional.
const rows: [
  string, string, string, Project["type"], Project["status"], number, string, string[], string,
][] = [
  ["harbourside-permit-portal", "Online Building Permit Portal", "Harbourside City Council", "government", "open", 420000, "2027-02-26", ["permits", "web portal", "accessibility"], "Replace paper building applications with an online portal where residents can lodge, pay and track permits."],
  ["wattle-shire-road-sensors", "Rural Road Condition Monitoring", "Wattle Plains Shire", "government", "open", 265000, "2027-03-12", ["iot", "roads", "data"], "Trial vehicle-mounted sensors that detect potholes and surface wear across unsealed and sealed roads."],
  ["northern-health-booking", "Community Health Booking System", "Northern Ranges Health Service", "government", "in progress", 780000, "2027-06-30", ["health", "booking", "integration"], "A single booking system for twelve community clinics with SMS reminders and interpreter requests."],
  ["coastal-flood-mapping", "Coastal Flood Risk Mapping", "Department of Coastal Resilience", "government", "awarded", 540000, "2027-01-29", ["gis", "climate", "mapping"], "Update flood and storm surge maps for forty coastal towns and publish them as open spatial data."],
  ["records-digitisation", "Land Records Digitisation", "Office of the Surveyor Registry", "government", "closed", 1150000, "2026-08-14", ["records", "ocr", "archives"], "Scan, index and quality check historical land title volumes so staff can search them electronically."],
  ["transit-realtime-feed", "Real-time Bus Arrival Feed", "Capital Valley Transit Authority", "government", "open", 310000, "2027-02-12", ["transport", "api", "open data"], "Publish live bus locations and arrival predictions for stop displays and third-party journey planners."],
  ["library-catalogue-refresh", "Regional Library Catalogue Refresh", "Inland Libraries Cooperative", "government", "closed", 98000, "2026-05-29", ["libraries", "search", "ux"], "Modernise the shared public catalogue with faster search, holds management and a mobile friendly layout."],
  ["grants-management", "Community Grants Management Platform", "Southern Districts Council", "government", "in progress", 225000, "2027-04-16", ["grants", "workflow", "reporting"], "Manage grant rounds from application to acquittal, with assessor scoring and automated status emails."],
  ["emergency-alerts", "Multi-channel Emergency Alerting", "State Ready Communications Agency", "government", "open", 1900000, "2027-05-07", ["emergency", "messaging", "resilience"], "Deliver location-based warnings by SMS, app notification and radio script from one operator console."],
  ["school-maintenance", "School Maintenance Request System", "Department of Learning Facilities", "government", "awarded", 360000, "2027-03-31", ["facilities", "mobile", "workflow"], "Let school staff report faults from a phone and let contractors update jobs on site."],
  ["ledgerline-invoicing", "Invoicing API Rebuild", "Ledgerline Software", "software", "in progress", 180000, "2027-02-19", ["api", "typescript", "fintech"], "Rebuild a legacy invoicing service as a versioned REST API with idempotent payments and webhooks."],
  ["fernway-mobile-app", "Field Technician Mobile App", "Fernway Utilities Tech", "software", "open", 240000, "2027-03-05", ["mobile", "offline", "react native"], "Offline-first app for technicians to view work orders, capture photos and sync when back in range."],
  ["quillstack-docs-search", "Documentation Search Upgrade", "Quillstack", "software", "awarded", 45000, "2027-01-15", ["search", "docs", "developer tools"], "Add typo tolerance, filtering and usage analytics to a product documentation site."],
  ["brightloom-design-system", "Shared Design System", "Brightloom Digital", "software", "in progress", 130000, "2027-04-30", ["design system", "react", "accessibility"], "Build accessible components and tokens shared across four customer-facing web products."],
  ["tidemark-data-warehouse", "Analytics Warehouse Migration", "Tidemark Analytics", "software", "open", 390000, "2027-04-02", ["data", "cloud", "migration"], "Move reporting from a single on-premises database to a cloud warehouse with tested data pipelines."],
  ["orchard-sso", "Single Sign-on Rollout", "Orchard Cloud Labs", "software", "closed", 72000, "2026-09-25", ["security", "sso", "identity"], "Introduce single sign-on and role-based access across internal tools, with an audit log."],
  ["paperbark-booking", "Venue Booking SaaS MVP", "Paperbark Studios", "software", "open", 150000, "2027-02-05", ["saas", "payments", "mvp"], "First release of a booking product for community venues, covering calendars, deposits and receipts."],
  ["cobalt-ci-pipeline", "Build and Release Pipeline Overhaul", "Cobalt Kite Systems", "software", "awarded", 88000, "2027-01-22", ["devops", "ci/cd", "testing"], "Cut build times and add preview environments, automated tests and one-click rollback."],
  ["marlin-chat-support", "Customer Support Assistant", "Marlin & Finch", "software", "in progress", 210000, "2027-05-21", ["ai", "support", "chat"], "A support assistant that drafts answers from help articles and hands complex cases to staff."],
  ["sunpeak-inventory", "Warehouse Inventory Tracker", "Sunpeak Logistics Software", "software", "closed", 165000, "2026-10-30", ["inventory", "barcode", "web app"], "Barcode-driven stock tracking with low stock alerts and a daily reconciliation report."],
];

export const projects: Project[] = rows.map(
  ([id, title, organization, type, status, budget, deadline, tags, description]) => ({
    id, title, organization, type, status, budget, deadline, tags, description,
  }),
);
