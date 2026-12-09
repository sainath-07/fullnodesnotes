Since you're currently working as a **React.js Developer** and have learned Django and Django REST Framework (DRF), I recommend preparing for backend machine-coding rounds that are relevant to Full Stack Developer / Python Full Stack Developer interviews.

Don't try to build too many projects. First, master the most commonly tested backend tasks.

One clarification: no task is guaranteed in every interview, but the following are strong priorities for Django + DRF preparation.

# **Level 1 – Must-practice Django + DRF tasks**



Highest priority



## **1. Build CRUD APIs using Django REST Framework**

TASK 01 · VERY HIGH PRIORITY

Build a **Student Management API**.

Requirements:

- Create a student.
- Get all students.
- Get a student by ID.
- Update student details.
- Delete a student.
- Implement serializers.
- Add field validation.
- Handle errors properly.

Expected endpoints:

| Method | Endpoint           | Purpose          |
| ------ | ------------------ | ---------------- |
| POST   | `/api/students/`   | Create student   |
| GET    | `/api/students/`   | Get all students |
| GET    | `/api/students/1/` | Get student      |
| PUT    | `/api/students/1/` | Update student   |
| PATCH  | `/api/students/1/` | Partial update   |
| DELETE | `/api/students/1/` | Delete student   |

**Interview follow-up questions:**

- What is the difference between PUT and PATCH?
- What is a serializer?
- What is the difference between `Serializer` and `ModelSerializer`?
- What happens inside `serializer.is_valid()`?
- What is the purpose of `serializer.save()`?

## **2. User Authentication using JWT**

TASK 02 · VERY HIGH PRIORITY

Build a complete authentication system.

Requirements:

- User registration.
- Password hashing.
- User login.
- JWT access token.
- JWT refresh token.
- Protected APIs.
- Logout / token blacklist.
- Role-based permissions (Admin/User).

Expected flow:

**User Login**

Validate username and password

Generate JWT access and refresh tokens

Send access token with API request

**JWT authentication + permission check**

**Interview follow-up questions:**

- Authentication vs authorization?
- What is JWT?
- Access token vs refresh token?
- What is the difference between authentication and permission classes in DRF?
- Why should we use a custom user model?

Use `djangorestframework-simplejwt` for JWT implementation.

## **3. Implement Custom Permissions**

TASK 03 · VERY HIGH PRIORITY

Build an API where different users have different permissions.

Example:

- Admin can view all users.
- Normal users can view only their own profile.
- Only the owner can update their profile.
- Only admin can delete users.

Practise:

- `IsAuthenticated`
- `IsAdminUser`
- `AllowAny`
- Custom permission classes.
- Object-level permissions.

**Interview follow-up:** What is the difference between authentication classes and permission classes? What is object-level permission?

## **4. Implement Pagination, Searching and Filtering**

TASK 04 · VERY HIGH PRIORITY

Build a Product Listing API.

Requirements:

- Pagination.
- Search products by name.
- Filter products by category.
- Filter by minimum and maximum price.
- Sort by price.
- Return total count and pagination details.

Example:

```
GET /api/products/?page=1&search=mobile&category=electronics&min_price=1000&max_price=50000&ordering=price
```

Practise:

- `PageNumberPagination`
- `LimitOffsetPagination`
- `SearchFilter`
- `OrderingFilter`
- `DjangoFilterBackend`

**Interview follow-up:** What is the difference between pagination types? How do you implement custom pagination?

## **5. Implement Custom Serializers and Validations**

TASK 05 · VERY HIGH PRIORITY

Build a registration API with custom validations.

Requirements:

- Validate email format.
- Check whether email already exists.
- Validate password length.
- Confirm password matches.
- Implement field-level validation.
- Implement object-level validation.

Example:

```
def validate_email(self, value):    if User.objects.filter(email=value).exists():        raise serializers.ValidationError(            "Email already exists"        )    return value
```

**Interview follow-up:**

- `validate()` vs `validate_email()`?
- What is `ValidationError`?
- What is `create()` and `update()` inside a serializer?
- Why do we need serializers when Django models already exist?

## **6. Implement Relationships Between Models**

TASK 06 · VERY HIGH PRIORITY

Build an E-commerce API with:

- User model.
- Category model.
- Product model.
- Order model.
- OrderItem model.

Requirements:

- One user can have multiple orders.
- One category can have multiple products.
- One order can contain multiple products.
- Fetch orders belonging to a user.
- Return nested product details inside orders.
- Practise nested serializers and `PrimaryKeyRelatedField`.

**Interview follow-up:**

- ForeignKey vs OneToOneField vs ManyToManyField?
- What is `related_name`?
- What are nested serializers?
- What is the difference between `select_related()` and `prefetch_related()`?

## **7. Implement Django ORM Queries**

