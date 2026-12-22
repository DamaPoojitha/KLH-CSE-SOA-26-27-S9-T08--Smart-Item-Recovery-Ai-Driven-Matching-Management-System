# 🔍 Smart Item Recovery Portal
### AI-Driven Smart Matching Management System

An intelligent, secure, and scalable Lost & Found Management System designed to simplify item reporting, identification, and recovery across educational institutions, corporate campuses, and large organizations.

---

## 👥 Team Members

| S. No. | Name | University ID |
|---|---|---|
| 1 | P. Kavya Sai | 2420030322 |
| 2 | K. N. C. Sphoorthy | 2420030510 |
| 3 | Dama Poojitha | 2420030697 |

### 👨‍🏫 Project Supervisor

**KETINENI VENKATESWARI**

---

## 📌 Abstract

In educational institutions, corporate campuses, and large organizations, managing lost and found belongings through traditional registries is inefficient, time-consuming, and error-prone. Users often have to manually compare item descriptions, contact administrators, and search through records to identify their belongings. This can delay the recovery process and cause potential matches to be overlooked.

The **Smart Item Recovery Portal** addresses these challenges by providing a secure, scalable, and intelligent Lost & Found Management System based on **Service-Oriented Architecture (SOA) and Microservices Architecture**. The application is designed using Spring Boot and Spring Cloud, with independent services responsible for user management, item management, intelligent matching, and notifications.

The core innovation is the **AI Matching Service**, which applies Natural Language Processing (NLP) techniques to identify potentially matching lost and found items. TF-IDF (Term Frequency–Inverse Document Frequency) represents the importance of words in item descriptions, while Cosine Similarity measures the similarity between their text representations. The resulting similarity scores help identify relevant candidate matches and reduce the effort required for manual searching.

The proposed system also incorporates secure authentication and authorization using Spring Security and JSON Web Tokens (JWT), service registration and discovery through Netflix Eureka, and centralized request routing through Spring Cloud Gateway. Together, these components aim to improve maintainability, modularity, scalability, and the overall efficiency of the item recovery process.

---

## 🎯 Problem Statement

Traditional Lost & Found systems primarily rely on manual reporting, record keeping, and physical searching. These approaches create several challenges:

- Time-consuming manual comparison of lost and found item descriptions.
- Difficulty managing a growing number of users and item records.
- Potential matches being overlooked due to differences in wording.
- Limited automation in notifying users about matching items.
- Security concerns when handling user information and item records.
- Difficulty maintaining and scaling a monolithic or tightly coupled application.

### 💡 Proposed Solution

Develop a centralized, secure, and intelligent portal that enables users to report lost and found items and uses text-based similarity matching to identify potential matches.
<img width="970" height="526" alt="image" src="https://github.com/user-attachments/assets/967bbe77-dfbb-4040-a61c-3f32e79896e8" />

The microservices-based design separates the application's major responsibilities into independent services, making the system easier to maintain, test, and extend.

---

## ✨ Key Features

### 1. 👤 User Management and Authentication
- User registration and login.
- Secure authentication using Spring Security and JWT.
- Role-based authorization for protected operations.
- Controlled access to user and item management features.

### 2. 📦 Lost and Found Item Management
- Report lost belongings with relevant descriptions.
- Register found items for identification.
- Store item information such as category, location, date, and description.
- Retrieve and manage item records through REST APIs.

### 3. 🤖 AI-Powered Item Matching
- Process textual descriptions of lost and found belongings.
- Convert text into numerical features using TF-IDF.
- Calculate similarity using Cosine Similarity.
- Rank candidate items according to their similarity scores.
- Help users identify potentially matching belongings.

**Example:** A user reports a lost item as "black water bottle with a silver cap." The matching service can compare this description with registered found-item descriptions and rank similar candidates.

*Note: Similarity indicates a potential match, not proof of ownership. Final verification should follow the application's recovery process.*

### 4. 🌐 API Gateway
- Provide a centralized entry point for client requests.
- Route requests to the appropriate backend microservice.
- Simplify communication between clients and services.

### 5. 🔎 Service Discovery
- Register microservices with Netflix Eureka.
- Enable services to discover available service instances.
- Support a more flexible service-oriented architecture.

### 6. 🔔 Notification Service
- Designed to notify users about relevant potential matches and important item updates.
- Can be extended to support email or other notification channels.

### 7. 🧪 Testing and Quality Assurance
- REST API testing using Postman.
- Unit testing using JUnit 5.
- Integration testing using Spring Boot testing tools.
- Potential CI/CD automation using GitHub Actions.

### 8. JWT Authentication
- Implements secure, token-based authentication using Spring Security and JSON Web Tokens to verify users and protect application endpoints from unauthorized access.

---

## 🏗️ System Architecture

The application follows a microservices-based design in which each service handles a distinct business responsibility.

