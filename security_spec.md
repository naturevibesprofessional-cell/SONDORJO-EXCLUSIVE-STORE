# Security Specification — SONDORJO EXCLUSIVE STORE

## Data Invariants
1. **Strict PII Isolation**: Customer profile documents (`/users/{userId}/private/profile`) contain email, phone, and shipping address. Only the owning verified user (`request.auth.uid == userId`) can read or modify them.
2. **Bag & Wishlist Ownership**: `/users/{userId}/cart/{itemId}` and `/users/{userId}/wishlist/{productId}` are strictly scoped to their owning user (`userId == request.auth.uid`). No cross-user reads or writes.
3. **Order Integrity & Terminal Locking**: Orders (`/users/{userId}/orders/{orderId}`) must always start in status `'Confirmed'`. Once an order reaches `'Cancelled'` or `'Delivered'`, no further mutations are allowed. Order totals, shipping info, and `createdAt` are immutable after creation; the customer may only transition status from `'Confirmed'` to `'Cancelled'`.
4. **Order Item Relational Gate**: Every `/users/{userId}/orders/{orderId}/items/{itemId}` document requires its parent order document to exist (or be created in the same batch via `existsAfter`) and belong to `request.auth.uid`.
5. **Public Reviews Without PII**: `/reviews/{reviewId}` exposes only `authorName`, `rating` (1–5), `title`, `comment`, `verifiedShade`, and server timestamps. It never stores email, phone, or address. Only verified authenticated authors may create reviews under their own `authorId`, and only the author may edit or delete their review.
6. **Server-Enforced Timestamps & Strict Keys**: Every write validates `request.time` for `createdAt`/`updatedAt`, strict `hasAll` + `hasOnly` keys on create, `affectedKeys().hasOnly(...)` on update, and `isValidId()` regex validation on single-document path IDs.

## Dirty Dozen Adversarial Payloads
1. **Cross-User Profile Read**: User B calls `get /users/userA/private/profile` -> `PERMISSION_DENIED`.
2. **Shadow Privilege Field on Profile**: User A creates profile with extra field `isAdmin: true` -> `PERMISSION_DENIED` (`hasOnly` rejection).
3. **Unverified Email Write**: User A with `email_verified: false` writes cart item -> `PERMISSION_DENIED`.
4. **Forged Order Owner**: User A creates order under `/users/userA/orders/ord1` with `userId: "userB"` -> `PERMISSION_DENIED`.
5. **Order Status Shortcut**: User A creates order with `status: "Delivered"` -> `PERMISSION_DENIED`.
6. **Order Total Tampering**: User A updates existing order `totalAmount: 1` -> `PERMISSION_DENIED` (only `['status', 'updatedAt']` allowed).
7. **Terminal State Reopen**: User A updates `'Cancelled'` order back to `'Confirmed'` -> `PERMISSION_DENIED`.
8. **Negative Quantity Cart Injection**: User A creates cart item with `quantity: -5` -> `PERMISSION_DENIED`.
9. **ID Poisoning Attack**: User A creates wishlist item with 500-char ID or invalid characters `bad/id$` -> `PERMISSION_DENIED`.
10. **Forged Review Author**: User A creates review with `authorId: "otherUser"` -> `PERMISSION_DENIED`.
11. **Out-of-Range Rating**: User A creates review with `rating: 99` -> `PERMISSION_DENIED`.
12. **Client Timestamp Spoofing**: User A creates review with backdated `createdAt: 2020-01-01T00:00:00Z` -> `PERMISSION_DENIED`.
