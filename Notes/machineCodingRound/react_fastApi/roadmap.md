Absolutely. Since you already have experience with **Node.js, Express.js, MongoDB and REST APIs**, I recommend practising FastAPI tasks that help you understand how to build production-ready backend applications in Python.

For interviews, don't focus only on writing CRUD APIs. You should also practise authentication, database relationships, pagination, caching, background jobs, error handling, concurrency and API security.

Below is a structured **FastAPI machine-coding and backend practice roadmap**.

# **FastAPI – 60 practical tasks to practise**

## **Level 1: Basic API development**



Beginner

&#x20;Tasks 1–10



| #  | Task                       | What to practise                      |
| -- | -------------------------- | ------------------------------------- |
| 1  | Create a basic REST API    | GET, POST, PUT, PATCH, DELETE         |
| 2  | CRUD API for Users         | Create, read, update and delete users |
| 3  | CRUD API for Products      | Product schema and response models    |
| 4  | CRUD API for Categories    | Category management                   |
| 5  | Search API                 | Search products by name               |
| 6  | Filtering API              | Filter by category, price and status  |
| 7  | Sorting API                | Sort by price, name and date          |
| 8  | Pagination API             | Implement skip/limit pagination       |
| 9  | Dynamic path parameters    | `/products/{product_id}`              |
| 10 | Query parameter validation | Required, optional, min/max values    |

**Expected outcome:** You should be comfortable creating APIs using FastAPI, Pydantic schemas, path parameters, query parameters and response models.

## **Level 2: Pydantic validation and error handling**



Beginner–Intermediate

&#x20;Tasks 11–18



| #  | Task                                   | What to practise                       |
| -- | -------------------------------------- | -------------------------------------- |
| 11 | User registration validation           | Name, email and password validation    |
| 12 | Password confirmation                  | Validate password and confirm password |
| 13 | Nested request validation              | User with address and contact details  |
| 14 | Custom Pydantic validators             | Field and model validators             |
| 15 | Custom exception handling              | Create reusable API exceptions         |
| 16 | Global exception handler               | Handle application-wide errors         |
| 17 | Consistent API response format         | Standard success and error responses   |
| 18 | Request and response schema separation | Create, update and output schemas      |

