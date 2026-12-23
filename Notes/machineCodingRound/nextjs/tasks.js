// Task data for the Next.js machine coding practice sheet (source: roadMap.md)
window.LEVELS = [
  {
    "name": "Level 1",
    "title": "App Router and Routing",
    "priority": "Must practice"
  },
  {
    "name": "Level 2",
    "title": "Server Components and Client Components",
    "priority": "Must practice"
  },
  {
    "name": "Level 3",
    "title": "Data Fetching and URL Management",
    "priority": "Must practice"
  },
  {
    "name": "Level 4",
    "title": "Server Actions and Route Handlers",
    "priority": "Must practice"
  },
  {
    "name": "Level 5",
    "title": "Authentication and Authorization",
    "priority": "Must practice"
  },
  {
    "name": "Level 6",
    "title": "Caching and Performance",
    "priority": "Important"
  }
];

window.TASKS = [
  {
    "id": 1,
    "level": "Level 1",
    "title": "Create multi-page application",
    "concepts": "App Router"
  },
  {
    "id": 2,
    "level": "Level 1",
    "title": "Create nested layouts",
    "concepts": "Layouts"
  },
  {
    "id": 3,
    "level": "Level 1",
    "title": "Dynamic product details page",
    "concepts": "Dynamic routes"
  },
  {
    "id": 4,
    "level": "Level 1",
    "title": "Build dashboard with shared layout",
    "concepts": "Nested layouts"
  },
  {
    "id": 5,
    "level": "Level 1",
    "title": "Create custom 404 page",
    "concepts": "not-found.js"
  },
  {
    "id": 6,
    "level": "Level 1",
    "title": "Create loading page",
    "concepts": "loading.js"
  },
  {
    "id": 7,
    "level": "Level 1",
    "title": "Create error handling page",
    "concepts": "error.js"
  },
  {
    "id": 8,
    "level": "Level 1",
    "title": "Build breadcrumb navigation",
    "concepts": "usePathname, useParams"
  },
  {
    "id": 9,
    "level": "Level 1",
    "title": "Create parallel dashboard routes",
    "concepts": "Parallel routes"
  },
  {
    "id": 10,
    "level": "Level 1",
    "title": "Create modal using intercepting routes",
    "concepts": "Intercepting routes"
  },
  {
    "id": 11,
    "level": "Level 2",
    "title": "Fetch API data using Server Component",
    "concepts": "Server Components"
  },
  {
    "id": 12,
    "level": "Level 2",
    "title": "Fetch API data using Client Component",
    "concepts": "Client Components"
  },
  {
    "id": 13,
    "level": "Level 2",
    "title": "Build Server Component with Client Component",
    "concepts": "Component composition"
  },
  {
    "id": 14,
    "level": "Level 2",
    "title": "Create interactive dashboard",
    "concepts": "Server + Client Components"
  },
  {
    "id": 15,
    "level": "Level 2",
    "title": "Share server-fetched data with Client Components",
    "concepts": "Props and serialization"
  },
  {
    "id": 16,
    "level": "Level 2",
    "title": "Build a page with multiple independent API requests",
    "concepts": "Parallel data fetching"
  },
  {
    "id": 17,
    "level": "Level 2",
    "title": "Build dependent API requests",
    "concepts": "Sequential data fetching"
  },
  {
    "id": 18,
    "level": "Level 2",
    "title": "Build streaming page with Suspense",
    "concepts": "Streaming"
  },
  {
    "id": 19,
    "level": "Level 2",
    "title": "Build loading UI for individual sections",
    "concepts": "Suspense boundaries"
  },
  {
    "id": 20,
    "level": "Level 3",
    "title": "Server-side search",
    "concepts": "searchParams"
  },
  {
    "id": 21,
    "level": "Level 3",
    "title": "URL-based filtering",
    "concepts": "Search Params"
  },
  {
    "id": 22,
    "level": "Level 3",
    "title": "Server-side pagination",
    "concepts": "searchParams"
  },
  {
    "id": 23,
    "level": "Level 3",
    "title": "Dynamic product listing",
    "concepts": "Server-side fetching"
  },
  {
    "id": 24,
    "level": "Level 3",
    "title": "Build product search with URL synchronization",
    "concepts": "useSearchParams"
  },
  {
    "id": 25,
    "level": "Level 3",
    "title": "Create pagination with browser navigation",
    "concepts": "useRouter"
  },
  {
    "id": 26,
    "level": "Level 3",
    "title": "Build product filtering without unnecessary page reloads",
    "concepts": "Client navigation"
  },
  {
    "id": 27,
    "level": "Level 3",
    "title": "Implement load more with server pagination",
    "concepts": "Server + Client Components"
  },
  {
    "id": 28,
    "level": "Level 4",
    "title": "Create POST API",
    "concepts": "Route Handlers"
  },
  {
    "id": 29,
    "level": "Level 4",
    "title": "Create PUT/PATCH API",
    "concepts": "Route Handlers"
  },
  {
    "id": 30,
    "level": "Level 4",
    "title": "Create DELETE API",
    "concepts": "Route Handlers"
  },
  {
    "id": 31,
    "level": "Level 4",
    "title": "Build complete CRUD application",
    "concepts": "Route Handlers + MongoDB"
  },
  {
    "id": 32,
    "level": "Level 4",
    "title": "Build form submission",
    "concepts": "Server Actions"
  },
  {
    "id": 33,
    "level": "Level 4",
    "title": "Build form with server-side validation",
    "concepts": "Server Actions + Zod"
  },
  {
    "id": 34,
    "level": "Level 4",
    "title": "Build optimistic form submission",
    "concepts": "useOptimistic"
  },
  {
    "id": 35,
    "level": "Level 4",
    "title": "Build form with pending state",
    "concepts": "useActionState"
  },
  {
    "id": 36,
    "level": "Level 4",
    "title": "Revalidate data after mutations",
    "concepts": "revalidatePath"
  },
  {
    "id": 37,
    "level": "Level 4",
    "title": "Revalidate cached data using tags",
    "concepts": "revalidateTag"
  },
  {
    "id": 38,
    "level": "Level 5",
    "title": "User registration and login",
    "concepts": "Authentication"
  },
  {
    "id": 39,
    "level": "Level 5",
    "title": "Protect dashboard routes",
    "concepts": "Proxy / server-side checks"
  },
  {
    "id": 40,
    "level": "Level 5",
    "title": "Build role-based dashboard",
    "concepts": "Authorization"
  },
  {
    "id": 41,
    "level": "Level 5",
    "title": "Implement HTTP-only cookie authentication",
    "concepts": "Cookies"
  },
  {
    "id": 42,
    "level": "Level 5",
    "title": "Implement logout",
    "concepts": "Cookie management"
  },
  {
    "id": 43,
    "level": "Level 5",
    "title": "Build refresh token mechanism",
    "concepts": "Authentication"
  },
  {
    "id": 44,
    "level": "Level 5",
    "title": "Implement server-side session verification",
    "concepts": "Server Components"
  },
  {
    "id": 45,
    "level": "Level 6",
    "title": "Build cached product listing",
    "concepts": "Data Cache"
  },
  {
    "id": 46,
    "level": "Level 6",
    "title": "Implement product revalidation",
    "concepts": "revalidatePath"
  },
  {
    "id": 47,
    "level": "Level 6",
    "title": "Implement tag-based revalidation",
    "concepts": "revalidateTag"
  },
  {
    "id": 48,
    "level": "Level 6",
    "title": "Build static product pages",
    "concepts": "Static rendering"
  },
  {
    "id": 49,
    "level": "Level 6",
    "title": "Build dynamic product pages",
    "concepts": "Dynamic rendering"
  },
  {
    "id": 50,
    "level": "Level 6",
    "title": "Lazy-load components",
    "concepts": "next/dynamic"
  },
  {
    "id": 51,
    "level": "Level 6",
    "title": "Optimize product images",
    "concepts": "next/image"
  },
  {
    "id": 52,
    "level": "Level 6",
    "title": "Implement streaming UI",
    "concepts": "Suspense"
  },
  {
    "id": 53,
    "level": "Level 6",
    "title": "Implement dynamic metadata",
    "concepts": "generateMetadata"
  }
];

