# Feature Specification: EA Metamodel Manager

**Feature Branch**: `200-ea-new-spec`  
**Created**: 2025-03-09  
**Status**: Draft  
**Input**: User description: "Costruisci una web application che supporto il lavoro del team di enterprise architecture. Utenti con profilo di admin posso da interfaccia di amministrazione modificare la struttura del metamodello. Il metamodello è composto di Tipi di Oggetti, Tipi di Relazioni, Tipi di Attributi. L'utente WRITER accede all'interfaccia di navigazione del modello. L'utente VIEWER può solo navigare senza possibilità di creare o modificare."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gestione Metamodello Admin (Priority: P1)

L'amministratore può accedere all'interfaccia di amministrazione per modificare la struttura del metamodello definendo Tipi di Oggetti, Tipi di Relazioni e Tipi di Attributi.

**Why this priority**: Fondamentale per consentire la personalizzazione del sistema secondo le esigenze dell'organizzazione.

**Independent Test**: L'amministratore può creare, modificare e eliminare tipi di oggetti, relazioni e attributi verificando che le modifiche siano persistite correttamente.

**Acceptance Scenarios**:

1. **Given** L'amministratore è nell'interfaccia di amministrazione, **When** crea un nuovo Tipo di Oggetto con nome "Applicazione", **Then** il tipo di oggetto viene creato con gli attributi default ID, Name, Description
2. **Given** Un Tipo di Oggetto esiste, **When** l'amministratore aggiunge un Tipo di Attributo personalizzato, **Then** l'attributo viene associato al tipo di oggetto
3. **Given** L'amministratore crea un Tipo di Relazione, **When** definisce quali Tipi di Oggetto possono essere collegati, **Then** la relazione è valida solo per quei tipi

---

### User Story 2 - Navigazione Modello Writer (Priority: P1)

L'utente Writer può navigare gli oggetti e le relazioni, visualizzare i dettagli di ogni oggetto e le relative relazioni, modificare le informazioni e creare nuovi oggetti.

**Why this priority**: Consente ai team di lavorare quotidianamente con il modello EA per documentare e tracciare gli asset architetturali.

**Independent Test**: Il Writer può navigare la lista degli oggetti, selezionare un oggetto, vedere i suoi attributi e le relazioni, modificare i valori e creare nuovi oggetti.

**Acceptance Scenarios**:

1. **Given** Il Writer è nell'interfaccia di navigazione, **When** visualizza un oggetto, **Then** vengono mostrati tutti gli attributi definiti dal tipo di oggetto
2. **Given** Un oggetto ha relazioni, **When** si visualizza l'oggetto, **Then** vengono mostrate tabelle separate per ogni tipo di relazione con gli oggetti collegati
3. **Given** Il Writer modifica un attributo, **When** salva le modifiche, **Then** i nuovi valori sono persistiti e visualizzabili

---

### User Story 3 - Navigazione Modello Viewer (Priority: P2)

L'utente Viewer può solo navigare il modello senza possibilità di creare o modificare oggetti o attributi.

**Why this priority**: Consente a stakeholder di consultare il modello EA senza rischio di modifiche accidentali.

**Independent Test**: Il Viewer può navigare e visualizzare oggetti e relazioni ma tutte le funzionalità di modifica sono disabilitate.

**Acceptance Scenarios**:

1. **Given** L'utente Viewer è loggato, **When** tenta di creare un nuovo oggetto, **Then** l'opzione non è disponibile
2. **Given** L'utente Viewer visualizza un oggetto, **When** tenta di modificare un attributo, **Then** i campi sono in modalità sola lettura

---

### User Story 4 - Definizione Tipi di Attributi (Priority: P2)

L'amministratore può definire tipi di attributi con diversi tipi di dato: boolean, testo, date, enumerato, numero intero, numero decimale.

**Why this precision**: Necessario per modellare correttamente i diversi tipi di informazioni nel metamodelo.

**Independent Test**: L'amministratore può creare attributi di ogni tipo e verificare che la validazione sia corretta.

**Acceptance Scenarios**:

