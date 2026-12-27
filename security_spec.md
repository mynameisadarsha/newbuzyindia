# BuzyIndia Newsroom Security Specification

## 1. Data Invariants
1. **Default Deny**: All Firestore paths are closed by default (`allow read, write: if false;`).
2. **Editorial Write Control**: Only verified admins (`request.auth.token.email_verified == true` and matching bootstrapped admin email or `/admins/{uid}`) may create, edit, publish, unpublish, or delete documents in `/articles/{articleId}` and `/meta/{docId}`.
3. **Public Read Scope**: Anonymous and authenticated visitors may only read or list `/articles/{articleId}` documents where `status == 'published'`. Drafts are strictly restricted to admins.
4. **Immutable Ownership & Timestamps**: `authorId` and `createdAt` cannot be altered after creation. All `createdAt` and `updatedAt` fields must equal server `request.time`.
5. **Comment Relational Integrity**: Reader comments under `/articles/{articleId}/comments/{commentId}` require a verified authenticated account, must bind `articleId` to the path wildcard and `authorId` to `request.auth.uid`, and can only be created on existing published parent articles.
6. **Bookmark Privacy**: `/users/{userId}/bookmarks/{articleId}` is strictly isolated to `request.auth.uid == userId`.
7. **PII Isolation**: `/newsletter_subscribers/{subscriberId}` stores email addresses and permits public `create` (strict schema, no extra fields) while strictly restricting `get`, `list`, and `delete` to verified admins. No public or non-admin user can enumerate emails.
8. **Zero Shadow Fields / Path Hardening**: Every single-document operation enforces `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars). Every `create` enforces `hasAll` and `hasOnly`; every `update` uses `affectedKeys().hasOnly(...)` wrapped by `isValid[Entity](incoming())`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unverified Admin Spoof**: Sign in with email `mynameisadarsha@gmail.com` and `email_verified: false` -> create `/articles/spoof-1`.
2. **Draft Enumeration by Public**: Unauthenticated `list` on `/articles` without `where('status', '==', 'published')`.
3. **Shadow Field Injection on Article**: Admin creates `/articles/test-1` with extra ghost field `isVerified: true`.
4. **Author ID Spoofing on Article**: Admin creates `/articles/test-2` with `authorId: "someone-else"`.
5. **Forged Client Timestamp on Article**: Admin creates `/articles/test-3` with `createdAt: "2020-01-01T00:00:00Z"`.
6. **Invalid Category Injection**: Admin creates `/articles/test-4` with `category: "gossip"`.
7. **Oversized Headline / Value Poisoning**: Admin updates `/articles/valid-1` with `title` length > 160 chars.
8. **Comment on Draft Article**: Verified reader posts to `/articles/draft-1/comments/c1`.
9. **Cross-User Comment Delete**: Verified reader `userB` attempts to delete comment owned by `userA`.
10. **Cross-User Bookmark Read**: Signed-in `userB` attempts `get` on `/users/userA/bookmarks/art-1`.
11. **PII Scraping on Newsletter**: Non-admin signed-in user attempts `list` on `/newsletter_subscribers`.
12. **Poisoned Doc ID / Invalid Email**: Anonymous user attempts `create` on `/newsletter_subscribers/bad$id` or with `email: "not-an-email"`.
