# Contributing to Knowledge Base Builder

First off, thank you for considering contributing to Knowledge Base Builder! 🎉

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if relevant**
- **Include your Obsidian version and plugin version**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List some examples of how it would be used**

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** following our code style
3. **Add tests** if you're adding functionality
4. **Update documentation** if needed
5. **Ensure the test suite passes**
6. **Make sure your code lints**
7. **Submit the pull request**

## Development Process

### Setting Up Your Environment

```bash
# Clone your fork
git clone https://github.com/YOUR-USERNAME/obsidian-knowledge-builder.git

# Navigate to the directory
cd obsidian-knowledge-builder

# Install dependencies
npm install

# Start development mode
npm run dev
```

### Building

```bash
# Build for production
npm run build
```

### Testing

Test the plugin manually by:

1. Creating a test vault
2. Copying the built files to `.obsidian/plugins/knowledge-base-builder/`
3. Enabling the plugin
4. Testing your changes

## Code Style

- Use TypeScript
- Follow the existing code style
- Use meaningful variable and function names
- Comment complex logic
- Keep functions small and focused

## Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters
- Reference issues and pull requests liberally

Example:
```
Add support for custom MOC naming patterns

- Allow users to define their own MOC filename patterns
- Add new setting in plugin configuration
- Update documentation

Fixes #123
```

## Project Structure

```
obsidian-knowledge-builder/
├── main.ts           # Main plugin code
├── manifest.json     # Plugin manifest
├── package.json      # NPM package configuration
├── tsconfig.json     # TypeScript configuration
├── esbuild.config.mjs # Build configuration
├── README.md         # Documentation
├── LICENSE           # MIT License
└── CONTRIBUTING.md   # This file
```

## Questions?

Feel free to:

- Open an issue for discussion
- Join our community discussions
- Reach out via email

Thank you for contributing! 🙌
