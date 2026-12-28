# Authorization

The API uses **JWT Bearer tokens** (`components.securitySchemes.BearerAuth`:
type `http`, scheme `bearer`).

Every request must carry the header:

```
Authorization: Bearer <your_token>
```

Without a valid token the API returns `401 Unauthorized`.
Tokens expire after 24 hours.

## Example
```bash
curl http://localhost:3000/v1/projects -H "Authorization: Bearer <token>"
```