# Tasks: Navigazione oggetti per tipo

**Feature**: Navigazione oggetti per tipo  
**Branch**: 500-object-type-navigation  
**Date**: 2026-03-10

## Summary

Implementazione della navigazione oggetti raggruppati per tipo (Application, Technology, Actor) con relazioni predefinite e ritorno alla vista precedente dopo creazione.

## MVP Scope

User Story 1 (P1): Visualizzazione oggetti per tipo - minima funzionalità verificabile indipendentemente.

## Dependencies

- US1 (P1): Foundation - nessuna dipendenza
- US2 (P2): Dipende da US1 completato
- US3 (P3): Dipende da US1 completato

## Parallel Opportunities

- US2 e US3 possono essere implementati in parallelo dopo US1

---

## Phase 1: Setup

**Purpose**: Inizializzazione seed data per tipi e relazioni default

- [X] T001 Crea DataInitializer in ea-metamodel per creare ObjectTypes default in backend/ea-metamodel/src/main/java/ea-metamodel/config/DataInitializer.java
- [ ] T002 [P] Verifica startup application con tipi default in backend/ea-metamodel/target/

---

## Phase 2: Foundational

**Purpose**: Prerequisiti per User Stories - non ci sono prerequisiti bloccanti

Nessun task - le entità ObjectType, RelationType, ObjectInstance esistono già.

---

## Phase 3: User Story 1 - Visualizzazione oggetti per tipo (Priority: P1)

**Goal**: L'utente può navigare gli oggetti raggruppati per tipo

**Independent Test**: L'utente accede alla home, vede i tipi di oggetti, clicca su un tipo e visualizza gli oggetti corrispondenti

**Acceptance Scenarios**:

1. Home navigazione mostra tipi disponibili
2. Clic su tipo mostra solo oggetti di quel tipo
3. Clic su oggetto mostra dettagli

### Implementation

- [X] T003 [P] [US1] Crea pagina home navigazione in frontend/src/app/model/home/home.component.ts
- [X] T004 [P] [US1] Crea servizio ObjectTypeService in frontend/src/app/model/services/object-type.service.ts
- [X] T005 [US1] Implementa lista tipi oggetti nella home in frontend/src/app/model/home/home.component.html
- [X] T006 [US1] Aggiorna routing in frontend/src/app/model/model.routes.ts per nuova home navigazione
- [X] T007 [US1] Implementa lista oggetti filtrata per tipo in frontend/src/app/model/object-list/object-list.component.ts
- [X] T008 [US1] Aggiorna ObjectInstanceController per filtrare per tipo in backend/ea-model/src/main/java/ea-model/controller/ObjectInstanceController.java

### Tests

- [ ] T009 [US1] Test unitario ObjectTypeService in frontend/src/app/model/services/object-type.service.spec.ts
- [ ] T010 [US1] Test integrazione API filtra per tipo in backend/ea-model/src/test/

---

## Phase 4: User Story 2 - Creazione oggetti con ritorno alla vista precedente (Priority: P2)

**Goal**: Dopo creazione oggetto, ritorno automatico alla lista del tipo

**Independent Test**: L'utente crea un oggetto e torna alla lista con un singolo click

**Acceptance Scenarios**:

1. Form creazione accessibile dalla lista oggetti
2. Dopo salvataggio, ritorno alla lista del tipo

### Implementation

- [X] T011 [P] [US2] Modifica ObjectEditComponent per accettare tipo iniziale in frontend/src/app/model/object-edit/object-edit.component.ts
- [X] T012 [US2] Implementa redirect a lista tipo dopo salvataggio in frontend/src/app/model/object-edit/object-edit.component.ts

### Tests

- [ ] T013 [US2] Test E2E creazione oggetto e ritorno in frontend/src/

---

## Phase 5: User Story 3 - Relazioni predefinite tra tipi (Priority: P3)

**Goal**: Relazioni default disponibili quando si crea una relazione

**Independent Test**: L'utente può creare relazioni usando i tipi predefiniti

**Acceptance Scenarios**:

1. Relazione IT Manager disponibile Application -> Actor
2. Relazione Usa Tecnologia disponibile Application -> Technology

### Implementation

- [X] T014 [P] [US3] Verifica seed RelationTypes in DataInitializer in backend/ea-metamodel/src/main/java/ea-metamodel/config/DataInitializer.java
- [X] T015 [US3] Aggiorna frontend per mostrare solo relazioni valide per tipo in frontend/src/app/model/relation-edit/relation-edit.component.ts

### Tests

- [ ] T016 [US3] Test validazione relazioni per tipo in backend/ea-model/src/test/

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Miglioramenti finali e task trasversali

- [X] T017 [P] Aggiorna README con nuova funzionalità
- [ ] T018 [P] Verifica responsive design su mobile
- [ ] T019 Test E2E navigazione completa in frontend/src/

---

## Task Summary

| Phase | Task Count |
|-------|------------|
| Setup | 2 |
| Foundational | 0 |
| US1 (P1) | 8 |
| US2 (P2) | 3 |
| US3 (P3) | 3 |
| Polish | 3 |
| **Total** | **19** |

## User Story Summary

| User Story | Priority | Tasks | Independent Testable |
|------------|----------|-------|---------------------|
| Visualizzazione oggetti per tipo | P1 | 8 | Sì |
| Creazione oggetti con ritorno | P2 | 3 | Sì |
| Relazioni predefinite | P3 | 3 | Sì |

## Parallel Execution Examples

- T003, T004 possono essere eseguiti in parallelo
- T002 può essere eseguito in parallelo con T003-T004
- T011, T014 possono essere eseguiti in parallelo (dopo US1)
- T017, T018 possono essere eseguiti in parallelo
