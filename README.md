# Smart Todo List - Dependency-Aware Task Management

A React TypeScript application that provides intelligent task management with automatic dependency evaluation and state propagation. When tasks are marked as completed, dependent tasks automatically become actionable, creating a seamless workflow experience.

## 🚀 How to Run the Project

### Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### Step-by-Step Setup

1. **Clone and Navigate**
   ```bash
   git clone <repository-url>
   cd rooftop/frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start Development Server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open Your Browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - The app will automatically reload when you make changes

### Available Scripts

#### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000).
- Hot reload enabled
- Lint errors shown in console

#### `npm test`
Launches the test runner in interactive watch mode.

#### `npm run build`
Creates an optimized production build in the `build/` folder.
- Minified and optimized for deployment
- Ready for hosting on any static server

#### `npm run eject`
⚠️ **One-way operation!** Ejects from Create React App for full configuration control.

## 🎯 Features

### Core Functionality
- ✅ **Smart Dependencies**: Tasks automatically become actionable when dependencies are completed
- ✅ **State Propagation**: Changes cascade through dependency chains
- ✅ **Visual Feedback**: Clear indicators for task states (todo, in-progress, blocked, done)
- ✅ **Filtering**: View tasks by state or see all tasks
- ✅ **Add/Delete/Edit Tasks**: Create new tasks or modify existing ones with dependencies (when user is logged in)

### Task States
- **Todo**: Ready to be worked on
- **In Progress**: Currently being worked on
- **Blocked**: Waiting for dependencies to be completed
- **Done**: Completed tasks

### Smart Behavior Example
```
Task A (Setup Database) → Done
  ↓ (automatically triggers)
Task B (Write API) → Changes from Blocked to Todo
  ↓ (when Task B is done)
Task C (Write Tests) → Changes from Blocked to Todo
```

## 🧠 Approach to Dependency Evaluation and Propagation

### Core Concept
The system treats task dependencies as a directed acyclic graph (DAG) where:
- **Dependencies**: Tasks that must be completed before the current task can begin
- **Dependents**: Tasks that are waiting for the current task to be completed

### State Flow Logic
1. **Initial State**: Tasks start as `'todo'`, `'in_progress'`, or `'blocked'`
2. **Dependency Check**: A task becomes `'blocked'` if any of its dependencies are not `'done'`
3. **Propagation**: When a task is marked `'done'`, all dependent tasks are re-evaluated
4. **Actionability**: Tasks become actionable (`'todo'`) when all dependencies are completed

### Key Functions
```typescript
// Check if a task can be worked on
isActionable(task): boolean

// Find tasks that depend on the current task
getBlockedTasks(task): Task[]

// Find tasks that the current task depends on
getDependentTasks(task): Task[]

// Recursively update task states after a change
recomputeTaskStates(task, allTasks): Promise<Task[]>
```

## 📊 Data Structures and Algorithms

### Data Structures
- **Task Object**: Core entity with `id`, `title`, `state`, and `dependencies[]`
- **Dependency Arrays**: Each task maintains an array of task IDs it depends on
- **State Maps**: Memoized lookup tables for performance optimization
- **Visited Set**: Prevents infinite loops during recursive propagation

### Algorithms
1. **Dependency Resolution**: O(n) filtering to find dependent/dependency relationships
2. **State Propagation**: Recursive depth-first traversal with cycle detection
3. **Actionability Check**: O(k) where k is the number of dependencies per task
4. **Filtering**: O(n) linear search with optional memoization

## 🛠️ Project Structure

```
rooftop/
├── README.md                   # This file
└── frontend/
    ├── public/
    │   ├── index.html
    │   └── favicon.ico
    ├── src/
    │   ├── features/tasks/     # Task management features
    │   │   ├── components/     # React components
    │   │   │   ├── TaskCard.tsx
    │   │   │   ├── TaskList.tsx
    │   │   │   ├── FilterBar.tsx
    │   │   │   └── AddTaskModal.tsx
    │   │   ├── hooks/
    │   │   │   └── useTaskManager.ts
    │   │   ├── types/
    │   │   │   └── index.ts
    │   │   └── data/
    │   │       └── MockTasks.ts
    │   ├── services/
    │   │   └── taskService.ts
    │   ├── pages/
    │   │   └── TaskPage.tsx
    │   ├── App.tsx
    │   └── index.tsx
    ├── package.json
    └── README.md               # Create React App docs
```

## 🔧 Assumptions and Trade-offs

### Assumptions
- **No Circular Dependencies**: The system assumes a valid DAG structure
- **Small to Medium Task Lists**: Current implementation optimized for <1000 tasks
- **Single User**: No multi-user conflict resolution
- **Browser Storage**: Uses localStorage for persistence (development only)

### Trade-offs
1. **Simplicity vs. Performance**: Chose readability over micro-optimizations
2. **State Management**: Used React hooks instead of Redux for simpler state flow
3. **Persistence**: localStorage instead of real backend for faster development
4. **Real-time Updates**: Synchronous state updates vs. eventual consistency

## 🚀 Potential Improvements Given More Time

### Performance Enhancements
- Advanced memoization for dependency graphs
- Virtual scrolling for large task lists
- Optimistic updates with rollback capability

### Feature Additions
1. **Actual User Implementation**
   - User authentication and authorization
   - User profiles and role-based access control
   - Multi-tenant architecture for team workspaces
   - User-specific task assignments and permissions

2. **Database Connection to Store**
   - PostgreSQL or MongoDB for robust data persistence
   - Real-time synchronization across devices
   - Data backup and recovery mechanisms
   - Database indexing for performance optimization

3. **Automation Status Change**
   - Scheduled task state transitions
   - Time-based automatic completion
   - Integration with external systems (CI/CD, monitoring)
   - Rule-based automation workflows

### Quality & Testing
4. **Unit Tests**
   ```bash
   # Jest + React Testing Library
   npm test -- --coverage
   
   # Example test structure:
   ├── __tests__/
   │   ├── components/
   │   ├── hooks/
   │   ├── services/
   │   └── utils/
   ```

### Bulk Operations
5. **Batch Operations**
   - **Multi-select UI**: Checkbox selection for multiple tasks
   - **Bulk Add**: Import tasks from CSV/JSON files
   - **Bulk Update**: Mass edit task properties and dependencies
   - **Bulk Delete**: Remove multiple tasks with dependency validation
   - **Pause/Resume**: Temporary suspension of task chains
   - **Start Operations**: Batch initiate multiple task workflows

### Scalability
6. **Pagination**
   - Server-side pagination for large datasets
   - Virtual scrolling for smooth UI performance
   - Infinite scroll with lazy loading
   - Search and filter with pagination support
   ```typescript
   interface PaginationParams {
     page: number;
     limit: number;
     sortBy: string;
     sortOrder: 'asc' | 'desc';
   }
   ```

### Performance Enhancements
- Advanced memoization for dependency graphs
- Redis caching for complex queries
- WebSocket connections for real-time updates
- Background job processing for heavy operations

### Feature Additions
7. **Advanced Task Management**
   - Drag & Drop reordering with visual feedback
   - Task templates for recurring workflows
   - Time tracking and estimation
   - Priority levels and deadline management
   - File attachments and comments
