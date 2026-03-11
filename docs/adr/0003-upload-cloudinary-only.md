# ADR 0003: Media Upload Selection - Cloudinary Only

- Date: 2026-03-10
- Status: Accepted
- Decision gate: Upload/media

## Context
The scaffold requires a single media path: UploadThing only, Cloudinary only, or UploadThing + Cloudinary.

## Decision
Use **Cloudinary only**.

## Consequences
- Add and configure only Cloudinary integration (`next-cloudinary`).
- Exclude UploadThing dependencies and setup.
