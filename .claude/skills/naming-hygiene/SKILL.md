---
name: naming-hygiene
description: Enforce complete identifier naming by banning orphaned or generic-noun Of/For stubs while preserving complete prepositional names like HandlerForRequest.
---

# Naming Hygiene: Orphaned `Of` / `For`

Complete prepositional identifiers (e.g., `HandlerForRequest`, `RetryPolicyForWebhook`, `config_for_tenant`) are **allowed**.
Reject only **orphaned** prepositions or **empty-noun stubs** where the object is missing or collapsed into a placeholder.

## Disallowed Patterns

1. **Trailing orphan (`Of` / `For` at the end of an identifier):**
   - Camel/Pascal: `handlerFor`, `clientOf`, `queryFor`, `ownerOf`, `parentOf`
   - Snake: `handler_for`, `client_of`, `query_for`, `owner_of`
2. **Leading orphan (`of` / `for` at the start without an owning role):**
   - Camel: `forRequest`, `ofUser`, `ofNode`
   - Snake: `for_request`, `of_user`, `of_node`
3. **Generic-head + preposition:**
   - `thingOf`, `itemFor`, `dataOf`, `objFor`, `valOf`, `fooFor`, `barOf`
   - `thing_of`, `item_for`, `data_of`, `obj_for`

## Allowed Patterns

- Complete object-qualified names: `HandlerForRequest`, `RetryPolicyForWebhook`, `config_for_tenant`, `hash_of_payload`
- Language, stdlib, and framework keywords/props: `htmlFor`, `keyof`, `typeof`, `instanceof`, `Array.of`, `Set.of`
- Explicit entries listed in `.naming-allowlist` (one regex or exact identifier per line)

## Rewrite Rules

When you encounter or are about to introduce a disallowed name:

- **Supply the missing noun/role** instead of dropping the preposition into a stub:
  - `handlerFor` → `requestHandler` (or `HandlerForRequest` if the role requires it)
  - `ownerOf` → `ownerId` / `getOwner`
  - `forRequest` → `requestContext` / `buildRequest`
  - `thingOf` / `itemFor` → name the actual domain entity (`orderItem`, `webhookPayload`)
- **Audit half-refactors:** When removing a parameter or type suffix during a rename, verify the remaining identifier does not end in `Of`, `For`, `_of`, or `_for`.

## Verification

Before finalizing a diff, run:

```bash
bash scripts/check-orphan-prepositions.sh
```

Fix any flagged newly added identifiers in place; do not leave compatibility aliases or `TODO` renames.
