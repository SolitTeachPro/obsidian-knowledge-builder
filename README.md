# 🏗️ Knowledge Base Builder for Obsidian

<p align="center">
  <img src="https://img.shields.io/badge/Obsidian-7C3AED?style=for-the-badge&logo=obsidian&logoColor=white" alt="Obsidian"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="MIT License"/>
</p>

<p align="center">
  <strong>Transform your markdown outlines into structured knowledge bases automatically</strong>
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-installation">Installation</a> •
  <a href="#-usage">Usage</a> •
  <a href="#-how-it-works">How It Works</a> •
  <a href="#-configuration">Configuration</a> •
  <a href="#-contributing">Contributing</a>
</p>

---

## 📖 Overview

**Knowledge Base Builder** is an Obsidian plugin that automatically transforms your markdown outlines into comprehensive, structured knowledge bases. With a single click, it creates:

- 📁 **Nested folder structures** based on heading hierarchy
- 🗺️ **MOC (Map of Content) files** for navigation
- 📝 **Atomic notes** from each list item
- 🔗 **Bidirectional links** connecting everything
- 📚 **Overview notes** as your central hub

Perfect for implementing the Zettelkasten method, building MOC-based systems, or organizing large amounts of information efficiently.

## ✨ Features

### 🎯 One-Click Knowledge Base Generation

Transform this simple outline:

```markdown
## Learning Path

### Frontend Development

- HTML & CSS Basics
- JavaScript Fundamentals
- React Framework

### Backend Development

- Node.js Essentials
- Database Design
- RESTful APIs
```

Into a complete structure:

```
Learning Path/
├── Learning Path 总览.md               # Overview with all MOC links
├── Frontend Development/
│   ├── HTML & CSS Basics.md
│   ├── JavaScript Fundamentals.md
│   ├── React Framework.md
│   └── Frontend Development MOC.md    # Contains [[links]] to all above
└── Backend Development/
    ├── Node.js Essentials.md
    ├── Database Design.md
    ├── RESTful APIs.md
    └── Backend Development MOC.md
```

### 🚀 Key Capabilities

- ✅ **Smart Parsing**: Automatically detects heading levels (H1-H6) and list items
- ✅ **Flexible**: Works with both ordered and unordered lists
- ✅ **Safe**: Non-destructive - doesn't modify your original outline
- ✅ **Customizable**: Configure MOC naming, path styles, and more
- ✅ **Fast**: Process even large outlines in seconds
- ✅ **Standards-Compliant**: Uses Obsidian's native linking format

## 📥 Installation

### From Obsidian Community Plugins (Recommended)

1. Open **Settings** in Obsidian
2. Navigate to **Community Plugins** and disable **Safe Mode**
3. Click **Browse** and search for "Knowledge Base Builder"
4. Click **Install**, then **Enable**

### Manual Installation

