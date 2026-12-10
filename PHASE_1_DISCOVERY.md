# Phase 1 Discovery — Bravo Digitals

Completed on 10 December 2026.

## Month 1 curriculum source

Source reviewed: [Ewuji John — Month 1: Azure Fundamentals & Governance](https://www.ewujijohn.com/training/month-1).

The stated outcome is to build a governed Azure foundation: understand how Azure environments are organised, secured, monitored, and managed before moving into application platforms.

### Published topics and approved video inventory

| Module | Topic | Practical emphasis | Existing video(s) to publish on Bravo Digitals | Status |
| --- | --- | --- | --- | --- |
| 1 | Azure subscriptions, resources, and resource groups | Create a resource group, deploy two resources, then choose the appropriate access/policy scope. | [Azure Regions and Global Infrastructure](https://youtu.be/x93O4hUzsO8?si=WQ9jlzujOqBNGOkS); [Understanding Cloud Costs](https://youtu.be/dalPCDhDTKs?si=eD_ZQUtaoHamyZqw); [Month 1 Class Recording](https://youtu.be/FlgFC7VfzOE) | Complete |
| 2 | Management groups, tags, and consistent resource organisation | Sketch a management-group hierarchy; apply environment, owner, and cost-centre tags. | [Azure Management Groups, Subscriptions, Resource Groups, and Resources](https://youtu.be/zfh0yIuWHew?si=M82G_SHDwrALPygA); [Month 1 Class Recording](https://youtu.be/FlgFC7VfzOE) | Complete |
| 3 | Role-based access control (RBAC) and least-privilege access | Assign Reader and Contributor access at appropriate resource-group scopes. | [Month 1 Class Recording: RBAC & Azure Policy](https://youtu.be/emdAtws5Ddk) | Complete |
| 4 | Azure Policy basics and governance guardrails | Audit missing tags, inspect compliance, and design a development initiative. | [Month 1 Class Recording: RBAC & Azure Policy](https://youtu.be/emdAtws5Ddk) | Complete |
| 5 | Platform capacity, performance, availability, and cost monitoring | Create a metric alert; review Cost Management and identify a cost-control action. | No published video linked from the source page. | Video pending |
| 6 | Hybrid connectivity with Azure Arc, ExpressRoute, and VPN Gateway | Select the appropriate service for three hybrid scenarios and explain the trade-offs. | No published video linked from the source page. | Video pending |

The Bravo Digitals training library will publish only the linked videos above and use YouTube-provided thumbnails. Modules 5 and 6 should appear as “Coming soon” until their video URLs are supplied.

## Existing Ewuji John form pattern

The live Month 1 registration form uses:

- Name
- Email
- Month (pre-filled)
- One or more selected modules
- “What do you expect from this training?” free-text response
- A consent checkbox
- A single “Register interest” action

The speaker call should preserve this clear, focused pattern while adding speaker-specific questions in Phase 4.

## Template inventory and reuse recommendation

The supplied template is a Next.js 14 + TypeScript + Tailwind education site. It has reusable:

- Responsive header, mobile navigation, footer, dark-mode support, scroll-to-top control, and basic loading states.
- Homepage sections for hero, course cards, mentor cards, testimonials, partner/logo strip, and newsletter call to action.
- Existing authentication page scaffolding and shared breadcrumb/hero components.
- A maintainable asset directory under `public/images`.

The template’s sample courses, prices, testimonials, brands, imagery, and navigation labels are placeholder content and will be replaced. Pricing UI will be removed because all Bravo Digitals products are free.

## Ewuji John Admin Portal integration

The supplied Ewuji John project confirms that the admin portal is at [ewujijohn.com/admin/login](https://www.ewujijohn.com/admin/login) and is a protected Next.js dashboard.

- It uses MongoDB database `ewujijohn`; existing training records are stored in the `moduleRegistrations` collection.
- The dashboard currently displays module registrations, training registrations, and contact messages. It supports filtering, CSV report delivery, broadcasts, registration controls, and participant deletion.
- Public registrations are accepted through same-origin API routes and validated with Zod, rate limited, protected by a hidden honeypot field, and persisted with a `status: "new"` value.
- The Bravo Digitals speaker form cannot directly post to the existing public route because it is tied to Ewuji John Month 1/2 modules and is same-origin. Phase 4 will add a dedicated speaker-submissions API route to the Ewuji John project, validate and store speaker submissions in a new MongoDB collection, and expose them in a “Podcast speaker submissions” admin section.
- Bravo Digitals will submit to that new endpoint from its Vercel deployment. The endpoint must explicitly allow the Bravo Digitals production/preview origin(s) through CORS, while retaining rate limiting, server-side validation, and honeypot protection.

## Required decisions before implementation

1. DevOps Consultation is intentionally unavailable for the first release: display it greyed out as “Coming soon” with no enquiry or booking flow. Confirm its request journey only when the offer is ready to launch.
2. Provide the Bravo Digitals logo/brand assets, or approve a text-first identity for the first build.
3. Confirm the Vercel owner/team and whether a custom domain will be configured.

