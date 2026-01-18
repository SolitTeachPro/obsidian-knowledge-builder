import { App, Editor, MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting, TFile, TFolder } from 'obsidian';

interface KnowledgeBuilderSettings {
	createOverviewNote: boolean;
	useRelativePaths: boolean;
	mocSuffix: string;
}

const DEFAULT_SETTINGS: KnowledgeBuilderSettings = {
	createOverviewNote: true,
	useRelativePaths: false,
	mocSuffix: ' MOC'
}

interface MarkdownNode {
	level: number;
	title: string;
	lineNum: number;
	children: MarkdownNode[];
	listItems: string[];
	parent: MarkdownNode | null;
}

export default class KnowledgeBuilderPlugin extends Plugin {
	settings: KnowledgeBuilderSettings;

	async onload() {
		await this.loadSettings();

		// 添加功能区图标
		this.addRibbonIcon('pyramid', 'Build Knowledge Base', (evt: MouseEvent) => {
			new KnowledgeBuilderModal(this.app, this).open();
		});

		// 添加命令
		this.addCommand({
			id: 'build-knowledge-base',
			name: 'Build knowledge base from current file',
			editorCallback: (editor: Editor, view: MarkdownView) => {
				this.buildKnowledgeBase(view.file);
			}
		});

		// 添加上下文菜单
		this.registerEvent(
			this.app.workspace.on('file-menu', (menu, file) => {
				if (file instanceof TFile && file.extension === 'md') {
					menu.addItem((item) => {
						item
							.setTitle('Build knowledge base')
							.setIcon('pyramid')
							.onClick(async () => {
								await this.buildKnowledgeBase(file);
							});
					});
				}
			})
		);

		// 添加设置标签
		this.addSettingTab(new KnowledgeBuilderSettingTab(this.app, this));
	}