1. Download the latest release from the [Releases page](https://github.com/yourusername/obsidian-knowledge-builder/releases)
2. Extract the files to your vault's `.obsidian/plugins/knowledge-base-builder/` directory
3. Reload Obsidian
4. Enable the plugin in **Settings → Community Plugins**

### For Developers

```bash
# Clone the repository
git clone https://github.com/yourusername/obsidian-knowledge-builder.git

# Navigate to the directory
cd obsidian-knowledge-builder

# Install dependencies
npm install

# Build the plugin
npm run build

# Or run in development mode
npm run dev
```

## 🎮 Usage

### Method 1: Command Palette

1. Open your markdown outline file
2. Press `Ctrl/Cmd + P` to open the command palette
3. Type "Build knowledge base" and select the command
4. Watch your knowledge base being created!

### Method 2: Right-Click Menu

1. Right-click on any markdown file in the file explorer
2. Select **Build knowledge base**
3. The plugin will process the file automatically

### Method 3: Ribbon Icon

1. Click the pyramid icon (🔺) in the left ribbon
2. Confirm which file to process
3. Done!

## 🔧 How It Works

### Input Requirements

Your markdown outline should follow this structure:

```markdown
## Main Topic (H2)

### Subtopic (H3)

Brief description of the subtopic...

- Item 1
- Item 2
- **Bold Item** (bold formatting is automatically removed)

#### Sub-subtopic (H4)

1. Numbered item 1
2. Numbered item 2

### Another Subtopic

- More items here
```

### Processing Steps

The plugin follows this workflow:

1. **Parse**: Analyzes the markdown file to build a heading tree structure
2. **Structure**: Creates nested folders matching the heading hierarchy
3. **Generate**: Creates atomic notes for each list item
4. **Link**: Generates MOC files with bidirectional links to atomic notes
5. **Overview**: Creates a master overview note linking to all MOC files

### Output Structure

For each **leaf heading** (headings with no sub-headings):

- Creates a folder with the heading name
- Generates an atomic note for each list item
- Creates a MOC file with links to all atomic notes

For **branch headings** (headings with sub-headings):

- Creates a folder structure but no MOC file
- Processes all sub-headings recursively

## ⚙️ Configuration

Access settings via **Settings → Knowledge Base Builder**

| Setting | Description | Default |
|---------|-------------|---------|
| **Create overview note** | Generate a master overview note | `true` |
| **Use relative paths** | Use relative vs. absolute paths in links | `false` |
| **MOC suffix** | Text to append to MOC file names | `" MOC"` |

## 📚 Examples

### Example 1: Course Curriculum

**Input:**
```markdown
## Web Development Bootcamp

### Week 1: Fundamentals
- HTML Structure
- CSS Styling
- Git Basics

### Week 2: JavaScript
- Variables & Data Types
- Functions & Scope
- DOM Manipulation
```

**Output:**
- `Web Development Bootcamp 总览.md`
- `Week 1: Fundamentals/` folder with 3 atomic notes + 1 MOC
- `Week 2: JavaScript/` folder with 3 atomic notes + 1 MOC

### Example 2: Research Project

**Input:**
```markdown
## AI Ethics Research

### Literature Review
- Machine Learning Bias
- Privacy Concerns
- Accountability Frameworks

### Methodology
#### Data Collection
- Survey Design
- Interview Protocol

#### Analysis
- Qualitative Coding
- Statistical Methods
```

**Output:**
- Creates 3-level nested folder structure
- MOC files only at leaf nodes (Data Collection, Analysis, Literature Review)
- Atomic notes for all list items

## 🎨 Use Cases

- 📚 **Course Notes**: Convert syllabi into structured note systems
- 🔬 **Research**: Organize research topics and literature
- 📖 **Book Summaries**: Create detailed chapter-by-chapter notes
- 💼 **Project Planning**: Structure project documentation
- 🧠 **Personal Knowledge Management**: Build your second brain
- 📝 **Content Creation**: Organize article series or book outlines

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. 🐛 **Report Bugs**: [Open an issue](https://github.com/yourusername/obsidian-knowledge-builder/issues)
2. 💡 **Suggest Features**: Share your ideas in discussions
3. 🔧 **Submit PRs**: Fork, create a branch, and submit a pull request
4. 📖 **Improve Docs**: Help us make the documentation better
5. ⭐ **Star the Repo**: Show your support!

### Development Setup

```bash
# Fork and clone the repository
git clone https://github.com/YOUR-USERNAME/obsidian-knowledge-builder.git

# Install dependencies
npm install

# Run in development mode
npm run dev

# Run tests (if available)
npm test

# Build for production
npm run build
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the [Zettelkasten](https://zettelkasten.de/) method
- Built with the [Obsidian API](https://github.com/obsidianmd/obsidian-api)
- Thanks to the Obsidian community for feedback and support

## 🔗 Links

- 📦 [Obsidian Plugin Directory](https://obsidian.md/plugins)
- 💬 [Discussions](https://github.com/yourusername/obsidian-knowledge-builder/discussions)
- 🐛 [Issue Tracker](https://github.com/yourusername/obsidian-knowledge-builder/issues)
- 📧 [Contact](mailto:your.email@example.com)

## 📊 Stats

<p align="center">
  <img src="https://img.shields.io/github/stars/yourusername/obsidian-knowledge-builder?style=social" alt="Stars"/>
  <img src="https://img.shields.io/github/forks/yourusername/obsidian-knowledge-builder?style=social" alt="Forks"/>
</p>

---

<p align="center">
  Made with ❤️ for the Obsidian community
</p>

<p align="center">
  If this plugin helps you, consider <a href="https://www.buymeacoffee.com/yourusername">buying me a coffee</a> ☕
</p>
