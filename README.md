# bEAr
A Enterprise Architecture tool deployed by Spec Driven paradigm

## Features

- **Navigazione per tipo**: Gli oggetti sono organizzati per tipo (Application, Technology, Actor)
- **Relazioni predefinite**: IT Manager di un'applicazione (Application → Actor), Applicazione usa Tecnologia (Application → Technology)
- **Gestione metamodelo**: Tipi di oggetti, tipi di relazioni, tipi di attributi

## Tech Stack

- Backend: Java 17 (Spring Boot 3.x)
- Frontend: Angular 17
- Database: SQLite

## Quick Start

```bash
# Docker
cd docker
docker-compose up -d

# Local (requires Java 17, Node.js 18+)
cd backend/ea-metamodel && mvn spring-boot:run
cd backend/ea-model && mvn spring-boot:run
cd frontend && npm start
```

## Utenti

- Accesso tramite Spring Security (default: user / password generata nei log)