```text
                  ┌───────────────────────┐
                  │      React.js UI      │
                  └───────────┬───────────┘
                              │
                              ▼
                  ┌───────────────────────┐
                  │   Spring Cloud        │
                  │      API Gateway      │
                  └───────────┬───────────┘
                              │
             ┌────────────────┼────────────────┐
             │                │                │
             ▼                ▼                ▼
      ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
      │ User Service│  │ Item Service│  │ AI Matching │
      │             │  │             │  │   Service   │
      └──────┬──────┘  └──────┬──────┘  └──────┬──────┘
             │                │                │
             ▼                ▼                ▼
      ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
      │ User Data   │  │ Item Data   │  │ Similarity  │
      │   Storage   │  │   Storage   │  │ Processing  │
      └─────────────┘  └─────────────┘  └─────────────┘

                  ┌───────────────────────┐
                  │ Notification Service  │
                  └───────────────────────┘

                  ┌───────────────────────┐
                  │ Netflix Eureka Server │
                  │   Service Discovery   │
                  └───────────────────────┘
```

### Architecture Components

| Component | Responsibility |
|---|---|
| React.js Frontend | User interface for reporting and finding items |
| API Gateway | Centralized request routing |
| User Service | User registration, authentication, and authorization |
| Item Service | Lost and found item management |
| AI Matching Service | Text processing and similarity-based matching |
| Notification Service | Match alerts and item-related updates |
| Eureka Server | Microservice registration and discovery |
| MySQL | Relational data storage, according to the configured database design |

The final service communication patterns, database ownership, and deployment configuration depend on the implemented application.

---

## 🛠️ Technology Stack
<img width="975" height="505" alt="image" src="https://github.com/user-attachments/assets/03c61a5e-19d0-43b0-b726-e86e8d81e2a6" />

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot | Microservice development |
| Spring Cloud | Microservices integration and management |
| Netflix Eureka | Service discovery |
| Spring Cloud Gateway | Centralized API routing |
| Spring Security | Application security |
| JSON Web Token (JWT) | Token-based authentication |
| Spring Data JPA | Database access and persistence |
| Hibernate | Object-relational mapping |
| MySQL | Relational database management |
| REST APIs | Communication between application components |
| TF-IDF | Text feature extraction |
| Cosine Similarity | Text similarity measurement |
| React.js | Frontend development |
| HTML5 and CSS3 | Web page structure and styling |
| JavaScript | Frontend functionality |
| Maven | Dependency management and build automation |
| Postman | API development and testing |
| Git and GitHub | Version control and collaboration |
| VS Code / Eclipse / Spring Tool Suite | Development environments |

---

## 🔄 Application Workflow

1. **User Registration:** The user creates an account and authenticates with the application.
2. **Item Reporting:** The user submits a lost-item or found-item report.
3. **Request Routing:** The API Gateway routes the request to the appropriate microservice.
4. **Data Management:** The Item Service validates and stores item details.
5. **Text Processing:** The AI Matching Service processes relevant item descriptions.
6. **Similarity Calculation:** TF-IDF vectors are compared using Cosine Similarity.
7. **Candidate Identification:** Potential matches are ranked by their similarity scores.
8. **Notification:** Relevant match information can be communicated through the Notification Service.
9. **Recovery and Verification:** Users follow the application's recovery procedure to verify ownership and retrieve belongings.

---

## 🧠 AI Matching Methodology

The AI Matching Service uses a text-similarity pipeline.

### Step 1: Input Descriptions

Example descriptions:

- Lost item: "Black water bottle with a silver cap."
- Found item: "Silver-cap black bottle found near the library."

### Step 2: Text Preprocessing

Prepare the descriptions for comparison using appropriate text normalization and preprocessing techniques.

### Step 3: TF-IDF Vectorization

TF-IDF assigns numerical weights to terms according to their importance within the text collection.

### Step 4: Cosine Similarity

Cosine Similarity compares the resulting vectors and produces a score indicating their directional similarity.

\[
\operatorname{CosineSimilarity}(A,B)=
\frac{A\cdot B}{\|A\|\|B\|}
\]

### Step 5: Match Ranking

Candidate descriptions are ranked using their similarity scores. The system can apply a configurable threshold to identify candidates for further review.

**Important:** TF-IDF and Cosine Similarity provide text-based similarity, not guaranteed identification. Real-world matching quality depends on descriptions, preprocessing, available records, and the chosen threshold.

---

## 📂 Basic Project Structure

The following is a suggested structure for a Spring Boot microservices implementation. Adapt folder names to match the actual repository.

```text
smart-item-recovery-portal/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
│
├── api-gateway/
│   ├── src/
│   └── pom.xml
│
├── eureka-server/
│   ├── src/
│   └── pom.xml
│
├── user-service/
│   ├── src/
│   └── pom.xml
│
├── item-service/
│   ├── src/
│   └── pom.xml
│
├── ai-matching-service/
│   ├── src/
│   └── pom.xml
│
├── notification-service/
│   ├── src/
│   └── pom.xml
│
├── docs/
│   └── architecture/
│
├── .gitignore
├── README.md
└── LICENSE
```

Each backend service can contain its own controllers, services, repositories, models, configuration files, and tests. The exact package layout depends on the implementation.

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following tools before running the application:

