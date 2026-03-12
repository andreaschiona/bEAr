# Feature Specification: Navigazione oggetti per tipo

**Feature Branch**: `500-object-type-navigation`  
**Created**: 2026-03-10  
**Status**: Draft  
**Input**: User description: "Modifica la navigazione degli oggetti, dividendoli per tipo di oggetti. Di default prevedi i tipi di oggetti: Application, Techonology, Actor. E come Relazioni: 1. "IT Manager di un'applicazione" tra Application ed Actor, 2. "Applicazione usa Tecnologia" tra Application e Technology. Nella navigazione poi, alla creazione di un nuovo oggetto ritorna nella vista precedente."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizzazione oggetti per tipo (Priority: P1)

L'utente Admin/Writer/Viewer accede alla navigazione del modello e visualizza gli oggetti raggruppati per tipo. La pagina principale mostra l'elenco dei tipi di oggetti disponibili (Application, Technology, Actor). Cliccando su un tipo, vengono visualizzati solo gli oggetti di quel tipo.

**Why this priority**: Fondamentale per la navigazione del modello Enterprise Architecture - permette agli utenti di trovare rapidamente gli oggetti cercandoli per categoria.

**Independent Test**: L'utente può accedere alla pagina principale, vedere i tipi di oggetti, cliccare su un tipo e visualizzare gli oggetti corrispondenti.

**Acceptance Scenarios**:

1. **Given** L'utente è nella home della navigazione, **When** visualizza la lista, **Then** vengono mostrati i tipi di oggetti disponibili (Application, Technology, Actor)
2. **Given** L'utente clicca su un tipo oggetto, **When** visualizza la lista, **Then** vengono mostrati solo gli oggetti di quel tipo
3. **Given** L'utente è nella lista di un tipo, **When** clicca su un oggetto, **Then** visualizza i dettagli dell'oggetto

---

### User Story 2 - Creazione oggetti con ritorno alla vista precedente (Priority: P2)

L'utente Writer crea un nuovo oggetto. Dopo il salvataggio, il sistema ritorna automaticamente alla vista precedente (lista oggetti per tipo) invece di rimanere sulla pagina di creazione.

**Why this priority**: Migliora l'esperienza utente quando si creano più oggetti dello stesso tipo consecutivamente.

**Independent Test**: L'utente può creare un oggetto e tornare alla lista degli oggetti con un singolo click.

**Acceptance Scenarios**:

1. **Given** L'utente è nella lista oggetti di un tipo, **When** clicca su "Nuovo oggetto", **Then** viene mostrato il form di creazione
2. **Given** L'utentecompila il form e salva, **When** il sistema completa il salvataggio, **Then** ritorna alla lista degli oggetti del tipo precedente

---

### User Story 3 - Relazioni predefinite tra tipi (Priority: P3)

Il sistema include relazioni predefinite che collegano i tipi di oggetti: Application-Actor (IT Manager) e Application-Technology (usa tecnologia). Queste relazioni sono disponibili per l'utente Writer quando crea relazioni tra oggetti.

**Why this priority**: Definisce la struttura base del metamodelo Enterprise Architecture.

**Independent Test**: L'utente può creare relazioni tra oggetti utilizzando i tipi di relazione predefiniti.

**Acceptance Scenarios**:

1. **Given** L'utente Writer visualizza un oggetto Application, **When** crea una relazione, **Then** può selezionare "IT Manager di un'applicazione" verso un Actor
2. **Given** L'utente Writer visualizza un oggetto Application, **When** crea una relazione, **Then** può selezionare "Applicazione usa Tecnologia" verso un Technology

---

### Edge Cases

- Cosa succede quando non esistono oggetti di un tipo? Mostrare messaggio "Nessun oggetto di questo tipo"
- Cosa succede se l'utente cerca di creare una relazione non consentita tra tipi? Il tipo di relazione non appare nelle opzioni disponibili

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Il sistema DEVE mostrare una pagina home di navigazione con l'elenco dei tipi di oggetti disponibili
- **FR-002**: Il sistema DEVE permettere di filtrare gli oggetti per tipo
- **FR-003**: Il sistema DEVE includere automaticamente tre tipi di oggetti default all'avvio: Application, Technology, Actor
- **FR-004**: Il sistema DEVE includere automaticamente due tipi di relazioni default all'avvio: "IT Manager di un'applicazione" (Application → Actor) e "Applicazione usa Tecnologia" (Application → Technology)
- **FR-005**: Dopo la creazione di un oggetto, il sistema DEVE ritornare alla vista precedente (lista oggetti per tipo)
- **FR-006**: Il sistema DEVE permettere la visualizzazione dei dettagli di ogni oggetto

### Key Entities

- **Tipo Oggetto (ObjectType)**: Categoria di oggetti nel metamodelo (Application, Technology, Actor)
- **Oggetto (ObjectInstance)**: Istanza specifica di un tipo oggetto
- **Tipo Relazione (RelationType)**: Tipo di connessione tra oggetti con direzione
- **Relazione (RelationInstance)**: Connessione tra due oggetti di tipi specifici

## Success Criteria *(mandurable)*

### Measurable Outcomes

- **SC-001**: L'utente può navigare e visualizzare gli oggetti per tipo in massimo 2 click dalla home
- **SC-002**: Il tempo per creare un oggetto e tornare alla lista è inferiore a 10 secondi
- **SC-003**: Il 100% dei tipi di oggetti e relazioni default sono disponibili all'avvio del sistema

## Clarifications

### Session 2026-03-10

- Q: Gli utenti Admin possono navigare gli oggetti? → A: Sì, Admin può navigare gli oggetti (oltre a gestione metamodelo)
- Q: I tipi e relazioni default vengono creati automaticamente? → A: Sì, vengono creati automaticamente all'avvio del sistema
