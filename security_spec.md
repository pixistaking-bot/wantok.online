# Wantok Security Specification & Test Payloads

## 1. Data Invariants
- Users can only edit their own user profile (`request.auth.uid == userId`).
- Posts must have a valid `authorId` that matches the authenticated user (`request.auth.uid == incoming().authorId`).
- Only post authors can update or delete their posts, except for reactions or comment counters modified via allowed action keys.
- Comments must have an `authorId` matching the authenticated user.
- Stories can only be created and deleted by the story author.
- Marketplace items can only be created and modified by the seller (`request.auth.uid == incoming().sellerId`).
- Groups can only be edited by the group owner.

## 2. The Dirty Dozen Payloads (Should return PERMISSION_DENIED)
1. Unauthenticated write to `/users/{userId}`.
2. Authenticated user A attempting to write profile of user B (`request.auth.uid != userId`).
3. User setting `authorId` of post to another user's UID (Identity Spoofing).
4. Unauthenticated read/write to private group subcollections.
5. Injected giant string (>128 chars) as doc ID to trigger Denial of Wallet.
6. Updating a post with unallowed shadow fields (Shadow Update).
7. Attempting to delete someone else's marketplace listing.
8. Comment created with mismatched `authorId` or missing `postId`.
9. Modifying immutable `createdAt` timestamp on existing post.
10. Anonymous user attempting to create marketplace listing without verification.
11. Blanket write to catch-all match pattern `/{document=**}`.
12. Attempting to modify group owner ID to steal group ownership.