1. **Given** L'amministratore crea un attributo enumerato, **When** definisce il dominio con valori "Alto, Medio, Basso", **Then** l'attributo accetta solo quei valori
2. **Given** Un attributo è di tipo numero intero, **When** l'utente inserisce testo, **Then** il sistema segnala errore di validazione

---

### Edge Cases

- Cosa succede quando si elimina un Tipo di Oggetto che ha già istanze? Il sistema IMPEDISCE l'eliminazione e mostra un messaggio di errore all'amministratore
- Cosa succede quando si modifica un Tipo di Attributo già usato? Il sistema MOSTRA una anteprima dell'impatto e richiede conferma esplicita dall'amministratore
- Cosa succede quando si crea una relazione tra due oggetti che non sono più del tipo consentito?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Il sistema DEVE consentire agli utenti admin di creare, modificare ed eliminare Tipi di Oggetti
- **FR-002**: Ogni nuovo Tipo di Oggetto DEVE includere automaticamente gli attributi ID, Name, Description
- **FR-003**: Il sistema DEVE consentire agli utenti admin di creare, modificare ed eliminare Tipi di Relazioni
- **FR-004**: Per ogni Tipo di Relazione DEVE essere possibile definire quali Tipi di Oggetti possono essere collegati
- **FR-005**: Il sistema DEVE consentire agli utenti admin di creare, modificare ed eliminare Tipi di Attributi
- **FR-006**: I Tipi di Attributo devono supportare: boolean, testo, date, enumerato, numero intero, numero decimale
- **FR-007**: Per attributi enumerati DEVE essere possibile definire il dominio dei valori consentiti
- **FR-008**: Il sistema DEVE consentire agli utenti Writer di navigare tutti gli oggetti del modello
- **FR-009**: Il sistema DEVE visualizzare per ogni oggetto tutti i suoi attributi e le relative relazioni
- **FR-010**: Le relazioni DEVONO essere mostrate divise per tipo di relazione
- **FR-011**: Il sistema DEVE consentire agli utenti Writer di creare nuovi oggetti
- **FR-012**: Il sistema DEVE consentire agli utenti Writer di modificare gli attributi degli oggetti
- **FR-013**: Il sistema DEVE impedire agli utenti Viewer di creare o modificare oggetti
- **FR-014**: Il sistema DEVE implementare autenticazione e autorizzazione basata su ruoli (Admin, Writer, Viewer)
- **FR-015**: Il sistema DEVE impedire l'eliminazione di un Tipo di Oggetto se esistono istanze associate, mostrando un messaggio di errore
- **FR-016**: Il sistema DEVE mostrare un'anteprima dell'impatto quando si modifica un Tipo di Attributo già usato, richiedendo conferma esplicita

### Key Entities

- **Tipo di Oggetto**: Definisce la struttura di un oggetto, include attributi base (ID, Name, Description) e attributi personalizzati
- **Tipo di Relazione**: Definisce una relazione tra due Tipi di Oggetto, specifica la direzione e i tipi coinvolti
- **Tipo di Attributo**: Definisce un attributo con nome, tipo di dato e dominio (per enumerati)
- **Istanza di Oggetto**: Un oggetto concreto nel modello, conforme a un Tipo di Oggetto
- **Istanza di Relazione**: Una relazione concreta tra due oggetti, conforme a un Tipo di Relazione
- **Utente**: Persona che utilizza il sistema con ruolo Admin, Writer o Viewer

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: L'amministratore può completare la creazione di un nuovo tipo di oggetto in meno di 2 minuti
- **SC-002**: Il tempo di caricamento della pagina di navigazione del modello è inferiore a 3 secondi
- **SC-003**: Il 100% delle modifiche al metamodello sono immediatamente disponibili nell'interfaccia di navigazione
- **SC-004**: Gli utenti possono completare le operazioni CRUD sugli oggetti senza errori
- **SC-005**: Il sistema supporta almeno 1000 oggetti nel modello senza degrado delle performance

### Assumptions

- L'autenticazione utente è gestita esternamente o tramite sistema semplice (es. utente hardcoded o database locale)
- Non sono richiesti requisiti di performance per carichi elevati (fino a 1000 oggetti)
- Il deployment è previsto su un singolo server
