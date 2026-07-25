# Finance Tracker — Backend (Spring Boot)

REST API for the Personal Finance Tracker: JWT auth, transaction CRUD, budget tracking with over-budget
alerts, dashboard analytics, and CSV/PDF export.

## Stack
- Java 17, Spring Boot 4.1.0
- Spring Web, Spring Security, Spring Data JPA
- MySQL
- JJWT (JSON Web Tokens)
- OpenPDF (PDF export), Apache Commons CSV (CSV export)
- Maven

## Setup in Eclipse

1. **Import the project**: File → Import → Maven → Existing Maven Projects → select the `finance-backend`
   folder (it already contains `.project` / `.classpath`, so Eclipse will recognize it as a Java + Maven project).
2. Eclipse will download dependencies automatically via m2e. If not, right-click the project →
   Maven → Update Project.
3. **Create the database.** You only need an empty schema — Hibernate creates the tables:
   ```sql
   CREATE DATABASE finance_tracker;
   ```
4. **Configure credentials** in `src/main/resources/application.properties`:
   ```
   spring.datasource.url=jdbc:mysql://localhost:3306/finance_tracker?useSSL=false&serverTimezone=UTC&createDatabaseIfNotExist=true
   spring.datasource.username=root
   spring.datasource.password=root
   ```
   Change the username/password to match your local MySQL setup.
5. **Change the JWT secret** (`app.jwt.secret`) to your own random 32+ character string before deploying
   anywhere real.
6. Run `FinanceBackendApplication.java` as a Java Application (right-click → Run As → Spring Boot App /
   Java Application). The API starts on `http://localhost:8080`.

## Running from the command line instead
```
./mvnw spring-boot:run
```

## API overview

All endpoints except `/api/auth/**` require `Authorization: Bearer <token>`.

### Auth
| Method | Endpoint            | Body                                   |
|--------|---------------------|-----------------------------------------|
| POST   | /api/auth/signup     | `{ username, email, password }`         |
| POST   | /api/auth/login      | `{ username, password }`                |

Both return `{ token, username, email }`.

### Transactions
| Method | Endpoint                          | Notes                                  |
|--------|-----------------------------------|-----------------------------------------|
| GET    | /api/transactions                 | optional `?start=YYYY-MM-DD&end=YYYY-MM-DD` |
| POST   | /api/transactions                 | `{ type: INCOME\|EXPENSE, category, amount, date, description }` |
| PUT    | /api/transactions/{id}            | same body as create                    |
| DELETE | /api/transactions/{id}             |                                          |

### Budgets
| Method | Endpoint                     | Notes                                        |
|--------|-------------------------------|------------------------------------------------|
| GET    | /api/budgets?month=&year=     | defaults to current month/year, includes spend %, over-budget flag |
| POST   | /api/budgets                  | `{ category, monthlyLimit, month, year }`       |
| PUT    | /api/budgets/{id}              |                                                  |
| DELETE | /api/budgets/{id}               |                                                  |

### Dashboard
| Method | Endpoint                          | Notes                                   |
|--------|------------------------------------|-------------------------------------------|
| GET    | /api/dashboard/summary?month=&year= | totals, balance, and category breakdowns |

### Export
| Method | Endpoint                        | Notes                          |
|--------|-----------------------------------|----------------------------------|
| GET    | /api/export/csv?month=&year=       | downloads a CSV file             |
| GET    | /api/export/pdf?month=&year=       | downloads a formatted PDF report |

## Security model
- Passwords hashed with BCrypt.
- Each user only ever sees/modifies their own transactions and budgets (enforced in the service layer).
- Stateless JWT auth — no server-side sessions.
- CORS is pre-configured for `http://localhost:3000` and `http://localhost:5173` (Vite dev server). Update
  `SecurityConfig.corsConfigurationSource()` for other origins/production domains.

## Project structure
```
src/main/java/com/example/finance_backend/
  config/       SecurityConfig (JWT filter chain, CORS, password encoder)
  controller/   AuthController, TransactionController, BudgetController, DashboardController, ExportController
  dto/          Request/response payloads
  exception/    Custom exceptions + global @RestControllerAdvice handler
  model/        User, Transaction, Budget JPA entities
  repository/   Spring Data JPA repositories
  security/     JwtUtil, JwtAuthFilter, CustomUserDetailsService
  service/      Business logic (Auth, Transaction, Budget, Dashboard, Export, CurrentUser)
```
