# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Build & Development
- `npm run compile` - Compile TypeScript to JavaScript (basic compilation)
- `npm run watch` - Watch mode for client and extensions compilation
- `npm run watch-client` - Watch mode for client-side code only
- `npm run watch-extensions` - Watch mode for built-in extensions only
- `npm run compile-web` - Compile for web version
- `npm run watch-web` - Watch mode for web version

### Testing
- `npm run test` - General test instruction (see scripts folder for specific tests)
- `npm run test-node` - Run Node.js unit tests with Mocha
- `npm run test-browser` - Run browser unit tests with Playwright
- `npm run test-extension` - Run extension tests
- `./scripts/test.sh` or `scripts\test.bat` - Unit tests (add `--grep <pattern>` to filter)
- `./scripts/test-integration.sh` or `scripts\test-integration.bat` - Integration tests
- `./scripts/test-web-integration.sh` - Web integration tests

### Code Quality
- `npm run eslint` - Run ESLint for JavaScript/TypeScript linting
- `npm run stylelint` - Run Stylelint for CSS linting
- `npm run hygiene` - Run code hygiene checks
- `npm run valid-layers-check` - Check for layering violations
- `npm run monaco-compile-check` - Check Monaco editor compilation
- `npm run vscode-dts-compile-check` - Check VS Code TypeScript definitions

### Build Tools
- `npm run gulp` - Run gulp build tasks
- `npm run compile-build` - Production build compilation
- `npm run compile-cli` - Compile CLI components
- `npm run electron` - Run Electron development version

### Development Scripts
- `./scripts/code.sh` or `scripts\code.bat` - Launch VS Code from source
- `./scripts/code-web.sh` or `scripts\code-web.bat` - Launch web version
- `./scripts/code-server.sh` or `scripts\code-server.bat` - Launch server version
- `./scripts/code-cli.sh` or `scripts\code-cli.bat` - Launch CLI version

## Architecture Overview

This is the **Visual Studio Code** open-source codebase ("Code - OSS"), organized in a layered architecture:

### Core Structure
- **`src/vs/base/`** - Foundation utilities and cross-platform abstractions
- **`src/vs/platform/`** - Platform services and dependency injection infrastructure
- **`src/vs/editor/`** - Monaco text editor implementation with language services
- **`src/vs/workbench/`** - Main application workbench for web and desktop
- **`src/vs/code/`** - Electron main process implementation
- **`src/vs/server/`** - Server-specific implementation

### Key Workbench Areas
- **`src/vs/workbench/browser/`** - Core workbench UI components (parts, layout, actions)
- **`src/vs/workbench/services/`** - Service implementations (files, configuration, etc.)
- **`src/vs/workbench/contrib/`** - Feature contributions (git, debug, search, terminal, etc.)
- **`src/vs/workbench/api/`** - Extension host and VS Code API implementation

### Built-in Extensions
- **`extensions/`** - First-party extensions that ship with VS Code
- Language features: `typescript-language-features/`, `html-language-features/`, `css-language-features/`
- Core features: `git/`, `debug-auto-launch/`, `emmet/`, `markdown-language-features/`
- Themes: `theme-*` folders for default color themes

### CLI & Native Components
- **`cli/`** - Rust-based CLI implementation for launching and managing VS Code
- Cross-platform tunneling, authentication, and desktop integration

## Development Guidelines

### TypeScript Validation
- **ALWAYS** monitor the `VS Code - Build` watch task for compilation errors
- **NEVER** run tests if there are compilation errors
- Use the watch tasks (`npm run watch`) for incremental compilation during development
- Run `npm run valid-layers-check` to check architectural layer violations

### Code Conventions (from .github/copilot-instructions.md)
- Use **tabs** for indentation, not spaces
- PascalCase for types/enums, camelCase for functions/variables
- Use "double quotes" for user-visible strings, 'single quotes' otherwise
- All user-facing strings must be localized using `vs/nls` module
- Prefer `async/await` over Promise chains
- Use arrow functions over anonymous function expressions
- Always use curly braces for loops and conditionals

### Finding Code
1. Use semantic search for general concepts
2. Use grep for exact strings (error messages, function names)
3. Follow imports to understand dependencies
4. Check test files for usage patterns and expected behavior

## Build System

