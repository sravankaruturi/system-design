
# databases

Database docker-compose snippets and example setup scripts.

Purpose
- Store database-related Docker Compose files, initialization scripts, and notes about run-time configuration.

Contents (typical)
- `pg-docker-compose.yml` — Postgres service.
- `mongo-docker-compose.yml` — MongoDB service.

Quick use
1. Start Postgres:
	```bash
	docker compose -f databases/pg-docker-compose.yml up -d
	```
2. Start MongoDB:
	```bash
	docker compose -f databases/mongo-docker-compose.yml up -d
	```

Notes
- Compose files are minimal examples. Add proper volumes, backups and credentials management for production.

