# Quickstart: Navigazione oggetti per tipo

## Prerequisiti

- Java 17+
- Maven 3.8+
- Node.js 18+
- Angular CLI 17

## Build

### Backend
```bash
cd backend/ea-metamodel
mvn clean package -DskipTests
cd ../ea-model
mvn clean package -DskipTests
```

### Frontend
```bash
cd frontend
npm install
npm run build
```

## Run

### Con Docker
```bash
cd docker
docker-compose up -d
```

### Locale
1. Avvia ea-metamodel: `java -jar ea-metamodel/target/ea-metamodel.jar`
2. Avvia ea-model: `java -jar ea-model/target/ea-model.jar`
3. Avvia frontend: `npm start` (porta 4200)

## Verifica

1. Accedi a http://localhost
2. Login con credenziali (user/password default Spring Security)
3. Verifica che i tipi Application, Technology, Actor siano visibili nella home
4. Clicca su un tipo e verifica la lista oggetti
5. Crea un nuovo oggetto e verifica il ritorno alla lista
