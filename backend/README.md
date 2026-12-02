# Stock & Inventory Management — Microservices Backend

## Architecture
React frontend (Vite :5173) -> API Gateway (:8080) -> Eureka service registry (:8761)
- Auth Service :8081
- Product Service :8082
- Inventory Service :8083
- Supplier Service :8084
- Notification Service :8085
- Reporting Service :8086

Each service has its own Spring Boot application, `controller`, `dto`, `entity`, `exception`,
`repository`, `security`, `service`, and `config` packages. The registry and gateway have
the same package layout reserved for their infrastructure concerns.

## Important honesty note
This is a runnable learning starter, not a production-secured system. Auth currently returns a
demo UUID token; the domain services are open for local learning. The `security` packages are
prepared for JWT validation but JWT signing/validation, user persistence, role enforcement,
service-to-service authorization, PostgreSQL, Kafka, Redis, Docker deployment and cross-service
report aggregation are deliberate next implementation stages. Do not expose this starter to the internet.

## IntelliJ setup (no PowerShell required)
1. Extract the `backend` folder.
2. In IntelliJ choose **File > Open** and select `backend/pom.xml` or the `backend` folder.
3. If prompted, choose **Open as Project** and allow Maven to load.
4. Set Project SDK and Maven importer JDK to Java 21 in **File > Project Structure** and
   **Settings > Build Tools > Maven**.
5. Start `service-registry` first by opening its application class and clicking the green Run icon.
6. Start `api-gateway`, then each domain service (auth, product, inventory, supplier, notification, reporting)
   by clicking the green Run icon on its `...Application` class.
7. Open `http://localhost:8761` in a browser. Registered services should appear on Eureka.

## API routes through the gateway
- `POST http://localhost:8080/api/auth/login`
- `GET/POST/GET by id/PUT/DELETE http://localhost:8080/api/products`
- `GET http://localhost:8080/api/inventory`
- `POST http://localhost:8080/api/inventory/movements`
- `GET http://localhost:8080/api/inventory/movements`
- Supplier CRUD at `http://localhost:8080/api/suppliers`
- `GET http://localhost:8080/api/reports/health-summary`

Each data service uses an in-memory H2 database. Data resets when that service restarts.
