# Data Model: Navigazione oggetti per tipo

## Entities

### ObjectType (già esistente)
- `id`: Long (PK, auto-increment)
- `name`: String (unique, not null)
- `description`: String (optional)
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

### RelationType (già esistente)
- `id`: Long (PK, auto-increment)
- `name`: String (unique, not null)
- `description`: String (optional)
- `sourceType`: ObjectType (FK) - tipo sorgente
- `targetType`: ObjectType (FK) - tipo destinazione
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

### ObjectInstance (già esistente)
- `id`: Long (PK, auto-increment)
- `name`: String (not null)
- `objectType`: ObjectType (FK)
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

### RelationInstance (già esistente)
- `id`: Long (PK, auto-increment)
- `relationType`: RelationType (FK)
- `sourceObject`: ObjectInstance (FK)
- `targetObject`: ObjectInstance (FK)
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

## Seed Data (all'avvio)

### ObjectTypes
1. **Application** - Applicazione enterprise
2. **Technology** - Tecnologia/infrastruttura
3. **Actor** - Attore/organizzazione

### RelationTypes
1. **IT Manager di un'applicazione** (Application → Actor)
2. **Applicazione usa Tecnologia** (Application → Technology)

## Validation Rules

- ObjectType.name: obbligatorio, unico, max 100 caratteri
- RelationType: sourceType e targetType devono essere ObjectType validi
- ObjectInstance.objectType: obbligatorio, deve referenziare ObjectType esistente

## State Transitions

Nessuno stato intermedio richiesto per questa feature.
