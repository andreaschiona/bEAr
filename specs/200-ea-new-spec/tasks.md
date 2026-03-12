# Tasks: EA Metamodel Manager

**Input**: Design documents from `/specs/200-ea-new-spec/`
**Prerequisites**: plan.md, spec.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure per docker-compose.yml
- [x] T002 Initialize Spring Boot projects (ea-metamodel-service, ea-model-service)
- [x] T003 Initialize Angular frontend project (ea-frontend)
- [x] T004 [P] Configure Dockerfiles per microservizio
- [x] T005 [P] Configure docker-compose.yml con tutti i servizi
- [ ] T006 Configure SQLite database con schema iniziale

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 Setup database schema migrations (Liquibase/Flyway)
- [x] T010 Create base entities: User, ObjectType, RelationType, AttributeType
- [ ] T008 [P] Implement authentication/authorization base (SecurityConfig, JWT)
- [ ] T009 [P] Setup API routing e middleware struttura
- [ ] T011 Configure error handling e logging infrastructure
- [ ] T012 Setup environment configuration management (application.yml)
- [ ] T013 [P] Implement CORS e comunicazione inter-services
- [ ] T014 Create shared DTOs e response patterns

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Gestione Metamodello Admin (Priority: P1) 🎯 MVP

**Goal**: L'amministratore può creare, modificare ed eliminare Tipi di Oggetti, Relazioni e Attributi

**Independent Test**: Admin accede a /admin, crea tipo oggetto "Applicazione" con attributi custom, verifica persistenza

### Tests for User Story 1

- [ ] T015 [P] [US1] Unit test per ObjectTypeService
- [ ] T016 [P] [US1] Unit test per RelationTypeService
- [ ] T017 [P] [US1] Unit test per AttributeTypeService
- [ ] T018 [US1] Integration test API /api/object-types

### Implementation for User Story 1

- [x] T019 [P] [US1] Create ObjectType entity in backend/ea-metamodel/src/main/java/ea-metamodel/model/ObjectType.java
- [x] T020 [P] [US1] Create RelationType entity in backend/ea-metamodel/src/main/java/ea-metamodel/model/RelationType.java
- [x] T021 [P] [US1] Create AttributeType entity in backend/ea-metamodel/src/main/java/ea-metamodel/model/AttributeType.java
- [x] T022 [US1] Implement ObjectTypeService in backend/ea-metamodel/src/main/java/ea-metamodel/service/ObjectTypeService.java
- [x] T023 [US1] Implement RelationTypeService in backend/ea-metamodel/src/main/java/ea-metamodel/service/RelationTypeService.java
- [x] T024 [US1] Implement AttributeTypeService in backend/ea-metamodel/src/main/java/ea-metamodel/service/AttributeTypeService.java
- [x] T025 [US1] Implement ObjectTypeController in backend/ea-metamodel/src/main/java/ea-metamodel/controller/ObjectTypeController.java
- [x] T026 [US1] Implement RelationTypeController in backend/ea-metamodel/src/main/java/ea-metamodel/controller/RelationTypeController.java
- [x] T027 [US1] Implement AttributeTypeController in backend/ea-metamodel/src/main/java/ea-metamodel/controller/AttributeTypeController.java
- [ ] T028 [US1] Implement FR-002: attributi default ID, Name, Description
- [ ] T029 [US1] Implement FR-015: impedisci eliminazione tipo con istanze
- [ ] T030 [US1] Implement FR-016: preview impatto modifica attributo usato
- [x] T031 [US1] Create admin pages in Angular: object-type-list, object-type-edit, relation-type-list, relation-type-edit, attribute-type-list, attribute-type-edit

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Navigazione Modello Writer (Priority: P1)

**Goal**: Writer può navigare, visualizzare, creare e modificare oggetti e relazioni

**Independent Test**: Writer accede a /model, visualizza lista oggetti, seleziona oggetto, vede attributi e relazioni, modifica valori

### Tests for User Story 2

- [ ] T032 [P] [US2] Unit test per ObjectInstanceService
- [ ] T033 [P] [US2] Unit test per RelationInstanceService
- [ ] T034 [US2] Integration test API /api/objects

