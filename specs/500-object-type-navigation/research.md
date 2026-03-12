# Research: Navigazione oggetti per tipo

## Decision: Navigazione oggetti per tipo

### Feature Context
- Navigazione oggetti EA raggruppati per tipo
- Tipi default: Application, Technology, Actor
- Relazioni default: IT Manager, Applicazione usa Tecnologia
- Ritorno alla vista precedente dopo creazione

### Decision: Utilizzo dati esistenti

**Rationale**: Il metamodelo esistente contiene già ObjectType e RelationType. Non serve nuova ricerca tecnologica.

**Alternatives considered**: 
- Nuovo database dedicato per tipi - No, usa schema esistente

---

## Decision: Seed dati all'avvio

**Rationale**: Implementare CommandLineRunner o @PostConstruct in ea-metamodel per creare i tipi e relazioni default se non esistono.

**Alternatives considered**:
- Script SQL init - Più complesso, meno testabile
- Pagina admin di setup - Richiede azione utente

---

## Decision: Navigazione frontend

**Rationale**: Nuova pagina home di navigazione che mostra i tipi di oggetti come cards/list. Cliccando su un tipo si accede alla lista oggetti filtrata.

**Alternatives considered**:
- Dropdown di selezione tipo - Meno visibili i tipi disponibili
- Tabs - Buona alternativa, ma cards più intuitive per pochi tipi

---

## Decision: Routing con parametri

**Rationale**: Utilizzo Angular Router con parametri per navigazione tipo -> lista -> dettaglio.

**Alternatives considered**:
- Query params - Meno RESTful
- State management - Overhead per funzionalità semplice