	onunload() {
		
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	async buildKnowledgeBase(file: TFile | null) {
		if (!file) {
			new Notice('Please select a markdown file first');
			return;
		}

		try {
			new Notice('Building knowledge base...');
			
			// 读取文件内容
			const content = await this.app.vault.read(file);
			
			// 解析Markdown结构
			const root = this.parseMarkdown(content);
			
			// 统计信息
			const stats = this.countNodes(root);
			
			// 获取基础路径（文件所在文件夹）
			const basePath = file.parent;
			if (!basePath) {
				new Notice('Error: Could not determine base path');
				return;
			}
			
			// 创建文件夹结构
			await this.createFolderStructure(root, basePath);
			
			// 创建原子笔记
			const mocToAtoms = await this.createAtomicNotes(root, basePath);
			
			// 填充MOC文件
			await this.fillMocFiles(mocToAtoms);
			
			// 创建总览笔记
			if (this.settings.createOverviewNote) {
				await this.createOverviewNote(root, basePath, file.basename);
			}
			
			new Notice(`✅ Knowledge base created! MOCs: ${stats.leafCount}, Atomic notes: ${stats.listItems}`);
			
		} catch (error) {
			console.error('Error building knowledge base:', error);
			new Notice(`Error: ${error.message}`);
		}
	}

	parseMarkdown(content: string): MarkdownNode {
		const lines = content.split('\n');
		const root: MarkdownNode = {
			level: 0,
			title: '',
			lineNum: 0,
			children: [],
			listItems: [],
			parent: null
		};
		
		let currentNode = root;
		const nodeStack: MarkdownNode[] = [root];
		
		for (let i = 0; i < lines.length; i++) {
			const line = lines[i];
			
			// 检测标题
			const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
			if (headingMatch) {
				const level = headingMatch[1].length;
				const title = headingMatch[2].trim();
				
				const newNode: MarkdownNode = {
					level,
					title,
					lineNum: i + 1,
					children: [],
					listItems: [],
					parent: null
				};
				
				// 找到正确的父节点
				while (nodeStack.length > 0 && nodeStack[nodeStack.length - 1].level >= level) {
					nodeStack.pop();
				}
				
				const parent = nodeStack[nodeStack.length - 1];
				newNode.parent = parent;
				parent.children.push(newNode);
				
				nodeStack.push(newNode);
				currentNode = newNode;
			}
			// 检测列表项
			else if (line.match(/^\s*[-*]\s+\*\*/) || line.match(/^\s*[-*]\s+/) || line.match(/^\s*\d+\.\s+\*\*/)) {
				let itemText = line.replace(/^\s*[-*\d.]+\s*/, '').trim();
				itemText = itemText.replace(/\*\*([^*]+)\*\*/g, '$1'); // 移除加粗
				itemText = itemText.replace(/[:：]$/, ''); // 移除末尾冒号
				
				if (itemText && currentNode !== root) {
					currentNode.listItems.push(itemText);
				}
			}
		}
		
		return root;
	}

	countNodes(root: MarkdownNode): { total: number; leafCount: number; listItems: number } {
		let total = 0;
		let leafCount = 0;
		let listItems = 0;
		
		const count = (node: MarkdownNode) => {
			if (node.title) {
				total++;
				if (node.children.length === 0) {
					leafCount++;
				}
				listItems += node.listItems.length;
			}
			node.children.forEach(count);
		};
		
		count(root);
		return { total, leafCount, listItems };
	}

	async createFolderStructure(root: MarkdownNode, basePath: TFolder) {
		const processNode = async (node: MarkdownNode, currentPath: TFolder) => {
			if (!node.title) {
				for (const child of node.children) {
					await processNode(child, currentPath);
				}
				return;
			}
			
			const folderName = this.sanitizeFilename(node.title);
			const folderPath = `${currentPath.path}/${folderName}`;
			
			// 创建文件夹
			if (!this.app.vault.getAbstractFileByPath(folderPath)) {
				await this.app.vault.createFolder(folderPath);
			}
			
			const folder = this.app.vault.getAbstractFileByPath(folderPath) as TFolder;
			
			// 如果是叶子节点，创建MOC文件
			if (node.children.length === 0) {
				const mocName = `${folderName}${this.settings.mocSuffix}.md`;
				const mocPath = `${folderPath}/${mocName}`;
				
				if (!this.app.vault.getAbstractFileByPath(mocPath)) {
					await this.app.vault.create(mocPath, '');
				}
			}
			
			// 递归处理子节点
			for (const child of node.children) {
				await processNode(child, folder);
			}
		};
		
		for (const child of root.children) {
			await processNode(child, basePath);
		}
	}

	async createAtomicNotes(root: MarkdownNode, basePath: TFolder): Promise<Map<string, string[]>> {
		const mocToAtoms = new Map<string, string[]>();
		
		const processNode = async (node: MarkdownNode, currentPath: TFolder) => {
			if (!node.title) {
				for (const child of node.children) {
					await processNode(child, currentPath);
				}
				return;
			}
			
			const folderName = this.sanitizeFilename(node.title);
			const folderPath = `${currentPath.path}/${folderName}`;
			
			// 如果是叶子节点且有列表项
			if (node.children.length === 0 && node.listItems.length > 0) {
				const atomicNotes: string[] = [];
				
				for (const item of node.listItems) {
					const noteName = this.sanitizeFilename(item);
					const notePath = `${folderPath}/${noteName}.md`;
					
					if (!this.app.vault.getAbstractFileByPath(notePath)) {
						await this.app.vault.create(notePath, '');
					}
					
					atomicNotes.push(noteName);
				}
				
				const mocPath = `${folderPath}/${folderName}${this.settings.mocSuffix}.md`;
				mocToAtoms.set(mocPath, atomicNotes);
			}
			
			// 递归处理子节点
			const folder = this.app.vault.getAbstractFileByPath(folderPath) as TFolder;
			if (folder) {
				for (const child of node.children) {
					await processNode(child, folder);
				}
			}
		};
		
		for (const child of root.children) {
			await processNode(child, basePath);
		}
		
		return mocToAtoms;
	}

	async fillMocFiles(mocToAtoms: Map<string, string[]>) {
		for (const [mocPath, atoms] of mocToAtoms.entries()) {
			const file = this.app.vault.getAbstractFileByPath(mocPath) as TFile;
			if (file) {
				const content = atoms.map(atom => `- [[${atom}]]`).join('\n');
				await this.app.vault.modify(file, content);
			}
		}
	}

	async createOverviewNote(root: MarkdownNode, basePath: TFolder, knowledgeTopic: string) {
		const h2ToMocs = this.collectAllMocs(root);
		
		const overviewName = `${knowledgeTopic} 总览.md`;
		const overviewPath = `${basePath.path}/${overviewName}`;
		
		let content = `# ${knowledgeTopic} 学习总览\n\n`;
		content += `这是我的系统性学习 ${knowledgeTopic} 的知识中心。所有核心模块的入口都可以在这里找到。\n\n`;
		content += `## 核心模块导航\n\n`;
		
		for (const [h2Title, mocs] of h2ToMocs.entries()) {
			content += `### ${h2Title}\n`;
			if (mocs.length > 0) {
				for (const moc of mocs) {
					if (this.settings.useRelativePaths) {
						content += `- [[${moc}]]\n`;
					} else {
						const fullPath = this.buildFullPath(h2Title, moc);
						content += `- [[${fullPath}]]\n`;
					}
				}
			} else {
				content += '（暂无内容）\n';
			}
			content += '\n';
		}
		
		const existingFile = this.app.vault.getAbstractFileByPath(overviewPath) as TFile;
		if (existingFile) {
			await this.app.vault.modify(existingFile, content);
		} else {
			await this.app.vault.create(overviewPath, content);
		}
	}

	collectAllMocs(root: MarkdownNode): Map<string, string[]> {
		const h2ToMocs = new Map<string, string[]>();
		
		for (const h2Node of root.children) {
			const h2Title = this.sanitizeFilename(h2Node.title);
			const mocs: string[] = [];
			
			const collectLeafMocs = (node: MarkdownNode) => {
				if (node.children.length === 0 && node.title) {
					const mocName = `${this.sanitizeFilename(node.title)}${this.settings.mocSuffix}`;
					mocs.push(mocName);
				} else {
					node.children.forEach(collectLeafMocs);
				}
			};
			
			collectLeafMocs(h2Node);
			h2ToMocs.set(h2Title, mocs);
		}
		
		return h2ToMocs;
	}

	buildFullPath(h2Title: string, mocName: string): string {
		// 简化版本，实际应该递归构建完整路径
		return mocName;
	}

	sanitizeFilename(name: string): string {
		// 移除Markdown标题符号
		name = name.replace(/^#+\s*/, '');
		
		// 替换非法字符
		name = name.replace(/[<>:"/\\|?*]/g, '');
		
		// 移除首尾空白
		name = name.trim();
		
		// 限制长度
		if (name.length > 200) {
			name = name.substring(0, 50) + '...';
		}
		
		return name;
	}
}

class KnowledgeBuilderModal extends Modal {
	plugin: KnowledgeBuilderPlugin;

	constructor(app: App, plugin: KnowledgeBuilderPlugin) {
		super(app);
		this.plugin = plugin;
	}

	onOpen() {
		const { contentEl } = this;
		contentEl.empty();
		
		contentEl.createEl('h2', { text: '🏗️ Knowledge Base Builder' });
		
		contentEl.createEl('p', { 
			text: 'This plugin will automatically build a knowledge base from your markdown outline:' 
		});
		
		const ul = contentEl.createEl('ul');
		ul.createEl('li', { text: '📁 Create nested folder structure' });
		ul.createEl('li', { text: '🗺️ Generate MOC (Map of Content) files' });
		ul.createEl('li', { text: '📝 Create atomic notes from list items' });
		ul.createEl('li', { text: '🔗 Fill MOC files with bidirectional links' });
		ul.createEl('li', { text: '📚 Create an overview note' });
		
		contentEl.createEl('p', { 
			text: 'To get started, open a markdown file with your outline and run the "Build knowledge base" command.' 
		});
		
		const buttonContainer = contentEl.createDiv({ cls: 'modal-button-container' });
		
		new Setting(buttonContainer)
			.addButton(btn => btn
				.setButtonText('Build from active file')
				.setCta()
				.onClick(async () => {
					const activeFile = this.app.workspace.getActiveFile();
					await this.plugin.buildKnowledgeBase(activeFile);
					this.close();
				}))
			.addButton(btn => btn
				.setButtonText('Close')
				.onClick(() => {
					this.close();
				}));
	}

	onClose() {
		const { contentEl } = this;
		contentEl.empty();
	}
}

class KnowledgeBuilderSettingTab extends PluginSettingTab {
	plugin: KnowledgeBuilderPlugin;

	constructor(app: App, plugin: KnowledgeBuilderPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		containerEl.createEl('h2', { text: 'Knowledge Base Builder Settings' });

		new Setting(containerEl)
			.setName('Create overview note')
			.setDesc('Automatically create an overview note with links to all MOC files')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.createOverviewNote)
				.onChange(async (value) => {
					this.plugin.settings.createOverviewNote = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Use relative paths')
			.setDesc('Use relative paths in the overview note links instead of absolute paths')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.useRelativePaths)
				.onChange(async (value) => {
					this.plugin.settings.useRelativePaths = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('MOC suffix')
			.setDesc('The suffix to add to MOC file names (default: " MOC")')
			.addText(text => text
				.setPlaceholder(' MOC')
				.setValue(this.plugin.settings.mocSuffix)
				.onChange(async (value) => {
					this.plugin.settings.mocSuffix = value;
					await this.plugin.saveSettings();
				}));
	}
}
