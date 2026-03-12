# Implementation Plan: Navigazione oggetti per tipo

**Branch**: `500-object-type-navigation` | **Date**: 2026-03-10 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/500-object-type-navigation/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Feature per la navigazione degli oggetti Enterprise Architecture raggruppati per tipo (Application, Technology, Actor). Include la creazione automatica dei tipi e relazioni default all'avvio e il ritorno alla vista precedente dopo la creazione di un oggetto.

## Technical Context

**Language/Version**: Java 17 (Spring Boot 3.x), TypeScript 5.x (Angular 17)  
**Primary Dependencies**: Spring Boot Starter Web, Spring Data JPA, Hibernate, SQLite, Angular 17, RxJS  
**Storage**: SQLite (già in uso)  
**Testing**: JUnit (backend), Jasmine/Karma (frontend)  
**Target Platform**: Web browser, Linux server (Docker)  
**Project Type**: Web application (backend API + frontend SPA)  
**Performance Goals**: Navigazione < 2s, operazioni CRUD immediate  
**Constraints**: Supporto browser moderni, responsive design  
**Scale/Scope**: Utenti interni Enterprise Architecture team (< 100 utenti)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Notes |
|------|--------|-------|
| TDD obbligatorio | PASS | Test unitari e integrazione richiesti |
| Coverage minimo 80% | PASS | Richiesto per nuove funzionalità |
| Code review obbligatorio | PASS | Già richiesto dalla costituzione |
| Qualità codice (SOLID) | PASS | Principi già applicati nel progetto |
| Performance (< 2s ricerche) | PASS | Obiettivo allineato |
| Responsive design | PASS | Già richiesto |

**Post-Design Review**: Nessuna violazione. La struttura usa le tecnologie esistenti senza introdurre nuove dipendenze.

## Project Structure

### Documentation (this feature)

```text
specs/500-object-type-navigation/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
# Web application (frontend + backend)
backend/
├── ea-metamodel/           # Servizio gestione metamodelo
│   └── src/main/java/
│       └── ea-metamodel/
│           ├── model/          # Entity JPA
│           ├── repository/     # Spring Data repositories
│           ├── service/        # Business logic
│           └── controller/    # REST API
└── ea-model/                # Servizio gestione oggetti (esistente)
    └── ...

frontend/
├── src/
│   ├── app/
│   │   ├── model/           # Componenti navigazione
│   │   ├── services/        # Servizi API
│   │   └── pages/           # Pagine
│   └── styles.css
└── ...
```

**Structure Decision**: Web application con due microservizi Spring Boot (ea-metamodel per tipi, ea-model per istanze) e frontend Angular 17. Struttura già esistente nel progetto.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
