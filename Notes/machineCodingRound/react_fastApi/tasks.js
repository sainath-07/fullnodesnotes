// Task data for the FastAPI practice sheet (source: roadmap.md)
window.SHEET = {"doneKey":"fastApiTaskDone"};

window.LEVELS = [
  {
    "name": "Level 1",
    "title": "Basic API development",
    "priority": "Beginner",
    "note": "",
    "outcome": "You should be comfortable creating APIs using FastAPI, Pydantic schemas, path parameters, query parameters and response models."
  },
  {
    "name": "Level 2",
    "title": "Pydantic validation and error handling",
    "priority": "Beginner–Intermediate",
    "note": "",
    "outcome": "You should understand how FastAPI validates incoming requests and returns predictable error responses.",
    "example": {
      "label": "Example response structure to practise",
      "code": "{\n  \"success\": true,\n  \"message\": \"Product created successfully\",\n  \"data\": {\n    \"id\": 101,\n    \"name\": \"Laptop\",\n    \"price\": 55000\n  }\n}"
    }
  },
  {
    "name": "Level 3",
    "title": "Database integration and schema design",
    "priority": "Intermediate",
    "note": "",
    "outcome": "You should be able to design database schemas and write APIs that interact with relational and NoSQL databases."
  },
  {
    "name": "Level 4",
    "title": "Authentication and authorization",
    "priority": "Intermediate",
    "note": "",
    "outcome": "Build a complete authentication system with protected endpoints."
  },
  {
    "name": "Level 5",
    "title": "Advanced backend API tasks",
    "priority": "Intermediate–Advanced",
    "note": "",
    "outcome": "Understand features needed in real-world backend applications beyond basic CRUD."
  },
  {
    "name": "Level 6",
    "title": "Real-world backend machine-coding tasks",
    "priority": "Advanced",
    "note": "These are particularly useful because they combine multiple backend concepts.",
    "outcome": ""
  },
  {
    "name": "Level 7",
    "title": "Testing, deployment and production readiness",
    "priority": "",
    "note": "These aren't additional standalone machine-coding tasks, but you should practise them across the previous projects.",
    "outcome": ""
  }
];

