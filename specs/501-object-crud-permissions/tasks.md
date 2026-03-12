# Tasks: Gestione CRUD Oggetti per Tipi con Profili Editor/Admin

**Feature**: 501-object-crud-permissions  
**Created**: 2026-03-12

## Tech Stack

- Frontend: Angular 17, TypeScript
- Backend: Java 17, Spring Boot 3.x
- Database: SQLite

## User Stories

- **US1**: Creazione nuovi oggetti (P1)
- **US2**: Modifica oggetti esistenti (P1)
- **US3**: Eliminazione oggetti (P2)
- **US4**: Controllo accessi (P1)

---

## Phase 1: Setup

- [x] T001 Creare branch feature `501-object-crud-permissions`

---

## Phase 2: Foundational (Backend)

- [x] T002 [US1] [US2] [US3] Verificare/aggiungere endpoint DELETE per oggetti in ObjectInstanceController.java
- [x] T003 [US4] Aggiungere endpoint per ottenere il profilo utente corrente

---

## Phase 3: User Story 1 - Creazione nuovi oggetti (P1)

**Independent Test**: Un utente EDITOR può creare un nuovo oggetto "Application" dalla pagina lista e il sistema lo salva correttamente nel database.

- [x] T004 [US1] Verificare che ObjectEditComponent abbia il campo tipo precompilato da queryParams in object-edit.component.ts
- [x] T005 [US1] Testare creazione oggetto con tipo predefinito

---

## Phase 4: User Story 2 - Modifica oggetti esistenti (P1)

**Independent Test**: Un utente ADMIN modifica il nome di un oggetto "Application" e il sistema salva le modifiche correttamente.

- [x] T006 [US2] Verificare endpoint PUT in ObjectInstanceController.java
- [x] T007 [US2] Verificare che ObjectEditComponent carichi i dati esistenti per modifica in object-edit.component.ts

---

## Phase 5: User Story 3 - Eliminazione oggetti (P2)

**Independent Test**: Un utente ADMIN elimina un oggetto "Application" e il sistema rimuove l'oggetto dalla lista.

- [x] T008 [US3] Implementare endpoint DELETE in ObjectInstanceController.java
- [x] T009 [US3] Aggiungere conferma eliminazione in ObjectDetailComponent in object-detail.component.ts

---

## Phase 6: User Story 4 - Controllo accessi (P1)

**Independent Test**: Un utente VIEWER non vede i pulsanti di creazione, modifica ed eliminazione.

- [x] T010 [US4] Modificare ObjectListComponent per nascondere pulsanti per utenti non autorizzati in object-list.component.ts
- [x] T011 [US4] Modificare ObjectEditComponent per nascondere per utenti non autorizzati in object-edit.component.ts
- [x] T012 [US4] Modificare ObjectDetailComponent per nascondere pulsanti modifica/elimina per utenti non autorizzati in object-detail.component.ts

---

## Phase 7: Polish & Cross-Cutting

- [ ] T013 Test end-to-end del flusso CRUD completo
- [ ] T014 Verificare che l'eliminazione cascata funzioni correttamente

---

## Dependency Graph

```
US1 (Creazione) ──┬──> US2 (Modifica)
                  │
                  └──> US3 (Eliminazione) ──> US4 (Accessi) [dipende da]

US4 (Accessi) è trasversale e può essere implementato in parallelo
```

## MVP Scope

**User Story 1** (Creazione nuovi oggetti) rappresenta l'MVP poiché:
- Fornisce valore immediato agli utenti EDITOR/ADMIN
- È indipendente dagli altri story
- Completa il ciclo base: visualizzazione → creazione → visualizzazione risultato
