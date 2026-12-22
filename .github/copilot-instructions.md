<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Angular Task Management Application

## Project Overview
This is an Angular 21 task management application built with TypeScript and standalone components.

## Code Style and Conventions
- Use TypeScript strict mode
- Use camelCase for variables and functions
- Use PascalCase for classes and components
- Always use native Angular APIs (Signals, Standalone components, Reactive Forms)
- Avoid NgModules - use standalone components exclusively
- Use OnInit lifecycle hook when needed for initialization

## Architecture Guidelines
- **Services**: Located in `src/app/core/services/`
- **Models**: Located in `src/app/shared/models/`
- **Components**: Located in `src/app/features/`
- **Styles**: Scoped within component decorators

## Testing
- Write tests for services using Jasmine
- Test business logic in services
- Use TestBed for dependency injection testing

## Building and Running
- `npm install` - Install dependencies
- `npm start` - Start development server
- `npm run build` - Create production build
- `npm test` - Run unit tests

## Important Notes
- Mock data is stored in TaskService
- No database/backend is required
- Data persists only in memory during session