The project uses:
- **Gulp** for primary build orchestration
- **TypeScript** compilation with incremental builds
- **Webpack** for bundling web components
- **Electron** for desktop application packaging
- **ESLint/Stylelint** for code quality
- **Mocha/Playwright** for testing

Output goes to `out/` directory, with different targets for desktop, web, and server versions.

---

# 🚀 BWAT IDE TRANSFORMATION PROJECT

**Vision**: Transform this VS Code codebase into Bwat IDE - a next-generation AI-powered coding environment that surpasses Cursor and Windsurf.

## 🎯 AI Integration Architecture

### Existing AI Infrastructure (Ready to Enhance)

**Chat System** (`src/vs/workbench/contrib/chat/`)
- **Core**: Complete chat participant system with extension API
- **Key Files**:
  - `src/vs/workbench/contrib/chat/browser/chat.contribution.ts` - Main chat registration
  - `src/vs/workbench/contrib/chat/browser/chatEditing/` - Real-time editing capabilities
  - `src/vs/workbench/contrib/chat/browser/chatContentParts/` - Rich response rendering
  - `src/vs/workbench/contrib/terminalContrib/chat/` - Terminal AI integration

**Language Model APIs** (`src/vscode-dts/`)
- **Core APIs**: `vscode.proposed.chatParticipantAdditions.d.ts`, `vscode.proposed.chatProvider.d.ts`
- **Features**: Tool invocation, thinking parts, multi-file editing, context gathering
- **Extension Points**: Chat participants, language model providers, custom response parts

**Suggestion Systems** (`src/vs/workbench/services/suggest/`)
- **Core**: Intelligent completion and suggestion infrastructure
- **Integration Point**: Enhance with AI-powered suggestions beyond traditional IntelliSense

## 🎨 Bwat IDE Branding & Design System

### Logo Assets
**Location**: `src/vs/workbench/contrib/welcomeGettingStarted/common/media/logos/`

**Logo Variants**:
- **Long Logo**: Full "Bwat" wordmark with gradient "B" + "wat" text
- **Short Logo**: Just the gradient "B" letter
- **Theme Variants**: Light theme (colored) and dark theme (white) versions

**Color Scheme**:
- **Gradient "B" Letter**:
  - Left chevron (orange gradient): `#FF8C42` (top) → `#FFB347` (bottom)
  - Right chevron (pink/magenta gradient): `#FF6B9D` (top) → `#E91E63` (bottom)
- **"wat" Text**: `#1A1B3A` (dark navy blue)
- **Dark Theme**: All elements rendered in white variants

### Design Principles
- **Modern, Clean Interface**: Leveraging VS Code's proven design patterns
- **AI-First Experience**: Prominent AI assistance throughout the interface
- **Gradient Accents**: Using Bwat's signature orange-to-pink gradient for key UI elements
- **Contextual Branding**: Logo variants used appropriately based on available space

## 🛠️ Bwat IDE Enhancement Strategy

### Phase 1: AI Foundation (Weeks 1-4)
**Primary Focus**: Enhance existing chat system for always-on AI assistance

**Key Areas**:
1. **Enhanced Chat Integration**
   - Location: `src/vs/workbench/contrib/chat/browser/`
   - Goal: Make chat sidebar always-visible and contextually aware
   - Enhance: `chatEditing/` for real-time collaborative AI editing

2. **Advanced Language Model Integration**
   - Location: `src/vs/workbench/services/` (create new AI service)
   - Goal: Support multiple AI providers (OpenAI, Anthropic, local models)
   - Integrate: Advanced context gathering from entire workspace

3. **Intelligent Context System**
   - Location: `src/vs/workbench/contrib/chat/browser/attachments/`
   - Goal: Automatic context detection and relevance scoring
   - Enhance: File, project, and workspace understanding

### Phase 2: Editor AI Integration (Weeks 5-8)
**Primary Focus**: Transform Monaco editor with AI capabilities

**Key Areas**:
1. **AI-Enhanced Monaco Editor**
   - Location: `src/vs/editor/`
   - Goal: Real-time AI suggestions, ghost text, and inline completions
   - Enhance: `contrib/` folder with new AI-powered features

