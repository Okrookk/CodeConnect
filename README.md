# match-me

A full-stack recommendation & teammate-finder app that connects people by **interests**, **what you’re looking for** (e.g., **hackathons**, **study buddy**, **pair programming**, **code reviews**, **project building**), **location**, **tech stack**, **primary programming language**, and **experience level**. Use it to find collaborators nearby or anywhere.


## Features

- 🔐 Email + password auth (**JWT**)
- 🧭 Proximity filtering with adjustable search radius (**PostGIS**)
- 🎯 Matching signals:
  - **Interests** (Web Dev, UI/UX, Game Dev, etc.)
  - **Looking for** categories (hackathons, study buddy, pair programming, etc.)
  - **Location**
  - **Tech stack** (Python, Go, JavaScript, etc.)
  - **Primary** programming language
- 💬 **Real-time** chat with online/typing indicators
- 📝 Profile & bio editing, profile picture upload
- 🐳 Fully **Dockerized** local environment

## Tech Stack

- **Frontend:** React + TypeScript, styled-components
- **Backend:** Go
- **Database:** PostgreSQL
- **Realtime:** WebSockets
- **Infra/Dev:** Docker & Docker Compose

---

## Quick Start (Docker)

We use Docker to compile and run the app locally.

1. **Build the project** (from repo root 'match-me'):

   ```bash
   docker compose build
   ```

2. **Start the app** — web UI on **http://localhost:3000**.

	The -d flag runs it in the background (daemon mode, so you can interact with it from the command line):
   ```bash
   docker compose up -d
   ```
3. **While the app is running**:

   a. Generate 100 fake users (can be run multiple times)

   ```bash
   docker exec -it match-me-backend-1 seed_users
   ```

   To log in with one of the created user names, use the following:

   - email: e.g., `user001@fake.email`
   - password: e.g., `Password001!`

   b. Reset the database (erase everything)

   ```bash
   docker exec -it match-me-backend-1 reset_db
   ```

4. Shut down
	```bash
	docker compose down
	```

	PS. If you want to manually delete the whole postgres database
	(e.g., because you don't trust the delete script aka hard reset), use the
	following command.

	```bash
	docker volume rm match-me_postgres_data
	```
