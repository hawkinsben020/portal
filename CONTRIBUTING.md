# Contributing to Hawk AI

Thank you for your interest in contributing to Hawk AI! We welcome contributions from the community and are grateful for your help in making this project better.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Reporting Issues](#reporting-issues)
- [Documentation](#documentation)

## 🤝 Code of Conduct

This project follows a code of conduct to ensure a welcoming environment for all contributors. By participating, you agree to:

- Be respectful and inclusive
- Focus on constructive feedback
- Accept responsibility for mistakes
- Show empathy towards other contributors
- Help create a positive community

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have:

- Node.js (v18 or higher)
- npm or yarn
- Git
- A code editor (VS Code recommended)

### Fork and Clone

1. Fork the repository on Gitea
2. Clone your fork locally:
   ```bash
   git clone https://your-gitea-instance.com/your-username/hawk-ai.git
   cd hawk-ai
   ```
3. Set up the upstream remote:
   ```bash
   git remote add upstream https://your-gitea-instance.com/original-owner/hawk-ai.git
   ```

## 🛠️ Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

```bash
cp .env.example .env.local
```

Edit `.env.local` with your development configuration.

### 3. Start Development Server

```bash
npm run dev
```

### 4. Verify Setup

- Open `http://localhost:5173` in your browser
- Check that the application loads without errors
- Verify that all features work as expected

## 🔄 Development Workflow

### 1. Choose an Issue

- Check the [Issues](https://your-gitea-instance.com/your-repo/issues) page
- Look for issues labeled `good first issue` or `help wanted`
- Comment on the issue to indicate you're working on it

### 2. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/issue-number-description
# or
git checkout -b chore/improvement-description
```

### 3. Make Changes

- Write clear, focused commits
- Test your changes thoroughly
- Follow the coding standards below
- Update documentation if needed

### 4. Test Your Changes

```bash
# Run linting
npm run lint

# Run type checking
npm run type-check

# Build the project
npm run build
```

### 5. Commit Your Changes

```bash
# Stage your changes
git add .

# Commit with a clear message
git commit -m "feat: add new feature description

- What was changed
- Why it was changed
- How it was implemented"
```

### 6. Push and Create Pull Request

```bash
# Push to your fork
git push origin your-branch-name

# Create a Pull Request on Gitea
```

## 💻 Coding Standards

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow ESLint configuration
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
- Prefer `const` over `let`, avoid `var`

### React Components

- Use functional components with hooks
- Follow the component naming convention: `PascalCase`
- Use TypeScript interfaces for props
- Implement proper error boundaries
- Keep components focused and reusable

### File Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── services/      # API services and utilities
├── contexts/      # React contexts
├── utils/         # Utility functions
├── types/         # TypeScript definitions
└── hooks/         # Custom React hooks
```

### Commit Messages

Follow conventional commit format:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Testing
- `chore`: Maintenance

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Add trailing commas in multi-line objects/arrays
- Maximum line length: 100 characters
- Use meaningful variable names

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

- Write tests for all new features
- Use descriptive test names
- Test both success and error cases
- Mock external dependencies
- Aim for good test coverage

## 📝 Submitting Changes

### Pull Request Process

1. **Update your branch** with the latest changes from main:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Ensure your code passes all checks**:
   - Linting passes
   - TypeScript compilation succeeds
   - Tests pass
   - Build succeeds

3. **Create a Pull Request**:
   - Use a clear, descriptive title
   - Provide a detailed description
   - Reference any related issues
   - Add screenshots for UI changes

4. **Review Process**:
   - Address review comments
   - Make requested changes
   - Keep the PR updated

### Pull Request Template

```markdown
## Description
Brief description of the changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots of UI changes.

## Checklist
- [ ] Code follows project standards
- [ ] Tests pass
- [ ] Documentation updated
- [ ] No linting errors
```

## 🐛 Reporting Issues

### Bug Reports

When reporting bugs, please include:

- **Clear title** describing the issue
- **Steps to reproduce** the problem
- **Expected behavior** vs actual behavior
- **Environment details** (OS, browser, Node version)
- **Screenshots** if applicable
- **Console errors** or logs

### Feature Requests

For feature requests, please include:

- **Clear description** of the proposed feature
- **Use case** and benefits
- **Implementation ideas** if you have any
- **Mockups or examples** if applicable

## 📚 Documentation

### Updating Documentation

- Keep README.md up to date
- Document new features and APIs
- Update setup instructions when dependencies change
- Add code comments for complex logic

### Documentation Standards

- Use Markdown for all documentation
- Include code examples where helpful
- Keep language clear and concise
- Update docs with code changes

## 🎯 Development Best Practices

### Performance
- Optimize bundle size
- Use lazy loading for routes
- Implement proper memoization
- Monitor Core Web Vitals

### Security
- Validate all user inputs
- Use HTTPS in production
- Implement proper authentication
- Follow security best practices

### Accessibility
- Use semantic HTML
- Implement ARIA labels where needed
- Ensure keyboard navigation
- Test with screen readers

## 📞 Getting Help

If you need help:

1. Check existing issues and documentation
2. Ask questions in the repository discussions
3. Contact the maintainers
4. Join our community chat

## 🙏 Recognition

Contributors will be recognized in:
- Repository contributors list
- Release notes
- Project documentation

Thank you for contributing to Hawk AI! 🚀
