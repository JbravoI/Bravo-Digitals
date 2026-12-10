# Bravo Digitals — Implementation Plan

## Phase 1: Discovery and content inventory

1. Review the supplied Next.js training template and retain the reusable layout, responsive behavior, navigation patterns, and asset structure that suit Bravo Digitals.
2. Audit the Month 1 curriculum at `ewujijohn.com/training/month-1` and build a video inventory: lesson title, learning objective, approved video URL, thumbnail, duration, and publishing status.
3. Confirm the product details needed to publish: free-access journeys, consultation request process, podcast cadence, and brand assets. All Bravo Digitals offerings are free; no pricing or payment flow is required.
4. Review the existing Ewuji John speaker-registration and admin workflows to match the fields, validation, consent language, submission handling, and moderator experience.

## Phase 2: Foundation and design system

1. Copy the selected Template project files into this Bravo Digitals workspace (excluding its Git metadata, secrets, and unrelated sample content).
2. Rename project metadata and replace sample imagery, copy, and navigation with the Bravo Digitals identity.
3. Establish the visual system: accessible color palette, typography, spacing, buttons, cards, and mobile/desktop breakpoints.
4. Define the information architecture: Home, Training, Podcast, Consultation, Resources, and Speak on *My DevOps Journey*.

## Phase 3: Public site and products

1. Build a focused homepage that introduces Bravo Digitals and routes visitors to its three core offers:
   - **DevOps Training** — curriculum, outcomes, lesson video library, and enrolment call to action.
   - **DevOps Podcast** — *My DevOps Journey*, episode discovery, listening links, and speaker call to action.
   - **DevOps Consultation** — display as a visibly disabled “Coming soon” offer for now; do not provide an enquiry or booking action.
2. Create the Training page and video library from the approved Month 1 inventory. Embed or link only videos for topics taught in the referenced programme, with searchable/filterable lesson cards where helpful.
3. Create dedicated access paths for Training and Podcast. Keep Consultation visually greyed out and inaccessible until its workflow is approved.
4. Add basic search metadata, social sharing metadata, accessible navigation, error states, and responsive layouts.

## Phase 4: Speaker call and registration

1. Publish a call-for-speakers page for *My DevOps Journey*, explaining the audience, suggested talk themes, format, selection process, and expectations.
2. Build the speaker registration form following the established Ewuji John pattern. It should collect name, email, role/company, location/time zone, bio, profile links, proposed topic/title, talk summary, experience/links, availability, consent, and a required media-release acknowledgement.
3. Add client-side and server-side validation, spam protection, clear success/error feedback, and privacy/consent retention requirements.
4. Add a dedicated, rate-limited Ewuji John speaker-submissions API route that validates submissions, applies the existing honeypot pattern, and stores them in the existing Ewuji John MongoDB database. Allow only the Bravo Digitals Vercel production and preview origins through CORS.
5. Add a “Podcast speaker submissions” section to the protected Ewuji John Admin Portal so submissions are managed alongside existing registrations rather than in a disconnected workflow.
6. Provide an admin-facing state model: new, under review, shortlisted, contacted, confirmed, declined, and archived; include timestamps and reviewer notes. Ewuji O. John is the designated reviewer.

## Phase 5: Quality assurance and launch

1. Test all responsive page layouts, navigation, forms, validation, video embeds, and product calls to action.
2. Confirm speaker applications are visible in the Ewuji John Admin Portal and that status changes are reflected correctly.
3. Perform accessibility checks (keyboard flow, labels, contrast, focus states) and performance checks (optimized media and stable layouts).
4. Configure the Bravo Digitals repository and environment variables for Vercel, including production and preview deployment settings.
5. Populate final production links, review copy and legal/privacy text, then deploy through Vercel and verify the live site and its custom domain (if applicable).

## Decisions required before production launch

- The consultation-request journey, when the currently disabled Consultation offer is ready to launch.
- The final Bravo Digitals deployment URLs to allow in the Ewuji John speaker-submissions API CORS configuration.
- The Module 5 and Module 6 training video URLs when they are ready to publish. YouTube thumbnails will be used for all training videos.
- Vercel project ownership, repository connection, required environment variables, and the production domain/DNS access (if a custom domain will be used).
