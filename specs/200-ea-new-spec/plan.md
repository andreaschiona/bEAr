# Implementation Plan: EA Metamodel Manager

**Branch**: `200-ea-new-spec` | **Date**: 2025-03-09 | **Spec**: `specs/200-ea-new-spec/spec.md`
**Input**: Feature specification from `/specs/200-ea-new-spec/spec.md`

## Summary

Web application per la gestione del metamodelo Enterprise Architecture con tre profili utente: Admin (gestione metamodello), Writer (CRUD oggetti e relazioni), Viewer (sola lettura). Architettura a microservizi containerizzati con Spring Boot backend e Angular frontend su SQLite.

## Technical Context

**Language/Version**: Java 17+ (Spring Boot 3.x), TypeScript 5.x (Angular 17+)  
**Primary Dependencies**: Spring Boot 3.2+, Angular 17+, Hibernate, SQLite JDBC  
**Storage**: SQLite 3.x in container Docker dedicato  
**Testing**: JUnit 5, Mockito, Jasmine/Karma  
**Target Platform**: Linux server (Docker)  
**Project Type**: Web application (microservices)  
**Performance Goals**: <3s caricamento pagine, <2s operazioni CRUD  
**Constraints**: Supporto fino a 1000 oggetti senza degrado  
**Scale/Scope**: Team EA (10-50 utenti), 3 microservizi

## Constitution Check

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Code Quality | ✅ Pass | SOLID, clean code |
| II. Testing Standards | ✅ Pass | TDD con JUnit, unit test >80% coverage |
| III. UX Consistency | ✅ Pass | Design system Angular condiviso |
| IV. Performance | ✅ Pass | Target <3s pagine, <1000 oggetti |
| V. Security | ✅ Pass | RBAC, input validation |
| VI. Modularity | ✅ Pass | Microservices architecture |

## Project Structure

### Documentation (this feature)

```text
specs/200-ea-new-spec/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```text
docker/
├── docker-compose.yml
└── Dockerfile.*
    (Dockerfile.backend, Dockerfile.frontend)

backend/
├── src/main/java/
│   ├── ea-metamodel/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── dto/
│   │   └── config/
│   └── ea-model/
│       ├── controller/
│       ├── service/
│       ├── repository/
│       ├── model/
│       └── dto/
├── src/test/java/
└── pom.xml

frontend/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   ├── model/
│   │   ├── shared/
│   │   └── core/
│   ├── assets/
│   └── environments/
├── angular.json
├── package.json
└── Dockerfile

scripts/
└── init-db.sql
```

**Structure Decision**: Architettura a 2 microservizi (ea-metamodel + ea-model) più frontend Angular, tutti containerizzati con docker-compose.

## Microservices Design

### ea-metamodel-service (Port 8081)
Gestisce la definizione del metamodelo:
- Tipi di Oggetti (CRUD)
- Tipi di Relazioni (CRUD)
- Tipi di Attributi (CRUD)
- Validazione regole di business

### ea-model-service (Port 8082)
Gestisce le istanze del modello:
- Istanze di Oggetti (CRUD)
- Istanze di Relazioni (CRUD)
- Query e navigazione

### ea-frontend (Port 80/443)
Angular SPA con routing:
- /admin/* - Interfaccia amministrazione
- /model/* - Navigazione modello
- Autenticazione e autorizzazione

## API Contracts

### ea-metamodel-service
```
POST   /api/object-types
GET    /api/object-types
GET    /api/object-types/{id}
PUT    /api/object-types/{id}
DELETE /api/object-types/{id}

POST   /api/relation-types
GET    /api/relation-types
GET    /api/relation-types/{id}
PUT    /api/relation-types/{id}
DELETE /api/relation-types/{id}

POST   /api/attribute-types
GET    /api/attribute-types
GET    /api/attribute-types/{id}
PUT    /api/attribute-types/{id}
DELETE /api/attribute-types/{id}
```

### ea-model-service
```
POST   /api/objects
GET    /api/objects
GET    /api/objects/{id}
PUT    /api/objects/{id}
DELETE /api/objects/{id}

POST   /api/relations
GET    /api/relations
GET    /api/relations/{id}
PUT    /api/relations/{id}
DELETE /api/relations/{id}

GET    /api/objects/{id}/relations
```

## Data Model

### SQLite Schema

```sql
-- Metamodel tables
CREATE TABLE object_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE relation_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    source_object_type_id INTEGER REFERENCES object_types(id),
    target_object_type_id INTEGER REFERENCES object_types(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE attribute_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL, -- boolean, text, date, enumerated, integer, decimal
    domain TEXT, -- comma-separated values for enumerated
    object_type_id INTEGER REFERENCES object_types(id),
    relation_type_id INTEGER REFERENCES relation_types(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Model tables
CREATE TABLE objects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    object_type_id INTEGER REFERENCES object_types(id),
    name TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE object_attribute_values (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    object_id INTEGER REFERENCES objects(id) ON DELETE CASCADE,
    attribute_type_id INTEGER REFERENCES attribute_types(id),
    value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE relations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    relation_type_id INTEGER REFERENCES relation_types(id),
    source_object_id INTEGER REFERENCES objects(id),
    target_object_id INTEGER REFERENCES objects(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Users table (simple RBAC)
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL -- admin, writer, viewer
);
```

## Docker Compose

```yaml
version: '3.8'

services:
  db:
    image: sqlite:latest
    volumes:
      - ./data:/data
    command: ["tail -f /dev/null"]

  ea-metamodel:
    build: ./backend
    ports:
      - "8081:8081"
    depends_on:
      - db
    environment:
      - SPRING_DATASOURCE_URL=jdbc:sqlite:/data/ea.db

  ea-model:
    build: ./backend
    ports:
      - "8082:8082"
    depends_on:
      - db
    environment:
      - SPRING_DATASOURCE_URL=jdbc:sqlite:/data/ea.db

  ea-frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - ea-metamodel
      - ea-model
```

## Complexity Tracking

Nessuna violazione della costituzione. Architettura semplice e modulare conforme ai principi definiti.

## Next Steps

1. Phase 0: Research - Analisi tecnologica Spring Boot 3.x + Angular 17
2. Phase 1: Data Model - Definizione dettagliata entità e relazioni
3. Phase 2: Tasks - Scomposizione in task implementabili