TASK 07 · VERY HIGH PRIORITY

Practise writing queries without relying on raw SQL.

Requirements:

- Get all active users.
- Find products above a given price.
- Find products by category.
- Count total orders.
- Calculate total revenue.
- Find the highest-priced product.
- Group orders by status.
- Retrieve users who have placed orders.

Practise:

- `filter()`
- `exclude()`
- `get()`
- `Q()`
- `F()`
- `annotate()`
- `aggregate()`
- `values()`
- `values_list()`
- `select_related()`
- `prefetch_related()`

**Interview follow-up:** What is lazy evaluation in Django ORM? What is the N+1 query problem? How do you optimize database queries?

## **8. Implement Exception Handling and API Responses**

TASK 08 · HIGH PRIORITY

Build consistent API error handling.

Requirements:

- Handle serializer validation errors.
- Handle object-not-found errors.
- Handle permission errors.
- Handle authentication errors.
- Implement custom exception handling.
- Return consistent response structures.

Example:

```
{
  "success": false,
  "message": "Student not found",
  "data": null
}
```

Practise:

- `APIView`
- DRF exception handler.
- `APIException`
- `ValidationError`
- Appropriate HTTP status codes.

# **Level 2 – Next-priority tasks**

After completing Level 1

These are useful for more advanced backend interviews and real-world development.

| No. | Task                  | What to implement                                |
| --- | --------------------- | ------------------------------------------------ |
| 9   | File Upload API       | Upload profile pictures and product images       |
| 10  | Shopping Cart API     | Add, remove and update cart items                |
| 11  | Order Management      | Create orders, update status, order history      |
| 12  | Payment Integration   | Cashfree/Stripe payment and webhook verification |
| 13  | Email Integration     | Send registration and password-reset emails      |
| 14  | Password Reset API    | Reset token, expiry and validation               |
| 15  | Caching               | Django cache framework and Redis                 |
| 16  | Background Tasks      | Celery and Redis                                 |
| 17  | Database Transactions | `transaction.atomic()` and rollback              |
| 18  | API Testing           | Django TestCase, APITestCase and APIClient       |
| 19  | Throttling            | DRF throttling classes and custom throttling     |
| 20  | API Documentation     | Swagger/OpenAPI using drf-spectacular            |

# **Suggested 4-week practice schedule**

## **Django + DRF roadmap**

1. **Week 1 – DRF fundamentals**

   Tasks 1, 5 and 8.

   Focus: serializers, CRUD, validation and exception handling.
2. **Week 2 – Authentication and permissions**

   Tasks 2 and 3.

   Focus: JWT, custom permissions and protected APIs.
3. **Week 3 – Database and API functionality**

   Tasks 4, 6 and 7.

   Focus: filtering, relationships, ORM and query optimization.
4. **Week 4 – Advanced backend**

   Tasks 9–13 and 17–20.

   Focus: file uploads, payments, caching, transactions and testing.

# **Important Django + DRF interview theory**

Along with coding, prepare these concepts. Interviewers frequently ask candidates to explain them.

| Topic               | Important concepts                     |
| ------------------- | -------------------------------------- |
| Django architecture | MVT, request-response lifecycle        |
| DRF                 | APIView, GenericAPIView, ViewSets      |
| Serializers         | Serializer vs ModelSerializer          |
| Authentication      | Session vs Token vs JWT                |
| Permissions         | Built-in and custom permissions        |
| ORM                 | QuerySets, lazy evaluation, N+1        |
| Optimization        | select_related vs prefetch_related     |
| Middleware          | Request and response middleware        |
| Database            | Migrations, indexes, transactions      |
| Deployment          | Gunicorn, Nginx, environment variables |

# **My recommendation for your career preparation**

Since you already work with React, your goal should be to demonstrate that you can independently build and connect a backend to your React frontend.

I would prioritize your preparation like this:

| Skill               | Priority  |
| ------------------- | --------- |
| JavaScript          | Very high |
| React.js            | Very high |
| Python fundamentals | High      |
| Django + DRF        | High      |
| SQL / PostgreSQL    | High      |
| DSA                 | High      |
| System design       | Medium    |

**Will practising these tasks help you clear interviews?**

Yes, it will significantly improve your practical backend preparation. But don't just memorize the code. You should be able to build each API from scratch, explain why you chose a particular DRF class, debug errors and discuss security and performance.

## **Let's start with Task 1**

Your first assignment:

**Build a Student Management REST API using Django REST Framework.**

Try implementing it with:

- Model
- Serializer
- API views
- URL routing
- CRUD operations
- Validation
- Proper HTTP status codes

Once you share your implementation, I'll review it as an interviewer, identify mistakes, ask follow-up questions and assess your backend knowledge.

My recommendation is to complete Level 1 before spending much time on Celery, Redis or advanced Django topics.