2. **Intelligent Code Generation**
   - Location: `src/vs/workbench/services/suggest/browser/`
   - Goal: Natural language to code translation
   - Create: Advanced AI completion provider

3. **Multi-File AI Editing**
   - Location: `src/vs/workbench/contrib/chat/browser/chatEditing/`
   - Goal: Cursor-style Composer functionality
   - Enhance: Multi-file editing sessions and conflict resolution

### Phase 3: Workflow Intelligence (Weeks 9-12)
**Primary Focus**: AI-powered development workflows

**Key Areas**:
1. **Intelligent Debugging**
   - Location: `src/vs/workbench/contrib/debug/`
   - Goal: AI-assisted error detection and resolution
   - Create: AI debugging assistant

2. **Smart Testing Integration**
   - Location: `src/vs/workbench/contrib/testing/`
   - Goal: Automated test generation and execution
   - Enhance: AI-powered test recommendations

3. **Project Intelligence**
   - Location: `src/vs/workbench/contrib/` (new folder)
   - Goal: Intelligent project scaffolding and optimization
   - Create: AI project management assistant

## 🔧 Key Integration Points

### Critical Files for Bwat Transformation

**Chat & AI Core**:
- `src/vs/workbench/contrib/chat/browser/chat.ts` - Main chat controller
- `src/vs/workbench/contrib/chat/browser/chatEditing/chatEditingServiceImpl.ts` - Editing service
- `src/vs/workbench/api/browser/mainThreadChat.ts` - Extension API bridge

**Editor Enhancement**:
- `src/vs/editor/contrib/suggest/browser/suggestController.ts` - Suggestion system
- `src/vs/editor/contrib/inlineCompletions/browser/inlineCompletionsController.ts` - Inline completions
- `src/vs/workbench/contrib/codeEditor/browser/codeEditor.contribution.ts` - Editor contributions

**Workbench Integration**:
- `src/vs/workbench/browser/parts/sidebar/sidebarPart.ts` - Sidebar layout (for AI assistant)
- `src/vs/workbench/services/extensions/browser/extensionService.ts` - Extension system
- `src/vs/workbench/browser/workbench.ts` - Main workbench orchestration

## 🎨 Bwat-Specific Features to Implement

### 1. Always-On AI Assistant
- **Location**: Enhance `src/vs/workbench/contrib/chat/`
- **Goal**: Persistent, contextually-aware AI sidebar
- **Features**: Proactive suggestions, workspace analysis, intelligent help

### 2. Intelligent Code Understanding
- **Location**: Create `src/vs/workbench/contrib/bwatAI/`
- **Goal**: Deep code analysis and understanding
- **Features**: Architecture analysis, code quality insights, refactoring suggestions

### 3. Natural Language Interface
- **Location**: Enhance `src/vs/editor/contrib/`
- **Goal**: Natural language to code conversion
- **Features**: Voice coding, natural language refactoring, explanation generation

### 4. Advanced AI Debugging
- **Location**: Enhance `src/vs/workbench/contrib/debug/`
- **Goal**: AI-powered debugging assistance
- **Features**: Intelligent breakpoints, error explanation, fix suggestions

## 🚀 Development Workflow for Bwat IDE

### Setting Up Development Environment
1. Use `npm run watch` for continuous compilation
2. Launch with `./scripts/code.sh` for testing changes
3. Monitor `VS Code - Build` task for real-time error checking
4. Test AI features with `./scripts/test-integration.sh`

### AI Feature Development Guidelines
1. **Always start in `src/vs/workbench/contrib/`** for new features
2. **Extend existing chat system** rather than rebuilding from scratch
3. **Use dependency injection** for AI services integration
4. **Follow VS Code's contribution model** for registering new features
5. **Localize all user-facing AI messages** using `vs/nls` module

### Key Architectural Principles for Bwat IDE
- **Layered Enhancement**: Build on VS Code's proven architecture
- **Service-Oriented**: Create reusable AI services
- **Extension-Friendly**: Maintain compatibility with existing extensions
- **Performance-First**: Ensure AI features don't impact editor responsiveness
- **User-Centric**: Design AI interactions to enhance, not interrupt, coding flow

---

**Remember**: This transformation leverages VS Code's battle-tested foundation while adding cutting-edge AI capabilities. Focus on incremental enhancement rather than wholesale replacement.