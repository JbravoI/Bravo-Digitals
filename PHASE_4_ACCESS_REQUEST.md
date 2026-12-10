# Bravo Digitals — Ewuji John Portal Integration Access Request

Hello,

Please grant write access to the Ewuji John project so the Bravo Digitals *My DevOps Journey* speaker registration can be integrated with the existing Ewuji John Admin Portal.

Project path:

`C:\Users\Ewuji O. John\Documents\PRJ\ewujijohn`

The requested changes are limited to:

1. Add a secure `speaker-submissions` API route for Bravo Digitals.
2. Store speaker applications in the existing Ewuji John MongoDB database.
3. Apply server-side validation, rate limiting, honeypot spam protection, and an origin allow-list for Bravo Digitals.
4. Add a “Podcast speaker submissions” section to the protected Admin Portal.
5. Allow the reviewer to view submissions, add notes, and update the status:
   - New
   - Under review
   - Shortlisted
   - Contacted
   - Confirmed
   - Declined
   - Archived

The public speaker form will collect the applicant’s name, email, role/company, location/time zone, bio, profile URL, proposed title, story summary, relevant links, availability, consent to contact, and media-release consent.

Ewuji O. John will be the reviewer for all speaker applications.

The Bravo Digitals Vercel production URL will be supplied before deployment so it can be added to the API’s CORS allow-list.

Thank you.