### Implementation for User Story 2

- [x] T035 [P] [US2] Create ObjectInstance entity in backend/ea-model/src/main/java/ea-model/model/ObjectInstance.java
- [x] T036 [P] [US2] Create RelationInstance entity in backend/ea-model/src/main/java/ea-model/model/RelationInstance.java
- [ ] T037 [P] [US2] Create AttributeValue entity in backend/ea-model/src/main/java/ea-model/model/AttributeValue.java
- [ ] T038 [US2] Implement ObjectInstanceService in backend/ea-model/src/main/java/ea-model/service/ObjectInstanceService.java
- [ ] T039 [US2] Implement RelationInstanceService in backend/ea-model/src/main/java/ea-model/service/RelationInstanceService.java
- [ ] T040 [US2] Implement ObjectInstanceController in backend/ea-model/src/main/java/ea-model/controller/ObjectInstanceController.java
- [ ] T041 [US2] Implement RelationInstanceController in backend/ea-model/src/main/java/ea-model/controller/RelationInstanceController.java
- [ ] T042 [US2] Implement FR-009: visualizza tutti attributi oggetto
- [ ] T043 [US2] Implement FR-010: relazioni mostrate per tipo
- [ ] T044 [US2] Implement FR-011: creazione nuovi oggetti
- [ ] T045 [US2] Implement FR-012: modifica attributi oggetti
- [ ] T046 [US2] Implement validazione FR-006: tipi attributo (boolean, text, date, enumerated, integer, decimal)
- [ ] T047 [US2] Implement FR-007: dominio valori per enumerati
- [x] T048 [US2] Create model pages in Angular: object-list, object-detail, object-edit, relation-list

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Navigazione Modello Viewer (Priority: P2)

**Goal**: Viewer può solo navigare senza possibilità di creare o modificare

**Independent Test**: Viewer accede a /model, visualizza oggetti in sola lettura, tutti i button di modifica disabilitati

### Tests for User Story 3

- [ ] T049 [US3] Integration test: verifica accesso negato per operazioni write

### Implementation for User Story 3

- [ ] T050 [P] [US3] Implement RBAC: ruoli Admin, Writer, Viewer
- [ ] T051 [US3] Implement FR-013: impedisci creazione/modifica per Viewer
- [ ] T052 [US3] Configura Angular route guards: CanActivate per ruoli
- [ ] T053 [US3] Disable UI controls per ruolo Viewer
- [ ] T054 [US3] Create read-only view components

---

## Phase 6: User Story 4 - Definizione Tipi Attributi (Priority: P2)

**Goal**: Supporto completo per tutti i tipi di attributi con validazione

**Independent Test**: Admin crea attributo enumerato con dominio, Writer usa l'attributo e il sistema valida i valori

### Implementation for User Story 4

- [ ] T055 [P] [US4] Implement AttributeTypeValidator con supporto tutti i tipi
- [ ] T056 [US4] Frontend: dynamic form generation basata su attribute type T057 [US
- [ ]4] Frontend: input validation (date picker, number input, dropdown per enum)
- [ ] T058 [US4] Backend: validazione lato server per ogni tipo attributo

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T059 [P] Global error handling in Angular
- [ ] T060 [P] Loading states e UX feedback
- [ ] T061 Unit tests coverage target: 80%
- [ ] T062 Integration tests per critical flows
- [ ] T063 Security hardening (input sanitization, rate limiting)
- [ ] T064 Performance optimization: caching, lazy loading
- [ ] T065 Documentation: API docs (Swagger/OpenAPI)
- [ ] T066 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - Uses types from US1, independently testable
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - Builds on US2
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) - Complements US1

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- US1, US2 can proceed in parallel after Foundational
- Models within a story marked [P] can run in parallel

---

## Implementation Strategy

### MVP First (User Stories 1 + 2)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Complete Phase 4: User Story 2
6. **STOP and VALIDATE**: Test User Story 2 independently
7. Deploy/demo MVP (Admin + Writer)

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
