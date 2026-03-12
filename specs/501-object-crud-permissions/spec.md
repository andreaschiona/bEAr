# Feature Specification: Gestione CRUD Oggetti per Tipi con Profili Editor/Admin

**Feature Branch**: `501-object-crud-permissions`  
**Created**: 2026-03-12  
**Status**: Draft  
**Input**: User description: "Accedendo alla pagina con la lista degli oggetti di un certo tipo deve essere possibile per utenti con profilo EDITOR o ADMIN: creare nuovi oggetti di quel tipo; modificare un particolare oggetto; eliminare un particolare oggetto"

## Clarifications

### Session 2026-03-12

- Q: Come gestire l'eliminazione di un oggetto con relazioni? → A: Eliminazione cascata (rimuove anche le relazioni)
- Q: Come gestire modifiche concorrenti allo stesso oggetto? → A: Last-write-wins (l'ultima modifica vince)
- Q: Cosa succede se l'utente perde la sessione durante la creazione? → A: I dati vengono persi, l'utente deve ricominciare

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Creazione nuovi oggetti (Priority: P1)

Un utente con profilo EDITOR o ADMIN accede alla lista oggetti di un tipo specifico (es. Application) e può creare un nuovo oggetto di quel tipo.

**Why this priority**: Fondamentale per permettere agli utenti autorizzati dipopolare il modello architetturale con nuovi elementi.

**Independent Test**: Un utente EDITOR può creare un nuovo oggetto "Application" dalla pagina lista e il sistema lo salva correttamente nel database.

**Acceptance Scenarios**:

1. **Given** L'utente è nella pagina lista oggetti di tipo "Application" **When** Clicca sul pulsante "Nuovo Application" **Then** Viene reindirizzato al form di creazione con il tipo precompilato
2. **Given** L'utente compila il form con nome e descrizione **When** Clicca "Salva" **Then** L'oggetto viene creato e l'utente torna alla lista con il nuovo oggetto visibile
3. **Given** L'utente non compila il campo nome (obbligatorio) **When** Clicca "Salva" **Then** Il sistema mostra un messaggio di errore e non crea l'oggetto

---

### User Story 2 - Modifica oggetti esistenti (Priority: P1)

Un utente con profilo EDITOR o ADMIN può modificare un oggetto esistente dalla lista o dalla pagina di dettaglio.

**Why this priority**: Consente agli utenti autorizzati di aggiornare le informazioni degli oggetti nel modello.

**Independent Test**: Un utente ADMIN modifica il nome di un oggetto "Application" e il sistema salva le modifiche correttamente.

**Acceptance Scenarios**:

1. **Given** L'utente è nella lista oggetti **When** Clicca su "Dettagli" di un oggetto **Then** Viene mostrata la pagina di dettaglio con un pulsante "Modifica"
2. **Given** L'utente clicca "Modifica" **When** Modifica i campi e clicca "Salva" **Then** Le modifiche vengono salvate e l'utente torna alla lista
3. **Given** L'utente clicca "Annulla" durante la modifica **Then** Le modifiche non vengono salvate e l'utente torna alla lista

---

### User Story 3 - Eliminazione oggetti (Priority: P2)

Un utente con profilo ADMIN può eliminare un oggetto esistente.

**Why this priority**: Necessario per rimuovere oggetti non più validi dal modello architetturale.

**Independent Test**: Un utente ADMIN elimina un oggetto "Application" e il sistema rimuove l'oggetto dalla lista.

**Acceptance Scenarios**:

1. **Given** L'utente è nella pagina di dettaglio di un oggetto **When** Clicca "Elimina" **Then** Il sistema chiede conferma prima di eliminare
2. **Given** L'utente conferma l'eliminazione **When** Clicca "Conferma" **Then** L'oggetto viene eliminato e l'utente viene reindirizzato alla lista
3. **Given** L'utente annulla l'eliminazione **When** Clicca "Annulla" nella dialog di conferma **Then** L'oggetto non viene eliminato

---

### User Story 4 - Controllo accessi (Priority: P1)

Solo gli utenti con profilo EDITOR o ADMIN possono eseguire operazioni di modifica, creazione e eliminazione. Gli utenti VIEWER possono solo visualizzare.

**Why this priority**: Garantire la sicurezza del sistema separando le azioni di lettura da quelle di modifica.

**Independent Test**: Un utente VIEWER non vede i pulsanti di creazione, modifica ed eliminazione.

**Acceptance Scenarios**:

1. **Given** Un utente VIEWER accede alla lista oggetti **When** Visualizza la pagina **Then** Non vede i pulsanti "Nuovo", "Modifica", "Elimina"
2. **Given** Un utente EDITOR o ADMIN accede alla lista oggetti **When** Visualizza la pagina **Then** Vede tutti i pulsanti di gestione

---

### Edge Cases

- ~~Cosa succede quando si tenta di eliminare un oggetto che ha relazioni con altri oggetti?~~ → Risolto: Eliminazione cascata
- ~~Cosa succede quando due utenti modificano lo stesso oggetto contemporaneamente?~~ → Risolto: Last-write-wins
- ~~Cosa succede se l'utente perde la sessione durante la creazione di un oggetto?~~ → Risolto: I dati vengono persi

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Il sistema DEVE permettere agli utenti EDITOR/ADMIN di creare nuovi oggetti di un tipo specifico
- **FR-002**: Il sistema DEVE permettere agli utenti EDITOR/ADMIN di modificare oggetti esistenti
- **FR-003**: Il sistema DEVE permettere solo agli utenti ADMIN di eliminare oggetti
- **FR-004**: Il sistema DEVE mostrare un messaggio di conferma prima dell'eliminazione
- **FR-004b**: Il sistema DEVE eliminare automaticamente le relazioni associate all'oggetto (eliminazione cascata)
- **FR-005**: Gli utenti VIEWER NON devono vedere i pulsanti di creazione, modifica e eliminazione
- **FR-006**: Il sistema DEVE validare i campi obbligatori (nome) prima del salvataggio
- **FR-007**: Dopo la creazione/modifica/eliminazione, l'utente DEVE essere reindirizzato alla lista oggetti aggiornata

### Key Entities

- **Oggetto**: Rappresenta un elemento del modello architetturale (Application, Technology, Actor)
- **Profilo Utente**: Definisce i permessi (VIEWER, EDITOR, ADMIN)
- **Relazione**: Collegamento tra oggetti (da gestire in caso di eliminazione)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Gli utenti EDITOR/ADMIN possono creare un nuovo oggetto in meno di 2 minuti
- **SC-002**: Gli utenti EDITOR/ADMIN possono modificare un oggetto esistente in meno di 1 minuto
- **SC-003**: Il sistema mostra conferma prima di eliminare un oggetto
- **SC-004**: Gli utenti VIEWER non hanno accesso alle funzionalità di modifica
- **SC-005**: Dopo ogni operazione CRUD, la lista oggetti viene aggiornata correttamente

### Assumptions

- Il sistema di autenticazione è già implementato (utenti hanno profilo VIEWER, EDITOR o ADMIN)
- I tipi di oggetto (Application, Technology, Actor) sono già definiti
- Il backend espone API REST per le operazioni CRUD sugli oggetti
