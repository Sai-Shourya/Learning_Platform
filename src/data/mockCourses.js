import { COURSE_THUMBNAILS } from '../utils/thumbnails';

export const COURSE_CATEGORIES = [
  'Programming',
  'Web Development',
  'Data Science',
  'Database',
  'Artificial Intelligence',
  'Other',
];

export const DIFFICULTY_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const INITIAL_COURSES = [
  {
    id: 'course-react',
    title: 'Complete React Development',
    description:
      'Master modern React 18+ from hooks, context, and component composition to routing, performance optimization, and real-world SaaS UI patterns.',
    thumbnail: COURSE_THUMBNAILS.react,
    category: 'Web Development',
    difficulty: 'Intermediate',
    tags: ['React', 'Hooks', 'Frontend', 'UI Architecture'],
    teacherId: 'teacher-1',
    teacherName: 'Prof. Elena Vance',
    teacherAvatarColor: '#0FAF9A',
    baseEnrolmentCount: 1284,
    createdAt: '2026-01-10',
    rating: 4.9,
    lessons: [
      {
        id: 'react-l1',
        order: 1,
        title: 'Thinking in React & Component Architecture',
        description:
          'Learn how to break complex SaaS interfaces into clean, reusable, and composable React components.',
        duration: '14 min',
        videoUrl: 'https://learnspace.example/videos/react-1',
        content: `## Designing Modular Interfaces

Great React applications start before you write your first line of JSX. When looking at a complex dashboard, identify distinct UI responsibilities:

- **Layout shells** that frame sidebars and top navigation
- **Presentational components** such as badges, progress bars, and stat cards
- **Stateful containers** that coordinate filters, forms, and user actions

### Key Principles
1. Keep components focused on a single responsibility.
2. Lift shared state only as high as needed.
3. Prefer explicit props over deeply coupled global assumptions.

Explore the interactive component tree pattern in [React Docs](https://react.dev) to reinforce how data flows strictly top-down.`,
      },
      {
        id: 'react-l2',
        order: 2,
        title: 'Mastering useState, useEffect & Custom Hooks',
        description:
          'Build predictable stateful logic and extract reusable hooks for persistence, debouncing, and form state.',
        duration: '22 min',
        videoUrl: 'https://learnspace.example/videos/react-2',
        content: `## Stateful Logic & Custom Hooks

Hooks let you attach reusable behaviour to functional components without class hierarchies.

### When to Extract a Custom Hook
- Two or more components share the same stateful workflow
- You want to isolate \`localStorage\` synchronization from UI markup
- Side effects require clean teardown logic

1. Prefix custom hooks with \`use\` so React enforces hook rules.
2. Keep dependency arrays accurate and minimal.
3. Return a clear, stable API object or tuple.`,
      },
      {
        id: 'react-l3',
        order: 3,
        title: 'Context API & Scalable State Management',
        description:
          'Share authentication, notifications, and course progress cleanly across nested routes without prop drilling.',
        duration: '19 min',
        videoUrl: 'https://learnspace.example/videos/react-3',
        content: `## Sharing State Cleanly

The React Context API shines when multiple distant screens depend on the same source of truth—such as the logged-in user, enrolment records, or toast notifications.

- Separate **AuthContext** from **DomainContext** so unrelated updates stay isolated.
- Memoize derived values when passing them down to large component trees.
- Design your context methods so swapping mock storage for GraphQL later requires zero UI rewrites.`,
      },
      {
        id: 'react-l4',
        order: 4,
        title: 'Client-Side Routing with React Router',
        description:
          'Implement nested layouts, dynamic route parameters, protected dashboards, and smooth navigation transitions.',
        duration: '18 min',
        videoUrl: 'https://learnspace.example/videos/react-4',
        content: `## Multi-Role Routing Patterns

In an LMS, students and teachers experience tailored navigation shells while sharing core components.

1. Use layout routes with \`<Outlet />\` for persistent sidebars and top bars.
2. Read URL parameters like \`:courseId\` and \`:lessonId\` via \`useParams()\`.
3. Provide graceful fallback states when an item is not found.`,
      },
      {
        id: 'react-l5',
        order: 5,
        title: 'Building Accessible Modals, Forms & Data Visualizations',
        description:
          'Combine Tailwind CSS, Lucide icons, and Recharts to craft responsive, production-ready dashboards.',
        duration: '24 min',
        videoUrl: 'https://learnspace.example/videos/react-5',
        content: `## Polishing the Production Experience

Users judge software quality within seconds by its spacing, feedback, and responsiveness.

- Validate required inputs inline with clear error messages.
- Show immediate toast feedback after mutations.
- Confirm destructive actions like deleting a lesson using an accessible modal dialog.`,
      },
    ],
  },
  {
    id: 'course-python',
    title: 'Python Programming Fundamentals',
    description:
      'Build a rock-solid foundation in Python 3: clean syntax, data structures, file I/O, object-oriented design, and practical automation scripts.',
    thumbnail: COURSE_THUMBNAILS.python,
    category: 'Programming',
    difficulty: 'Beginner',
    tags: ['Python', 'Automation', 'OOP', 'Fundamentals'],
    teacherId: 'teacher-2',
    teacherName: 'Dr. Marcus Chen',
    teacherAvatarColor: '#29B6D1',
    baseEnrolmentCount: 2150,
    createdAt: '2026-01-18',
    rating: 4.8,
    lessons: [
      {
        id: 'py-l1',
        order: 1,
        title: 'Variables, Types & Expressive Control Flow',
        description:
          'Understand Python’s dynamic typing, f-strings, conditionals, and idiomatic loops.',
        duration: '15 min',
        videoUrl: 'https://learnspace.example/videos/py-1',
        content: `## Writing Readable Python

Python prioritizes human readability. Clean indentation and expressive built-ins let you focus on solving problems rather than boilerplate.

- Use descriptive \`snake_case\` variable names.
- Prefer f-strings (\`f"Hello, {name}"\`) for formatting output.
- Iterate directly over items instead of manual index counters whenever possible.`,
      },
      {
        id: 'py-l2',
        order: 2,
        title: 'Lists, Tuples, Sets & Dictionaries',
        description:
          'Choose the right built-in collection for fast lookups, deduplication, and ordered sequences.',
        duration: '20 min',
        videoUrl: 'https://learnspace.example/videos/py-2',
        content: `## Choosing the Right Data Structure

1. **List**: Ordered, mutable sequence ideal for collections that grow or change.
2. **Tuple**: Immutable sequence for fixed records.
3. **Set**: Unordered unique items with fast membership checks.
4. **Dictionary**: Key-value mappings for structured lookups.`,
      },
      {
        id: 'py-l3',
        order: 3,
        title: 'Functions, Modules & Virtual Environments',
        description:
          'Structure multi-file Python projects cleanly with pure functions, type hints, and isolated environments.',
        duration: '17 min',
        videoUrl: 'https://learnspace.example/videos/py-3',
        content: `## Modular Python Code

Breaking scripts into small functions makes testing effortless.

- Keep functions focused and return explicit values.
- Document parameters and edge cases with concise docstrings.
- Isolate project dependencies using \`venv\`.`,
      },
      {
        id: 'py-l4',
        order: 4,
        title: 'Object-Oriented Programming in Practice',
        description:
          'Model real-world entities using classes, dataclasses, inheritance, and clean encapsulation.',
        duration: '23 min',
        videoUrl: 'https://learnspace.example/videos/py-4',
        content: `## Practical OOP

Classes shine when data and behaviour naturally belong together—like a Course, Lesson, or Student Enrolment record.

- Use \`@dataclass\` for clean data models.
- Prefer composition over deep inheritance chains.`,
      },
    ],
  },
  {
    id: 'course-fullstack',
    title: 'Full Stack Web Development',
    description:
      'Connect modern React frontends with Node.js APIs, authentication flows, state synchronization, and production deployment workflows.',
    thumbnail: COURSE_THUMBNAILS.fullstack,
    category: 'Web Development',
    difficulty: 'Intermediate',
    tags: ['Full Stack', 'Node.js', 'APIs', 'Architecture'],
    teacherId: 'teacher-1',
    teacherName: 'Prof. Elena Vance',
    teacherAvatarColor: '#0FAF9A',
    baseEnrolmentCount: 942,
    createdAt: '2026-02-02',
    rating: 4.9,
    lessons: [
      {
        id: 'fs-l1',
        order: 1,
        title: 'Frontend-to-Backend Architecture Blueprint',
        description:
          'Understand how modern SPAs communicate with APIs, handle loading states, and structure shared contracts.',
        duration: '16 min',
        videoUrl: 'https://learnspace.example/videos/fs-1',
        content: `## Designing Full Stack Contracts

Separating your UI layer from your data access layer lets you prototype rapidly with mock data and later swap in GraphQL or REST APIs cleanly.

- Define clear resource shapes for courses, lessons, and enrolments.
- Handle optimistic UI updates and error boundaries gracefully.`,
      },
      {
        id: 'fs-l2',
        order: 2,
        title: 'Designing GraphQL & REST Schemas',
        description:
          'Model queries, mutations, and nested relationships for learning platforms and SaaS dashboards.',
        duration: '25 min',
        videoUrl: 'https://learnspace.example/videos/fs-2',
        content: `## Schema-First Thinking

1. Identify core domain entities: User, Course, Lesson, Enrolment.
2. Map user actions to mutations: \`enrollInCourse\`, \`completeLesson\`, \`createCourse\`.
3. Keep client state normalized by ID to avoid stale duplicates.`,
      },
      {
        id: 'fs-l3',
        order: 3,
        title: 'Role-Based Access Control & Sessions',
        description:
          'Design clean Student and Teacher permission boundaries across routes and API endpoints.',
        duration: '21 min',
        videoUrl: 'https://learnspace.example/videos/fs-3',
        content: `## Protecting Roles & Data

Always enforce role checks both in navigation guards and on backend resolvers.

- Students view enrolled content and track personal progress.
- Teachers author courses, manage curricula, and monitor student completion.`,
      },
      {
        id: 'fs-l4',
        order: 4,
        title: 'Performance, Caching & Deployment',
        description:
          'Optimize bundle sizes, cache query results, and ship full-stack applications with confidence.',
        duration: '19 min',
        videoUrl: 'https://learnspace.example/videos/fs-4',
        content: `## Shipping Fast Web Apps

- Code-split heavy chart or editor routes when needed.
- Cache static assets and measure Core Web Vitals.`,
      },
    ],
  },
  {
    id: 'course-postgres',
    title: 'Database Management with PostgreSQL',
    description:
      'Design normalized relational schemas, write analytical SQL queries, tune indexes, and manage transactions reliably in PostgreSQL.',
    thumbnail: COURSE_THUMBNAILS.postgres,
    category: 'Database',
    difficulty: 'Intermediate',
    tags: ['PostgreSQL', 'SQL', 'Indexing', 'Schema Design'],
    teacherId: 'teacher-3',
    teacherName: 'Priya Nair',
    teacherAvatarColor: '#FF7A6B',
    baseEnrolmentCount: 760,
    createdAt: '2026-02-14',
    rating: 4.8,
    lessons: [
      {
        id: 'pg-l1',
        order: 1,
        title: 'Relational Modeling & Normalization',
        description:
          'Design clean tables, foreign keys, and constraints that eliminate data anomalies.',
        duration: '18 min',
        videoUrl: 'https://learnspace.example/videos/pg-1',
        content: `## Modeling Real-World Data

A well-structured schema prevents bugs before application code even runs.

- Use primary keys and explicit foreign key constraints.
- Model many-to-many relationships (like student enrolments) with join tables.`,
      },
      {
        id: 'pg-l2',
        order: 2,
        title: 'Advanced Joins, CTEs & Window Functions',
        description:
          'Write readable analytical queries to compute rankings, cohorts, and completion rates.',
        duration: '26 min',
        videoUrl: 'https://learnspace.example/videos/pg-2',
        content: `## Expressive SQL

Common Table Expressions (CTEs) break multi-step queries into readable building blocks, while window functions calculate running totals without collapsing rows.`,
      },
      {
        id: 'pg-l3',
        order: 3,
        title: 'B-Tree Indexes & Query Plan Analysis',
        description:
          'Use EXPLAIN ANALYZE to diagnose slow queries and design high-impact composite indexes.',
        duration: '22 min',
        videoUrl: 'https://learnspace.example/videos/pg-3',
        content: `## Making Queries Fly

- Inspect sequential scans vs. index scans with \`EXPLAIN ANALYZE\`.
- Order composite index columns by equality filters first, then range filters.`,
      },
      {
        id: 'pg-l4',
        order: 4,
        title: 'Transactions, Locks & ACID Guarantees',
        description:
          'Keep financial and enrolment records consistent under concurrent workloads.',
        duration: '20 min',
        videoUrl: 'https://learnspace.example/videos/pg-4',
        content: `## Concurrency Without Corruption

Wrap multi-table updates in explicit transactions so partial failures roll back cleanly.`,
      },
    ],
  },
  {
    id: 'course-ml',
    title: 'Introduction to Machine Learning',
    description:
      'Explore supervised and unsupervised learning, feature engineering, model evaluation, and gradient-based optimization with intuitive visuals.',
    thumbnail: COURSE_THUMBNAILS.ml,
    category: 'Artificial Intelligence',
    difficulty: 'Beginner',
    tags: ['Machine Learning', 'AI', 'Scikit-Learn', 'Statistics'],
    teacherId: 'teacher-2',
    teacherName: 'Dr. Marcus Chen',
    teacherAvatarColor: '#29B6D1',
    baseEnrolmentCount: 1640,
    createdAt: '2026-02-20',
    rating: 4.9,
    lessons: [
      {
        id: 'ml-l1',
        order: 1,
        title: 'What Is Machine Learning? Core Paradigms',
        description:
          'Contrast supervised learning, unsupervised clustering, and reinforcement learning with real examples.',
        duration: '14 min',
        videoUrl: 'https://learnspace.example/videos/ml-1',
        content: `## Learning from Data

Instead of writing explicit rules for every edge case, machine learning discovers patterns directly from historical examples.

- **Regression**: Predict continuous values like housing prices.
- **Classification**: Predict categories like spam vs. legitimate email.
- **Clustering**: Discover natural groupings in unlabeled data.`,
      },
      {
        id: 'ml-l2',
        order: 2,
        title: 'Linear & Logistic Regression Intuition',
        description:
          'Understand loss functions, decision boundaries, and gradient descent visually.',
        duration: '21 min',
        videoUrl: 'https://learnspace.example/videos/ml-2',
        content: `## Minimizing Error Step by Step

Gradient descent adjusts model weights iteratively in the direction that reduces prediction error fastest.`,
      },
      {
        id: 'ml-l3',
        order: 3,
        title: 'Train/Test Splits, Overfitting & Cross-Validation',
        description:
          'Evaluate generalization accurately and prevent data leakage in your ML pipelines.',
        duration: '19 min',
        videoUrl: 'https://learnspace.example/videos/ml-3',
        content: `## Measuring What Matters

A model that memorizes training noise fails in production. Always evaluate on held-out validation splits.`,
      },
      {
        id: 'ml-l4',
        order: 4,
        title: 'Decision Trees, Random Forests & Feature Importance',
        description:
          'Build ensemble models that excel on tabular business and educational datasets.',
        duration: '24 min',
        videoUrl: 'https://learnspace.example/videos/ml-4',
        content: `## Ensemble Power

Combining many diverse decision trees reduces variance and produces robust predictions.`,
      },
    ],
  },
  {
    id: 'course-dsa',
    title: 'Data Structures and Algorithms',
    description:
      'Build problem-solving mastery with complexity analysis, trees, graphs, dynamic programming, and technical interview patterns.',
    thumbnail: COURSE_THUMBNAILS.dsa,
    category: 'Programming',
    difficulty: 'Advanced',
    tags: ['Algorithms', 'Graphs', 'Dynamic Programming', 'Interviews'],
    teacherId: 'teacher-1',
    teacherName: 'Prof. Elena Vance',
    teacherAvatarColor: '#0FAF9A',
    baseEnrolmentCount: 1120,
    createdAt: '2026-03-01',
    rating: 4.9,
    lessons: [
      {
        id: 'dsa-l1',
        order: 1,
        title: 'Asymptotic Complexity & Big-O Intuition',
        description:
          'Analyze time and space tradeoffs to choose scalable algorithms under tight constraints.',
        duration: '16 min',
        videoUrl: 'https://learnspace.example/videos/dsa-1',
        content: `## Thinking About Scale

Big-O notation describes how resource usage grows as input size scales toward thousands or millions of elements.`,
      },
      {
        id: 'dsa-l2',
        order: 2,
        title: 'Sliding Window, Two Pointers & Hash Maps',
        description:
          'Turn quadratic brute-force array solutions into clean linear-time algorithms.',
        duration: '23 min',
        videoUrl: 'https://learnspace.example/videos/dsa-2',
        content: `## Linear-Time Patterns

By maintaining a valid window or frequency map, you avoid redundant nested scans.`,
      },
      {
        id: 'dsa-l3',
        order: 3,
        title: 'Trees, BFS & DFS Traversals',
        description:
          'Navigate hierarchical data and shortest-path problems using queues and recursion.',
        duration: '25 min',
        videoUrl: 'https://learnspace.example/videos/dsa-3',
        content: `## Traversing Trees and Graphs

- **BFS** finds shortest unweighted paths level by level.
- **DFS** explores full branches cleanly for backtracking and cycle detection.`,
      },
      {
        id: 'dsa-l4',
        order: 4,
        title: 'Dynamic Programming Foundations',
        description:
          'Identify overlapping subproblems and convert exponential recursion into fast memoized tables.',
        duration: '28 min',
        videoUrl: 'https://learnspace.example/videos/dsa-4',
        content: `## State, Transitions & Base Cases

Define what each DP state represents before writing a single loop.`,
      },
    ],
  },
  {
    id: 'course-uiux',
    title: 'Product UI/UX Design Systems',
    description:
      'Craft accessible color palettes, typography scales, spacing grids, and SaaS design systems that developers love to implement.',
    thumbnail: COURSE_THUMBNAILS.uiux,
    category: 'Other',
    difficulty: 'Beginner',
    tags: ['UI/UX', 'Design Systems', 'Typography', 'Accessibility'],
    teacherId: 'teacher-3',
    teacherName: 'Priya Nair',
    teacherAvatarColor: '#FF7A6B',
    baseEnrolmentCount: 685,
    createdAt: '2026-03-10',
    rating: 4.7,
    lessons: [
      {
        id: 'ui-l1',
        order: 1,
        title: 'Visual Hierarchy & Colour Psychology',
        description:
          'Balance brand primaries, semantic status colours, and calm neutral surfaces.',
        duration: '15 min',
        videoUrl: 'https://learnspace.example/videos/ui-1',
        content: `## Colour with Purpose

Reserve vibrant brand accents for primary actions and semantic highlights so dashboards stay scannable and calm.`,
      },
      {
        id: 'ui-l2',
        order: 2,
        title: 'Spacing Grids & Component Tokens',
        description:
          'Create consistent rhythm using an 8px spacing scale and reusable radius/shadow tokens.',
        duration: '18 min',
        videoUrl: 'https://learnspace.example/videos/ui-2',
        content: `## Systematic Spacing

Consistent padding and visual alignment immediately elevate a web app from student project to commercial SaaS.`,
      },
      {
        id: 'ui-l3',
        order: 3,
        title: 'Designing Empty States, Micro-Interactions & Feedback',
        description:
          'Turn loading states, empty views, and confirmations into helpful moments of delight.',
        duration: '16 min',
        videoUrl: 'https://learnspace.example/videos/ui-3',
        content: `## Thoughtful Edge Cases

Every empty state should explain why nothing is shown yet and offer one clear next action.`,
      },
    ],
  },
  {
    id: 'course-analytics',
    title: 'Data Analytics & Visualization with Python',
    description:
      'Turn raw operational datasets into compelling insights using Pandas, exploratory statistics, and executive-ready interactive charts.',
    thumbnail: COURSE_THUMBNAILS.analytics,
    category: 'Data Science',
    difficulty: 'Intermediate',
    tags: ['Data Science', 'Pandas', 'Visualization', 'Analytics'],
    teacherId: 'teacher-2',
    teacherName: 'Dr. Marcus Chen',
    teacherAvatarColor: '#29B6D1',
    baseEnrolmentCount: 890,
    createdAt: '2026-03-18',
    rating: 4.8,
    lessons: [
      {
        id: 'da-l1',
        order: 1,
        title: 'Cleaning & Transforming Real-World Datasets',
        description:
          'Handle missing values, date parsing, and grouped aggregations cleanly with Pandas.',
        duration: '19 min',
        videoUrl: 'https://learnspace.example/videos/da-1',
        content: `## Clean Data First

Real datasets are messy. Standardize timestamps, handle nulls intentionally, and verify row counts after every join.`,
      },
      {
        id: 'da-l2',
        order: 2,
        title: 'Choosing the Right Chart for Your Story',
        description:
          'Match line charts, bar comparisons, and donut proportions to the exact decision your audience needs.',
        duration: '17 min',
        videoUrl: 'https://learnspace.example/videos/da-2',
        content: `## Clarity Over Decoration

Every axis label, legend, and colour choice should reduce cognitive load for the viewer.`,
      },
      {
        id: 'da-l3',
        order: 3,
        title: 'Cohort Retention & Funnel Analysis',
        description:
          'Measure learner engagement, drop-off points, and week-over-week completion trends.',
        duration: '22 min',
        videoUrl: 'https://learnspace.example/videos/da-3',
        content: `## Actionable Metrics

Tracking cohort completion reveals which modules inspire learners and where extra guidance helps.`,
      },
    ],
  },
];