window.TASKS = [
  {
    "id": 1,
    "level": "Level 1",
    "title": "Create a basic REST API",
    "detail": {
      "label": "What to practise",
      "text": "GET, POST, PUT, PATCH, DELETE"
    }
  },
  {
    "id": 2,
    "level": "Level 1",
    "title": "CRUD API for Users",
    "detail": {
      "label": "What to practise",
      "text": "Create, read, update and delete users"
    }
  },
  {
    "id": 3,
    "level": "Level 1",
    "title": "CRUD API for Products",
    "detail": {
      "label": "What to practise",
      "text": "Product schema and response models"
    }
  },
  {
    "id": 4,
    "level": "Level 1",
    "title": "CRUD API for Categories",
    "detail": {
      "label": "What to practise",
      "text": "Category management"
    }
  },
  {
    "id": 5,
    "level": "Level 1",
    "title": "Search API",
    "detail": {
      "label": "What to practise",
      "text": "Search products by name"
    }
  },
  {
    "id": 6,
    "level": "Level 1",
    "title": "Filtering API",
    "detail": {
      "label": "What to practise",
      "text": "Filter by category, price and status"
    }
  },
  {
    "id": 7,
    "level": "Level 1",
    "title": "Sorting API",
    "detail": {
      "label": "What to practise",
      "text": "Sort by price, name and date"
    }
  },
  {
    "id": 8,
    "level": "Level 1",
    "title": "Pagination API",
    "detail": {
      "label": "What to practise",
      "text": "Implement skip/limit pagination"
    }
  },
  {
    "id": 9,
    "level": "Level 1",
    "title": "Dynamic path parameters",
    "detail": {
      "label": "What to practise",
      "text": "/products/{product_id}"
    }
  },
  {
    "id": 10,
    "level": "Level 1",
    "title": "Query parameter validation",
    "detail": {
      "label": "What to practise",
      "text": "Required, optional, min/max values"
    }
  },
  {
    "id": 11,
    "level": "Level 2",
    "title": "User registration validation",
    "detail": {
      "label": "What to practise",
      "text": "Name, email and password validation"
    }
  },
  {
    "id": 12,
    "level": "Level 2",
    "title": "Password confirmation",
    "detail": {
      "label": "What to practise",
      "text": "Validate password and confirm password"
    }
  },
  {
    "id": 13,
    "level": "Level 2",
    "title": "Nested request validation",
    "detail": {
      "label": "What to practise",
      "text": "User with address and contact details"
    }
  },
  {
    "id": 14,
    "level": "Level 2",
    "title": "Custom Pydantic validators",
    "detail": {
      "label": "What to practise",
      "text": "Field and model validators"
    }
  },
  {
    "id": 15,
    "level": "Level 2",
    "title": "Custom exception handling",
    "detail": {
      "label": "What to practise",
      "text": "Create reusable API exceptions"
    }
  },
  {
    "id": 16,
    "level": "Level 2",
    "title": "Global exception handler",
    "detail": {
      "label": "What to practise",
      "text": "Handle application-wide errors"
    }
  },
  {
    "id": 17,
    "level": "Level 2",
    "title": "Consistent API response format",
    "detail": {
      "label": "What to practise",
      "text": "Standard success and error responses"
    }
  },
  {
    "id": 18,
    "level": "Level 2",
    "title": "Request and response schema separation",
    "detail": {
      "label": "What to practise",
      "text": "Create, update and output schemas"
    }
  },
  {
    "id": 19,
    "level": "Level 3",
    "title": "Connect FastAPI with MongoDB",
    "detail": {
      "label": "What to practise",
      "text": "PyMongo or an appropriate async MongoDB driver"
    }
  },
  {
    "id": 20,
    "level": "Level 3",
    "title": "Connect FastAPI with PostgreSQL",
    "detail": {
      "label": "What to practise",
      "text": "SQLAlchemy"
    }
  },
  {
    "id": 21,
    "level": "Level 3",
    "title": "Create User collection/table",
    "detail": {
      "label": "What to practise",
      "text": "Database model design"
    }
  },
  {
    "id": 22,
    "level": "Level 3",
    "title": "Create Product collection/table",
    "detail": {
      "label": "What to practise",
      "text": "Product schema design"
    }
  },
  {
    "id": 23,
    "level": "Level 3",
    "title": "One-to-many relationship",
    "detail": {
      "label": "What to practise",
      "text": "User and Orders"
    }
  },
  {
    "id": 24,
    "level": "Level 3",
    "title": "Many-to-many relationship",
    "detail": {
      "label": "What to practise",
      "text": "Products and Categories"
    }
  },
  {
    "id": 25,
    "level": "Level 3",
    "title": "Embedded documents",
    "detail": {
      "label": "What to practise",
      "text": "User with address details in MongoDB"
    }
  },
  {
    "id": 26,
    "level": "Level 3",
    "title": "Separate collections",
    "detail": {
      "label": "What to practise",
      "text": "Product and Product Reviews"
    }
  },
  {
    "id": 27,
    "level": "Level 3",
    "title": "Aggregation API",
    "detail": {
      "label": "What to practise",
      "text": "Total sales, revenue and order counts"
    }
  },
  {
    "id": 28,
    "level": "Level 3",
    "title": "Database transactions",
    "detail": {
      "label": "What to practise",
      "text": "Multiple related database operations"
    }
  },
  {
    "id": 29,
    "level": "Level 3",
    "title": "Prevent duplicate records",
    "detail": {
      "label": "What to practise",
      "text": "Unique email and duplicate product checks"
    }
  },
  {
    "id": 30,
    "level": "Level 3",
    "title": "Database indexing",
    "detail": {
      "label": "What to practise",
      "text": "Index frequently queried fields"
    }
  },
  {
    "id": 31,
    "level": "Level 4",
    "title": "User registration API",
    "detail": {
      "label": "What to practise",
      "text": "Hash passwords using bcrypt or Argon2"
    }
  },
  {
    "id": 32,
    "level": "Level 4",
    "title": "Login API",
    "detail": {
      "label": "What to practise",
      "text": "Verify credentials"
    }
  },
  {
    "id": 33,
    "level": "Level 4",
    "title": "JWT access token",
    "detail": {
      "label": "What to practise",
      "text": "Generate and verify JWT"
    }
  },
  {
    "id": 34,
    "level": "Level 4",
    "title": "Refresh token API",
    "detail": {
      "label": "What to practise",
      "text": "Refresh expired access tokens"
    }
  },
  {
    "id": 35,
    "level": "Level 4",
    "title": "Protected routes",
    "detail": {
      "label": "What to practise",
      "text": "Authentication dependencies"
    }
  },
  {
    "id": 36,
    "level": "Level 4",
    "title": "Role-based access control",
    "detail": {
      "label": "What to practise",
      "text": "Admin, user and vendor roles"
    }
  },
  {
    "id": 37,
    "level": "Level 4",
    "title": "Forgot password API",
    "detail": {
      "label": "What to practise",
      "text": "Generate password-reset token"
    }
  },
  {
    "id": 38,
    "level": "Level 4",
    "title": "Change password API",
    "detail": {
      "label": "What to practise",
      "text": "Verify old password and update"
    }
  },
  {
    "id": 39,
    "level": "Level 5",
    "title": "File upload API",
    "detail": {
      "label": "What to practise",
      "text": "Upload images and documents"
    }
  },
  {
    "id": 40,
    "level": "Level 5",
    "title": "Multiple file upload",
    "detail": {
      "label": "What to practise",
      "text": "Upload multiple files in one request"
    }
  },
  {
    "id": 41,
    "level": "Level 5",
    "title": "File download API",
    "detail": {
      "label": "What to practise",
      "text": "Download files using API"
    }
  },
  {
    "id": 42,
    "level": "Level 5",
    "title": "Image validation",
    "detail": {
      "label": "What to practise",
      "text": "Validate file type and size"
    }
  },
  {
    "id": 43,
    "level": "Level 5",
    "title": "Rate limiter",
    "detail": {
      "label": "What to practise",
      "text": "Limit requests per user or IP"
    }
  },
  {
    "id": 44,
    "level": "Level 5",
    "title": "Background tasks",
    "detail": {
      "label": "What to practise",
      "text": "Send emails after registration"
    }
  },
  {
    "id": 45,
    "level": "Level 5",
    "title": "Email verification",
    "detail": {
      "label": "What to practise",
      "text": "Verify user email through token"
    }
  },
  {
    "id": 46,
    "level": "Level 5",
    "title": "Caching API",
    "detail": {
      "label": "What to practise",
      "text": "Cache frequently requested products"
    }
  },
  {
    "id": 47,
    "level": "Level 5",
    "title": "WebSocket chat API",
    "detail": {
      "label": "What to practise",
      "text": "Real-time messaging"
    }
  },
  {
    "id": 48,
    "level": "Level 5",
    "title": "Async API implementation",
    "detail": {
      "label": "What to practise",
      "text": "Async endpoints and non-blocking I/O"
    }
  },
  {
    "id": 49,
    "level": "Level 6",
    "title": "E-commerce API",
    "detail": {
      "label": "Requirements",
      "text": "Products, categories, cart and orders"
    }
  },
  {
    "id": 50,
    "level": "Level 6",
    "title": "Shopping cart API",
    "detail": {
      "label": "Requirements",
      "text": "Add, update and remove cart items"
    }
  },
  {
    "id": 51,
    "level": "Level 6",
    "title": "Order management API",
    "detail": {
      "label": "Requirements",
      "text": "Create, cancel and track orders"
    }
  },
  {
    "id": 52,
    "level": "Level 6",
    "title": "Food delivery API",
    "detail": {
      "label": "Requirements",
      "text": "Restaurants, food items and deliveries"
    }
  },
  {
    "id": 53,
    "level": "Level 6",
    "title": "Blog API",
    "detail": {
      "label": "Requirements",
      "text": "Posts, comments and nested replies"
    }
  },
  {
    "id": 54,
    "level": "Level 6",
    "title": "Notification API",
    "detail": {
      "label": "Requirements",
      "text": "Create and retrieve notifications"
    }
  },
  {
    "id": 55,
    "level": "Level 6",
    "title": "Inventory management API",
    "detail": {
      "label": "Requirements",
      "text": "Stock updates and stock validation"
    }
  },
  {
    "id": 56,
    "level": "Level 6",
    "title": "Booking API",
    "detail": {
      "label": "Requirements",
      "text": "Prevent double booking"
    }
  },
  {
    "id": 57,
    "level": "Level 6",
    "title": "Payment API",
    "detail": {
      "label": "Requirements",
      "text": "Payment initiation and webhook handling"
    }
  },
  {
    "id": 58,
    "level": "Level 6",
    "title": "Task management API",
    "detail": {
      "label": "Requirements",
      "text": "Tasks, priorities, status and assignments"
    }
  },
  {
    "id": 59,
    "level": "Level 6",
    "title": "URL shortener API",
    "detail": {
      "label": "Requirements",
      "text": "Generate short URLs and redirects"
    }
  },
  {
    "id": 60,
    "level": "Level 6",
    "title": "Social media API",
    "detail": {
      "label": "Requirements",
      "text": "Follow users, posts, likes and comments"
    }
  },
  {
    "id": 61,
    "level": "Level 7",
    "title": "Unit testing",
    "detail": {
      "label": "What to practise",
      "text": "pytest"
    }
  },
  {
    "id": 62,
    "level": "Level 7",
    "title": "API integration testing",
    "detail": {
      "label": "What to practise",
      "text": "FastAPI TestClient / HTTPX"
    }
  },
  {
    "id": 63,
    "level": "Level 7",
    "title": "Mock database dependencies",
    "detail": {
      "label": "What to practise",
      "text": "Dependency overrides"
    }
  },
  {
    "id": 64,
    "level": "Level 7",
    "title": "Environment configuration",
    "detail": {
      "label": "What to practise",
      "text": ".env and Pydantic Settings"
    }
  },
  {
    "id": 65,
    "level": "Level 7",
    "title": "Logging",
    "detail": {
      "label": "What to practise",
      "text": "Application and error logging"
    }
  },
  {
    "id": 66,
    "level": "Level 7",
    "title": "Dockerize FastAPI",
    "detail": {
      "label": "What to practise",
      "text": "Dockerfile and Docker Compose"
    }
  },
  {
    "id": 67,
    "level": "Level 7",
    "title": "API documentation",
    "detail": {
      "label": "What to practise",
      "text": "OpenAPI and Swagger"
    }
  },
  {
    "id": 68,
    "level": "Level 7",
    "title": "CORS configuration",
    "detail": {
      "label": "What to practise",
      "text": "Cross-origin requests"
    }
  },
  {
    "id": 69,
    "level": "Level 7",
    "title": "Database migrations",
    "detail": {
      "label": "What to practise",
      "text": "Alembic with SQLAlchemy"
    }
  },
  {
    "id": 70,
    "level": "Level 7",
    "title": "Deployment",
    "detail": {
      "label": "What to practise",
      "text": "Deploy FastAPI with a production ASGI server"
    }
  }
];

