Yes. Let's remove all generic React machine coding tasks like debounce, OTP, carousel, Kanban, Tic Tac Toe, etc.

Below is the **pure Next.js machine coding checklist**. These tasks specifically test Next.js features and architecture, which are important for interviews.

# **Next.js – Important Machine Coding Tasks**

## **Level 1: App Router and Routing**

Must practice

| #  | Task                                   | Next.js concept        |
| -- | -------------------------------------- | ---------------------- |
| 1  | Create multi-page application          | App Router             |
| 2  | Create nested layouts                  | Layouts                |
| 3  | Dynamic product details page           | Dynamic routes         |
| 4  | Build dashboard with shared layout     | Nested layouts         |
| 5  | Create custom 404 page                 | not-found.js           |
| 6  | Create loading page                    | loading.js             |
| 7  | Create error handling page             | error.js               |
| 8  | Build breadcrumb navigation            | usePathname, useParams |
| 9  | Create parallel dashboard routes       | Parallel routes        |
| 10 | Create modal using intercepting routes | Intercepting routes    |

## **Level 2: Server Components and Client Components**

Must practice

| #  | Task                                                | Next.js concept            |
| -- | --------------------------------------------------- | -------------------------- |
| 11 | Fetch API data using Server Component               | Server Components          |
| 12 | Fetch API data using Client Component               | Client Components          |
| 13 | Build Server Component with Client Component        | Component composition      |
| 14 | Create interactive dashboard                        | Server + Client Components |
| 15 | Share server-fetched data with Client Components    | Props and serialization    |
| 16 | Build a page with multiple independent API requests | Parallel data fetching     |
| 17 | Build dependent API requests                        | Sequential data fetching   |
| 18 | Build streaming page with Suspense                  | Streaming                  |
| 19 | Build loading UI for individual sections            | Suspense boundaries        |

## **Level 3: Data Fetching and URL Management**

Must practice

| #  | Task                                                     | Next.js concept            |
| -- | -------------------------------------------------------- | -------------------------- |
| 20 | Server-side search                                       | searchParams               |
| 21 | URL-based filtering                                      | Search Params              |
| 22 | Server-side pagination                                   | searchParams               |
| 23 | Dynamic product listing                                  | Server-side fetching       |
| 24 | Build product search with URL synchronization            | useSearchParams            |
| 25 | Create pagination with browser navigation                | useRouter                  |
| 26 | Build product filtering without unnecessary page reloads | Client navigation          |
| 27 | Implement load more with server pagination               | Server + Client Components |

## **Level 4: Server Actions and Route Handlers**

Must practice

| #  | Task                                   | Next.js concept          |
| -- | -------------------------------------- | ------------------------ |
| 28 | Create POST API                        | Route Handlers           |
| 29 | Create PUT/PATCH API                   | Route Handlers           |
| 30 | Create DELETE API                      | Route Handlers           |
| 31 | Build complete CRUD application        | Route Handlers + MongoDB |
| 32 | Build form submission                  | Server Actions           |
| 33 | Build form with server-side validation | Server Actions + Zod     |
| 34 | Build optimistic form submission       | useOptimistic            |
| 35 | Build form with pending state          | useActionState           |
| 36 | Revalidate data after mutations        | revalidatePath           |
| 37 | Revalidate cached data using tags      | revalidateTag            |

## **Level 5: Authentication and Authorization**

Must practice

| #  | Task                                       | Next.js concept            |
| -- | ------------------------------------------ | -------------------------- |
| 38 | User registration and login                | Authentication             |
| 39 | Protect dashboard routes                   | Proxy / server-side checks |
| 40 | Build role-based dashboard                 | Authorization              |
| 41 | Implement HTTP-only cookie authentication  | Cookies                    |
| 42 | Implement logout                           | Cookie management          |
| 43 | Build refresh token mechanism              | Authentication             |
| 44 | Implement server-side session verification | Server Components          |

## **Level 6: Caching and Performance**

Important

| #  | Task                             | Next.js concept   |
| -- | -------------------------------- | ----------------- |
| 45 | Build cached product listing     | Data Cache        |
| 46 | Implement product revalidation   | revalidatePath    |
| 47 | Implement tag-based revalidation | revalidateTag     |
| 48 | Build static product pages       | Static rendering  |
| 49 | Build dynamic product pages      | Dynamic rendering |
| 50 | Lazy-load components             | next/dynamic      |
| 51 | Optimize product images          | next/image        |
| 52 | Implement streaming UI           | Suspense          |
| 53 | Implement dynamic metadata       | generateMetadata  |

# **My top 15 recommendations**

If your preparation time is limited, prioritize these tasks.

| Priority | Task                                      | Importance |
| -------- | ----------------------------------------- | ---------- |
| 1        | Server vs Client Component implementation | Very high  |
| 2        | Server-side data fetching                 | Very high  |
| 3        | Dynamic routing                           | Very high  |
| 4        | Search using URL parameters               | Very high  |
| 5        | Server-side pagination                    | Very high  |
| 6        | Route Handlers CRUD                       | Very high  |
| 7        | Server Actions                            | Very high  |
| 8        | Authentication and protected routes       | Very high  |
| 9        | Role-based authorization                  | High       |
| 10       | Loading and error handling                | High       |
| 11       | Parallel and sequential data fetching     | High       |
| 12       | Suspense and streaming                    | High       |
| 13       | Caching and revalidation                  | High       |
| 14       | Intercepting routes and modal             | Medium     |
| 15       | Dynamic metadata and SEO                  | Medium     |

## **How I recommend you prepare**

- **Week 1:** Levels 1 and 2.
- **Week 2:** Levels 3 and 4.
- **Week 3:** Levels 5 and 6.
- **Week 4:** Build one complete Next.js application combining these concepts.

**Important:** You don't need to practice all 53 tasks as separate projects. Some can be combined into a single application.

For your MERN + Next.js Full Stack Developer interviews, make sure you can independently build a CRUD application, authentication system, and server-rendered product listing using the App Router.