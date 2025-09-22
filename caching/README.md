
# caching

Caching services, configuration, and quick start instructions.

Purpose
- Hold cache service compose files and notes (Redis, etc.) used by demos and local testing.

Contents
- `redis-docker-compose.yml` — example Redis service for local testing.

Quick use
```bash
docker compose -f caching/redis-docker-compose.yml up -d
```

Notes
- For production, secure Redis with ACLs, bind addresses, persistence settings, and network rules.