// Extra reference pages shown under "Guide" in the sidebar
window.GUIDES = [
  {
    "id": "top15",
    "title": "Top 15 recommendations",
    "table": {
      "head": [
        "Priority",
        "Task",
        "Importance"
      ],
      "rows": [
        [
          "1",
          "Server vs Client Component implementation",
          "Very high"
        ],
        [
          "2",
          "Server-side data fetching",
          "Very high"
        ],
        [
          "3",
          "Dynamic routing",
          "Very high"
        ],
        [
          "4",
          "Search using URL parameters",
          "Very high"
        ],
        [
          "5",
          "Server-side pagination",
          "Very high"
        ],
        [
          "6",
          "Route Handlers CRUD",
          "Very high"
        ],
        [
          "7",
          "Server Actions",
          "Very high"
        ],
        [
          "8",
          "Authentication and protected routes",
          "Very high"
        ],
        [
          "9",
          "Role-based authorization",
          "High"
        ],
        [
          "10",
          "Loading and error handling",
          "High"
        ],
        [
          "11",
          "Parallel and sequential data fetching",
          "High"
        ],
        [
          "12",
          "Suspense and streaming",
          "High"
        ],
        [
          "13",
          "Caching and revalidation",
          "High"
        ],
        [
          "14",
          "Intercepting routes and modal",
          "Medium"
        ],
        [
          "15",
          "Dynamic metadata and SEO",
          "Medium"
        ]
      ]
    }
  },
  {
    "id": "prepare",
    "title": "How to prepare",
    "steps": [
      [
        "Week 1",
        "Levels 1 and 2."
      ],
      [
        "Week 2",
        "Levels 3 and 4."
      ],
      [
        "Week 3",
        "Levels 5 and 6."
      ],
      [
        "Week 4",
        "Build one complete Next.js application combining these concepts."
      ]
    ],
    "note": "Important: You don't need to practice all 53 tasks as separate projects. Some can be combined into a single application. For your MERN + Next.js Full Stack Developer interviews, make sure you can independently build a CRUD application, authentication system, and server-rendered product listing using the App Router."
  },
  {
    "id": "roadmap",
    "title": "Next.js Roadmap (full document)",
    "url": "roadmap.html"
  }
];
