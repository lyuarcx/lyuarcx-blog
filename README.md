# Lyuarcx-Blog

> A personal portfolio and blog starter built with Next.js, shadcn/ui, and MDX.
> 基于 Next.js、shadcn/ui 和 MDX 构建的个人作品集与博客模板。

[English](#english) · [简体中文](#简体中文)

---

## 简体中文

这是一个使用 Next.js 构建的个人网站示例，包含个人主页、项目展示、个人简介/简历和 MDX 博客。你可以基于它替换个人资料、项目和文章，部署为自己的个人网站。

> **注意：** 仓库目前仍包含示例姓名、经历、项目、社交链接和 `public/example.pdf`。公开部署前请替换为你自己的内容。

### 功能

- **首页**：个人介绍、头像、社交入口、PDF 链接、文章和精选项目。
- **个人简介 / 简历**：工作经历、教育背景、技能和语言熟练度。
- **项目展示**：项目简介、技术栈、GitHub 仓库和可选的在线演示链接。
- **MDX 博客**：从 `content/blog/` 读取 `.mdx` 文章，并根据文件名生成文章路径。
- **丰富的 MDX 内容**：代码语法高亮、数学公式（KaTeX）和 GitHub Flavored Markdown（GFM）。
- **主题切换**：支持浅色、深色及跟随系统主题；按 `D` 键可切换主题（输入框等编辑区域中不会触发）。
- **动效与响应式布局**：使用 Motion 添加页面动效，并适配不同屏幕尺寸。

### 项目结构

```text
.
├── app/                    # 页面与路由
│   ├── about/              # 个人简介
│   ├── blog/               # 博客及文章路由
│   ├── projects/           # 项目页面
│   ├── globals.css         # 全局样式
│   ├── layout.tsx          # 根布局
│   └── page.tsx            # 首页
├── components/             # 可复用 UI 组件
│   ├── layout/             # 导航栏、页脚
│   ├── sections/           # 页面区块
│   └── ui/                 # 基础 UI 组件
├── content/
│   └── blog/               # MDX 博客文章
├── lib/                    # 工具函数与博客数据逻辑
├── public/                 # 静态资源
├── mdx-components.tsx      # MDX 组件配置
├── next.config.ts          # Next.js 配置
├── package.json            # 项目脚本与依赖
├── pnpm-lock.yaml          # pnpm 锁文件
├── tsconfig.json           # TypeScript 配置
└── README.md               # 项目文档
```

### 技术栈

- [Next.js 16](https://nextjs.org/) 与 React 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/) 与 [shadcn/ui](https://ui.shadcn.com/)
- [Motion](https://motion.dev/) 与 [remixicon](https://remixicon.com/)
- MDX、`remark-gfm`、`remark-math`、KaTeX、`rehype-pretty-code` 和 Shiki
- [pnpm](https://pnpm.io/) 管理依赖

### 本地运行

**环境要求：** Node.js 20.9 或更高版本，以及 pnpm。

```bash
git clone https://github.com/lyuarcx/lyuarcx-portfolio.git
cd lyuarcx-portfolio
pnpm install
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

常用命令：

| 命令             | 说明                                  |
| ---------------- | ------------------------------------- |
| `pnpm dev`       | 启动本地开发服务器                    |
| `pnpm build`     | 创建生产构建                          |
| `pnpm start`     | 启动生产服务器（先运行 `pnpm build`） |
| `pnpm lint`      | 使用 Biome 检查代码                   |
| `pnpm typecheck` | 运行 TypeScript 类型检查              |
| `pnpm format`    | 使用 Biome 格式化代码                 |

### 页面路由

| 路径           | 页面                                   |
| -------------- | -------------------------------------- |
| `/`            | 首页、精选项目和最新文章               |
| `/about`       | 个人简介与简历                         |
| `/projects`    | 项目列表                               |
| `/blog`        | 博客文章列表                           |
| `/blog/<slug>` | 单篇博客文章；`<slug>` 来自 MDX 文件名 |

### 个性化配置

1. **首页**：编辑 `components/sections/hero.tsx` 中的头像、简介、PDF 路径和社交链接。
1. **个人资料**：编辑 `app/about/page.tsx` 中的 `RESUME_DATA`，更新个人信息、工作经历、项目、技能、教育经历和语言熟练度。
1. **项目列表**：编辑 `components/sections/project.tsx` 中的 `AllProjects`，替换项目名称、介绍、技术栈、仓库地址和演示地址。
1. **导航和页脚**：按需修改 `components/layout/navbar.tsx` 与 `components/layout/footer.tsx`。
1. **简历 PDF**：将自己的 PDF 放入 `public/`，并把主页和个人资料中的 PDF 路径更新为对应的公开路径。仓库中的 `public/example.pdf` 仅为示例文件。
1. **站点元信息**：检查并修改 `app/layout.tsx` 中的站点标题、描述等元数据。

### 精选项目

本站首页的**Selected Work**区块由 `app/page.tsx` 中的 `ProjectsBlock` 组件控制，通过 `slugs` 数组指定要展示的项目。个人资料界面的**Featured Projects**区块由`app/about/page.tsx`中的`slugs`数组控制：

```tsx
<ProjectsBlock slugs={["portfolio", "AI Chat", "task-manager"]} />;
```
```tsx
const slugs = ["portfolio", "AI Chat", "task-manager", "api-gateway"];
```

每个项目的`slug`在`components/sections/project.tsx` 中的 `AllProjects`编辑和查看。

### 编写 MDX 博客

在 `content/blog/` 下新建 `.mdx` 文件。文件名会成为文章 slug；在文章中导出 `metadata` 作为列表和文章页使用的元数据：

```mdx
export const metadata = {
  title: "文章标题",
  description: "文章摘要",
  date: "2026-01-15",
  updated: "2026-01-20",
  tags: ["Next.js", "MDX"],
  category: "开发",
  author: "你的名字",
};

# 文章标题

正文支持 **Markdown** 和 MDX。
```

支持 GFM 表格、删除线、任务列表等语法，也可以在代码围栏中指定语言以启用语法高亮：

````md
```ts
const greeting: string = "Hello, MDX!";
```
````

数学公式使用 `$...$`（行内）或 `$$...$$`（块级）书写：

```md
行内公式：$E = mc^2$

$$
\int_0^1 x^2\,dx = \frac{1}{3}
$$
```

MDX 插件配置位于 `next.config.ts`。文章加载与元数据读取逻辑位于 `lib/blog.ts`。

### 部署

项目可部署到支持 Next.js 的平台，例如[Vercel](https://vercel.com)。如需自行部署，可运行 `pnpm build` 后使用 `pnpm start` 启动生产服务。部署前请确认个人内容、PDF 和外部链接均已更新。

你可以一键将属于你自己的**lyuarcx-blog**版本部署到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Flyuarcx%2Flyuarcx-blog&project-name=lyuarcx-blog&repository-name=lyuarcx-blog)

### 开源许可

[MIT license](./LICENSE.md)

---

## English

A personal website starter built with Next.js. It includes a home page, project showcase, about/resume page, and an MDX-powered blog. Replace the sample profile, projects, and articles to make it your own.

> **Note:** The repository still contains sample profile details, experience, projects, social links, and `public/example.pdf`. Replace them with your own content before deploying publicly.

### Features

- **Home page** with an introduction, avatar, social links, PDF link, recent posts, and featured projects.
- **About / resume page** covering work experience, education, skills, and language proficiency.
- **Project showcase** with descriptions, tech stacks, GitHub repositories, and optional live demos.
- **MDX blog** that loads `.mdx` posts from `content/blog/` and derives each post path from its filename.
- **MDX enhancements**: code syntax highlighting, math rendering with KaTeX, and GitHub Flavored Markdown (GFM).
- **Theme switching** for light, dark, and system themes. Press `D` to toggle themes; the shortcut is ignored while editing text fields.
- **Motion and responsive layouts** for page animations and different screen sizes.

### Project Structure

```text
.
├── app/                    # Pages and routes
│   ├── about/              # About page
│   ├── blog/               # Blog and post routes
│   ├── projects/           # Projects page
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/             # Reusable UI components
│   ├── layout/             # Navbar and footer
│   ├── sections/           # Page sections
│   └── ui/                 # Base UI components
├── content/
│   └── blog/               # MDX blog posts
├── lib/                    # Utilities and blog data logic
├── public/                 # Static assets
├── mdx-components.tsx      # MDX component configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Project scripts and dependencies
├── pnpm-lock.yaml          # pnpm lockfile
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

### Tech stack

- [Next.js 16](https://nextjs.org/) and React 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/)
- [Motion](https://motion.dev/) and [next-themes](https://github.com/pacocoursey/next-themes)
- MDX, `remark-gfm`, `remark-math`, KaTeX, `rehype-pretty-code`, and Shiki
- [pnpm](https://pnpm.io/) for package management

### Getting started

**Prerequisites:** Node.js 20.9 or later and pnpm.

```bash
git clone https://github.com/lyuarcx/lyuarcx-portfolio.git
cd lyuarcx-portfolio
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

Available scripts:

| Command          | Description                                          |
| ---------------- | ---------------------------------------------------- |
| `pnpm dev`       | Start the local development server                   |
| `pnpm build`     | Create a production build                            |
| `pnpm start`     | Start the production server (run `pnpm build` first) |
| `pnpm lint`      | Check the code with Biome                            |
| `pnpm typecheck` | Run the TypeScript type checker                      |
| `pnpm format`    | Format the code with Biome                           |

### Routes

| Path           | Page                                                          |
| -------------- | ------------------------------------------------------------- |
| `/`            | Home, featured projects, and recent posts                     |
| `/about`       | About and resume                                              |
| `/projects`    | Project listing                                               |
| `/blog`        | Blog index                                                    |
| `/blog/<slug>` | An individual post; `<slug>` is derived from the MDX filename |

### Customize the site

1. **Home page:** Update the avatar, introduction, PDF path, and social links in `components/sections/hero.tsx`.
2. **Personal profile:** Edit `RESUME_DATA` in `app/about/page.tsx` to update your profile, experience, projects, skills, education, and language proficiency.
3. **Projects:** Replace the entries in `AllProjects` in `components/sections/project.tsx`, including project descriptions, technologies, repository URLs, and demo URLs.
4. **Navigation and footer:** Customize `components/layout/navbar.tsx` and `components/layout/footer.tsx` as needed.
5. **Resume PDF:** Add your PDF to `public/` and update the PDF paths on the home and about pages. `public/example.pdf` is a sample file.
6. **Site metadata:** Review and update the title, description, and other metadata in `app/layout.tsx`.

### Featured Projects

The **Selected Work** section on the homepage is controlled by the `ProjectsBlock` component in `app/page.tsx`, which specifies the projects to display via the `slugs` array. The **Featured Projects** section on the profile page is controlled by the `slugs` array in `app/about/page.tsx`:

```tsx
<ProjectsBlock slugs={["portfolio", "AI Chat", "task-manager"]} />;
```
```tsx
const slugs = ["portfolio", "AI Chat", "task-manager", "api-gateway"];
```

Each project's `slug` is defined and can be viewed in `AllProjects` inside `components/sections/project.tsx`.

### Writing an MDX post

Create a `.mdx` file in `content/blog/`. Its filename becomes the post slug. Export a `metadata` object for the post list and detail page:

```mdx
export const metadata = {
  title: "Your post title",
  description: "A short summary",
  date: "2026-01-15",
  updated: "2026-01-20",
  tags: ["Next.js", "MDX"],
  category: "Development",
  author: "Your name",
};

# Your post title

Write your content with **Markdown** and MDX.
```

GFM tables, strikethrough, task lists, and other supported GFM syntax are available. Add a language identifier to a fenced code block for syntax highlighting:

````md
```ts
const greeting: string = "Hello, MDX!";
```
````

Use `$...$` for inline math and `$$...$$` for display math:

```md
Inline math: $E = mc^2$

$$
\int_0^1 x^2\,dx = \frac{1}{3}
$$
```

MDX plugins are configured in `next.config.ts`. Post loading and metadata retrieval are implemented in `lib/blog.ts`.

### Deployment

The project can be deployed to any platform that supports Next.js, such as [Vercel](https://vercel.com). For a self-managed deployment, run `pnpm build` and then `pnpm start`. Make sure to update your personal content, PDF, and external links before deploying.

You can deploy your own version of the **lyuarcx-blog** to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Flyuarcx%2Flyuarcx-blog&project-name=lyuarcx-blog&repository-name=lyuarcx-blog)

### License

[MIT license](./LICENSE.md)
