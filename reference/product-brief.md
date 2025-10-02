# Eivan Properties — Mobile App (Expo + React Native + TypeScript)

## Goal

Deliver a cross-platform mobile app (iOS/Android) for Eivan Properties targeting Dubai real estate buyers/renters. Modern UX with core flows (browse → search → filter → details → contact → save), featuring Eivan branding (black/gold, Playfair Display headings, Cormorant body).

## Primary personas

- Buyer/Renter browsing listings
- Agent responding to inquiries (future)

## Platforms

- iOS 15+ (iPhone), Android 8+ (phones)

## Non-goals (MVP)

- Payments, 3D tours, deep CRM integrations.

## Constraints

- Frontend only for now (mock API until backend arrives).
- Performance: smooth lists; cached images.

## Acceptance criteria (MVP)

- Browse feed with infinite scroll and pull-to-refresh.
- Search entry + Filters: location, price range, beds, baths, property type, furnished, sort.
- Listing details: gallery, key facts, amenities, map preview, agent card, CTA (contact).
- Map layer reachable from the feed/search.
- Alerts from current filter set (local).
- Saved/favorites (local).
- Messages stub (send intent only).
- Branding: black/gold theme, fonts loaded, accessible icons/text.
- Security: tokens (when added) in SecureStore; HTTPS-only.

## Milestones

- 1: Foundation + Default Screen (Search) + Brand polish
- 2: Search & Filters (UI + mock)
- 3: Details screen
- 4: Saved & Messages stubs
- 5: Profile/Settings (units, language stub)
- 6: Map view
- 7: Replace mocks with backend

## References

- Design system: /reference/branding.md
- Best practices: /reference/best-practices.md
- Visual references: /reference/branding/screens