- Java Development Kit (JDK) 21
- Maven
- Node.js and npm, if using the React frontend
- MySQL Server
- Git
- Postman
- An IDE such as Eclipse, Spring Tool Suite, or VS Code

### Step 1: Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd smart-item-recovery-portal
```

Replace the placeholder with the actual repository URL and use the correct root directory name.

### Step 2: Configure the Database

Create the required database in MySQL, for example:

```sql
CREATE DATABASE smart_item_recovery;
```

Configure the database URL, username, and password in the relevant service configuration files.

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/smart_item_recovery
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

The exact configuration depends on which service owns the database. Use environment variables or another secure configuration mechanism instead of committing credentials.

### Step 3: Build the Backend

From each Spring Boot service directory, run:

```bash
mvn clean install
```

To start an individual service:

```bash
mvn spring-boot:run
```

Start the services in the order required by their configuration, typically the Eureka Server first, followed by the business services and API Gateway.

### Step 4: Start the Frontend

If the React frontend is present:

```bash
cd frontend
npm install
npm start
```

The frontend startup command may differ depending on whether the project uses Create React App, Vite, or another setup.

### Step 5: Verify the Application

- Check the service startup logs.
- Confirm that services register with Eureka.
- Verify API Gateway routing.
- Test user and item endpoints.
- Test matching with sample lost and found descriptions.
- Confirm database connectivity and error handling.

**Note:** Exact ports, endpoints, environment variables, and startup commands should be updated to match the actual project configuration.

---

## 🧪 API Testing with Postman

Use Postman to validate the backend REST APIs.

Potential API operations include:

| Module | Example operation | Purpose |
|---|---|---|
| User Service | `POST /api/users/register` | Register a user |
| User Service | `POST /api/users/login` | Authenticate a user |
| Item Service | `POST /api/items/lost` | Report a lost item |
| Item Service | `POST /api/items/found` | Report a found item |
| Item Service | `GET /api/items` | Retrieve item records |
| AI Matching Service | `POST /api/matches` | Request potential matches |

These are **illustrative endpoint names**, not verified routes. Replace them with the actual controller mappings in your code.

For protected endpoints:

1. Open Postman and select the required HTTP method.
2. Enter the configured API Gateway URL and actual endpoint.
3. Select **Body → raw → JSON** for JSON requests.
4. Provide a valid request body.
5. Add the JWT in the Authorization tab using Bearer Token authentication, when required.
6. Send the request.
7. Check the HTTP status code and response body.

---

## 🔐 Security Considerations

- Protect private endpoints using Spring Security.
- Validate JWTs before granting access to protected resources.
- Apply role-based authorization where appropriate.
- Validate and sanitize incoming request data.
- Keep database credentials and signing secrets out of source control.
- Avoid exposing unnecessary personal information in API responses.
- Handle authentication failures and invalid requests consistently.

---

## 🧪 Testing Strategy

The following testing activities are recommended:

- **Unit Testing:** Test individual service methods and similarity calculations.
- **Integration Testing:** Verify interactions between application components.
- **API Testing:** Validate request handling, responses, authentication, and error conditions using Postman.
- **Matching Validation:** Test descriptions with different wording, spelling variations, and partial information.
- **Security Testing:** Verify that unauthorized users cannot access protected operations.
- **Regression Testing:** Ensure that new features do not break existing functionality.

---

## 🚀 Future Enhancements

- Image-assisted item matching using computer vision.
- Email or push notifications for potential matches.
- Advanced semantic similarity using sentence embeddings.
- Location-based search and filtering.
- Item image uploads and secure image storage.
- Administrative dashboards and analytics.
- Deployment using Docker and container orchestration.
- Automated testing and CI/CD using GitHub Actions.
- Multilingual descriptions and search.
- Improved matching evaluation using precision, recall, and user feedback.

These are possible extensions and should not be presented as completed functionality unless implemented.

---

## 🌍 Applications

The Smart Item Recovery Portal can be adapted for:

- Universities and colleges.
- Corporate offices and technology parks.
- Schools and educational campuses.
- Conferences and event venues.
- Libraries, laboratories, and shared facilities.
- Large organizations with centralized lost and found operations.

---

## 🎯 Project Objectives

- Reduce manual effort in identifying lost belongings.
- Improve the discovery of potentially matching items.
- Provide secure user and item management.
- Demonstrate SOA and microservices design principles.
- Support modular development, testing, and maintenance.
- Provide a foundation for scalable item recovery services.

---

## 📌 Project Status

**Academic Project — SOA Programming and Microservices**

This repository documents the Smart Item Recovery Portal and its proposed architecture. Feature availability depends on the current implementation.

---

## 👩‍💻 Contributors

- P. Kavya Sai
- K. N. C. Sphoorthy
- Dama Poojitha

---

## 📄 License
MIT

---

⭐ If you find this project interesting, consider starring the repository!

**Smart Item Recovery Portal — Making Lost Item Recovery Smarter with AI and Microservices.**
