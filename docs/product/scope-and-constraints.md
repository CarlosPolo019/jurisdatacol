# Product Scope and Constraints

## Goal
Validate market and UX for JurisData Colombia as a legal meta-search frontend.

## In Scope
- Controlled query input
- Court selection (`todas` or one court)
- URL generation per official source
- Opening official pages in new tabs

## Out of Scope (MVP)
- Backend or databases
- User accounts or subscriptions
- Scraping or indexing
- Reading remote response content

## Security/Compliance Rules
- Do not call external APIs from frontend code.
- Do not embed official sites in iframes.
- Use `noopener,noreferrer` on new tabs.