// Extra reference pages shown under "Guide" in the sidebar
window.GUIDES = [
  {
    "id": "order",
    "title": "Recommended practice order",
    "steps": [
      [
        "Week 1 – API fundamentals",
        "Tasks 1–10. Build CRUD APIs and practise validation."
      ],
      [
        "Week 2 – Pydantic and database",
        "Tasks 11–30. Focus on schema design, relationships and database queries."
      ],
      [
        "Week 3 – Authentication",
        "Tasks 31–38. Build a complete JWT authentication system."
      ],
      [
        "Week 4 – Advanced APIs",
        "Tasks 39–48. Practise uploads, rate limiting, caching and async."
      ],
      [
        "Week 5 – Real-world projects",
        "Tasks 49–60. Build complete backend applications."
      ],
      [
        "Week 6 – Testing and deployment",
        "Tasks 61–70. Test, Dockerize and deploy your APIs."
      ]
    ],
    "note": "Don't try to complete all 70 tasks randomly. Follow this order:"
  },
  {
    "id": "top15",
    "title": "15 tasks to prioritise for interviews",
    "list": [
      "User CRUD API with Pydantic validation.",
      "Product CRUD API with filtering, sorting and pagination.",
      "JWT authentication with access and refresh tokens.",
      "Role-based access control.",
      "Global exception handling.",
      "MongoDB integration and schema design.",
      "One-to-many and many-to-many relationships.",
      "File upload and download.",
      "Rate limiter.",
      "Background email notification.",
      "Async API with database integration.",
      "Shopping cart API.",
      "Order management API.",
      "Booking API with double-booking prevention.",
      "Payment API with webhook handling."
    ]
  },
  {
    "id": "practise",
    "title": "How to practise each task",
    "list": [
      "Why did you create this endpoint?",
      "Why did you choose this schema?",
      "How does the request flow through FastAPI?",
      "What happens internally?",
      "How do you handle invalid input?",
      "What happens if the database fails?",
      "How do you test the endpoint?",
      "How would you optimise it for production?"
    ],
    "note": "For every task, don't just make the API work. Make sure you can explain: One important recommendation: Since you already know Node.js and Express, compare FastAPI concepts with their Express equivalents. For example, FastAPI dependencies versus Express middleware, Pydantic versus Joi/Zod, and FastAPI response models versus Express response handling. This will help you transfer your backend knowledge instead of learning everything from scratch."
  },
  {
    "id": "roadmap",
    "title": "FastAPI roadmap (full document)",
    "url": "roadmap.html"
  }
];
