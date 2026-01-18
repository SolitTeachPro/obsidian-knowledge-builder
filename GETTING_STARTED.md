# Knowledge Base Builder - Getting Started

Welcome to Knowledge Base Builder! This guide will help you get started quickly.

## Quick Start

### Step 1: Prepare Your Outline

Create a markdown file with your content outline. For example:

```markdown
## Programming Languages

### Python

Python is a versatile programming language.

- Variables and data types
- Control flow
- Functions
- Object-oriented programming

### JavaScript

JavaScript powers the modern web.

- ES6 syntax
- Async/await
- DOM manipulation
- React basics
```

### Step 2: Run the Builder

1. Open the outline file in Obsidian
2. Press `Ctrl/Cmd + P` for command palette
3. Type "Build knowledge base"
4. Press Enter

### Step 3: Explore Your Knowledge Base

You'll see a new structure created:

```
Programming Languages/
├── Programming Languages 总览.md
├── Python/
│   ├── Variables and data types.md
│   ├── Control flow.md
│   ├── Functions.md
│   ├── Object-oriented programming.md
│   └── Python MOC.md
└── JavaScript/
    ├── ES6 syntax.md
    ├── Async-await.md
    ├── DOM manipulation.md
    ├── React basics.md
    └── JavaScript MOC.md
```

## Understanding the Output

### Atomic Notes

Each list item becomes an atomic note - a standalone note ready to be filled with content.

### MOC Files

MOC (Map of Content) files serve as navigation hubs. They contain links to all atomic notes in that topic.

Example `Python MOC.md`:
```markdown
- [[Variables and data types]]
- [[Control flow]]
- [[Functions]]
- [[Object-oriented programming]]
```

### Overview Note

The overview note provides a bird's-eye view of your entire knowledge base, linking to all MOC files.

## Tips for Best Results

1. **Use consistent heading levels** - Start with H2 (##) for main topics
2. **Keep list items concise** - They become file names
3. **Use meaningful titles** - Avoid generic names like "Item 1"
4. **Structure logically** - Group related topics together
5. **Test with small outlines first** - Get comfortable before tackling large projects

## Next Steps

- Customize your settings in Settings → Knowledge Base Builder
- Start filling in your atomic notes
- Use bidirectional links to connect related concepts
- Explore graph view to visualize your knowledge network

## Need Help?

- Check the [README](README.md) for detailed documentation
- Visit our [Discussions](https://github.com/yourusername/obsidian-knowledge-builder/discussions)
- Report issues on [GitHub](https://github.com/yourusername/obsidian-knowledge-builder/issues)

Happy knowledge building! 📚