Example response structure to practise:

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 101,
    "name": "Laptop",
    "price": 55000
  }
}
```

**Expected outcome:** You should understand how FastAPI validates incoming requests and returns predictable error responses.

## **Level 3: Database integration and schema design**



Intermediate

&#x20;Tasks 19–30



| #  | Task                            | What to practise                               |
| -- | ------------------------------- | ---------------------------------------------- |
| 19 | Connect FastAPI with MongoDB    | PyMongo or an appropriate async MongoDB driver |
| 20 | Connect FastAPI with PostgreSQL | SQLAlchemy                                     |
| 21 | Create User collection/table    | Database model design                          |
| 22 | Create Product collection/table | Product schema design                          |
| 23 | One-to-many relationship        | User and Orders                                |
| 24 | Many-to-many relationship       | Products and Categories                        |
| 25 | Embedded documents              | User with address details in MongoDB           |
| 26 | Separate collections            | Product and Product Reviews                    |
| 27 | Aggregation API                 | Total sales, revenue and order counts          |
| 28 | Database transactions           | Multiple related database operations           |
| 29 | Prevent duplicate records       | Unique email and duplicate product checks      |
| 30 | Database indexing               | Index frequently queried fields                |

**Expected outcome:** You should be able to design database schemas and write APIs that interact with relational and NoSQL databases.

## **Level 4: Authentication and authorization**



Intermediate

&#x20;Tasks 31–38



[Access and Refresh Tokens in Token-Based Authentication - DEV Community](https://images.openai.com/static-rsc-4/I6bFs00mGhqd7R3QCsuOWxNUNc4QI3T94nMMxK-iAoa1BdBHfqWDVcFDoQF-Y2Aa6RbDJ9ummkHRpGw3PMRZwuLpbxUN806pjCsEHx5rNi2eQks2Ou8S6i7yA3CZEIQod0O_6wtTQBTypD2BkI3rVcxzD9eXMzIe3Glg-jsda0c?purpose=inline)

[dev.to](https://dev.to/khaledsaeed18/access-and-refresh-tokens-in-token-based-authentication-2a9o?utm_source=chatgpt.com)

| #  | Task                      | What to practise                      |
| -- | ------------------------- | ------------------------------------- |
| 31 | User registration API     | Hash passwords using bcrypt or Argon2 |
| 32 | Login API                 | Verify credentials                    |
| 33 | JWT access token          | Generate and verify JWT               |
| 34 | Refresh token API         | Refresh expired access tokens         |
| 35 | Protected routes          | Authentication dependencies           |
| 36 | Role-based access control | Admin, user and vendor roles          |
| 37 | Forgot password API       | Generate password-reset token         |
| 38 | Change password API       | Verify old password and update        |

**Expected outcome:** Build a complete authentication system with protected endpoints.

## **Level 5: Advanced backend API tasks**



Intermediate–Advanced

&#x20;Tasks 39–48



| #  | Task                     | What to practise                     |
| -- | ------------------------ | ------------------------------------ |
| 39 | File upload API          | Upload images and documents          |
| 40 | Multiple file upload     | Upload multiple files in one request |
| 41 | File download API        | Download files using API             |
| 42 | Image validation         | Validate file type and size          |
| 43 | Rate limiter             | Limit requests per user or IP        |
| 44 | Background tasks         | Send emails after registration       |
| 45 | Email verification       | Verify user email through token      |
| 46 | Caching API              | Cache frequently requested products  |
| 47 | WebSocket chat API       | Real-time messaging                  |
| 48 | Async API implementation | Async endpoints and non-blocking I/O |

**Expected outcome:** Understand features needed in real-world backend applications beyond basic CRUD.

## **Level 6: Real-world backend machine-coding tasks**



Advanced

&#x20;Tasks 49–60



These are particularly useful because they combine multiple backend concepts.

| #  | Task                     | Requirements                              |
| -- | ------------------------ | ----------------------------------------- |
| 49 | E-commerce API           | Products, categories, cart and orders     |
| 50 | Shopping cart API        | Add, update and remove cart items         |
| 51 | Order management API     | Create, cancel and track orders           |
| 52 | Food delivery API        | Restaurants, food items and deliveries    |
| 53 | Blog API                 | Posts, comments and nested replies        |
| 54 | Notification API         | Create and retrieve notifications         |
| 55 | Inventory management API | Stock updates and stock validation        |
| 56 | Booking API              | Prevent double booking                    |
| 57 | Payment API              | Payment initiation and webhook handling   |
| 58 | Task management API      | Tasks, priorities, status and assignments |
| 59 | URL shortener API        | Generate short URLs and redirects         |
| 60 | Social media API         | Follow users, posts, likes and comments   |

# **Level 7: Testing, deployment and production readiness**

These aren't additional standalone machine-coding tasks, but you should practise them across the previous projects.

| #  | Task                       | What to practise                             |
| -- | -------------------------- | -------------------------------------------- |
| 61 | Unit testing               | pytest                                       |
| 62 | API integration testing    | FastAPI TestClient / HTTPX                   |
| 63 | Mock database dependencies | Dependency overrides                         |
| 64 | Environment configuration  | `.env` and Pydantic Settings                 |
| 65 | Logging                    | Application and error logging                |
| 66 | Dockerize FastAPI          | Dockerfile and Docker Compose                |
| 67 | API documentation          | OpenAPI and Swagger                          |
| 68 | CORS configuration         | Cross-origin requests                        |
| 69 | Database migrations        | Alembic with SQLAlchemy                      |
| 70 | Deployment                 | Deploy FastAPI with a production ASGI server |

# **My recommended practice order**

Don't try to complete all 70 tasks randomly. Follow this order:

## **Practice roadmap**

1. **Week 1 – API fundamentals**

   Tasks 1–10. Build CRUD APIs and practise validation.
2. **Week 2 – Pydantic and database**

   Tasks 11–30. Focus on schema design, relationships and database queries.
3. **Week 3 – Authentication**

   Tasks 31–38. Build a complete JWT authentication system.
4. **Week 4 – Advanced APIs**

   Tasks 39–48. Practise uploads, rate limiting, caching and async.
5. **Week 5 – Real-world projects**

   Tasks 49–60. Build complete backend applications.
6. **Week 6 – Testing and deployment**

   Tasks 61–70. Test, Dockerize and deploy your APIs.

# **15 tasks I would prioritise for interviews**

If you have limited preparation time, start with these:

1. User CRUD API with Pydantic validation.
2. Product CRUD API with filtering, sorting and pagination.
3. JWT authentication with access and refresh tokens.
4. Role-based access control.
5. Global exception handling.
6. MongoDB integration and schema design.
7. One-to-many and many-to-many relationships.
8. File upload and download.
9. Rate limiter.
10. Background email notification.
11. Async API with database integration.
12. Shopping cart API.
13. Order management API.
14. Booking API with double-booking prevention.
15. Payment API with webhook handling.

## **How to practise each task**

For every task, don't just make the API work. Make sure you can explain:

- Why did you create this endpoint?
- Why did you choose this schema?
- How does the request flow through FastAPI?
- What happens internally?
- How do you handle invalid input?
- What happens if the database fails?
- How do you test the endpoint?
- How would you optimise it for production?

**One important recommendation:** Since you already know Node.js and Express, compare FastAPI concepts with their Express equivalents. For example, FastAPI dependencies versus Express middleware, Pydantic versus Joi/Zod, and FastAPI response models versus Express response handling. This will help you transfer your backend knowledge instead of learning everything from scratch.