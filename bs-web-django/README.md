# 思维导图Web应用 - Django版本

这是一个使用Django 5 + Bootstrap 5 + simpleMindMap实现的思维导图Web应用，完全复刻了原有Vue.js版本的功能。

## 功能特性

### 核心功能
- 🎨 **完整的思维导图编辑**：支持节点创建、编辑、删除、拖拽
- 🎯 **多种布局**：逻辑结构图、思维导图、组织结构图、目录组织图、时间轴、垂直时间轴、鱼骨图
- 🌈 **丰富主题**：20+种预设主题，支持暗黑/明亮模式切换
- 📁 **文件管理**：新建、打开、保存、另存为思维导图文件
- 🛠️ **属性编辑**：实时编辑节点文本、字体、颜色、边框等样式

### 技术特性
- 🐍 **Python 3.11.8**：使用uv进行包管理
- 🎯 **Django 5**：成熟的Python Web框架
- 🎨 **Bootstrap 5**：响应式UI框架
- 🧠 **simpleMindMap**：纯JavaScript思维导图库
- 📱 **纯静态资源**：无需Node.js构建，直接使用预编译资源

## 项目结构

```
bs-web-django/
├── bs_web/                 # Django项目配置
│   ├── settings.py         # 项目设置
│   ├── urls.py            # URL路由
│   └── wsgi.py            # WSGI配置
├── mindmap/                # 思维导图应用
│   ├── views.py           # 视图函数
│   ├── urls.py            # 应用URL
│   └── templates/         # 模板文件
├── templates/              # 项目模板
│   ├── base.html          # 基础模板
│   └── mindmap/
│       └── edit.html      # 编辑页面
├── static/                 # 静态文件（符号链接到../bs-web/static/）
│   ├── css/               # CSS文件
│   ├── js/                # JavaScript文件
│   ├── img/               # 图片资源
│   └── fonts/             # 字体文件
├── saved_mindmaps/         # 保存的思维导图文件
├── db.sqlite3             # SQLite数据库
├── manage.py              # Django管理脚本
├── pyproject.toml         # Python项目配置
└── README.md              # 项目说明
```

## 快速开始

### 1. 环境要求
- Python 3.11.8
- uv（Python包管理器）

### 2. 安装依赖
```bash
# 激活虚拟环境
source .venv/bin/activate

# 使用uv安装依赖
uv pip install -e .
```

### 3. 数据库迁移
```bash
python manage.py migrate
```

### 4. 创建超级用户（可选）
```bash
python manage.py createsuperuser
```

### 5. 启动开发服务器
```bash
python manage.py runserver
```

### 6. 访问应用
打开浏览器访问：http://127.0.0.1:8000/

## API接口

### 文件操作
- `POST /save/` - 保存思维导图
- `GET /list/` - 列出已保存的文件
- `GET /load/<filename>/` - 加载思维导图
- `DELETE /delete/<filename>/` - 删除思维导图

### 导出功能
- `GET /export/<format>/` - 导出思维导图（PNG、PDF、SVG等）

## 配置说明

### 静态文件
项目使用符号链接指向现有的`../bs-web/static/`目录，包含：
- Bootstrap 5 CSS/JS
- simpleMindMap CSS/JS
- Axios HTTP客户端
- 图标字体和图片资源

### 开发设置
- `DEBUG = True`：开发模式
- `STATICFILES_DIRS`：指向static目录
- `LANGUAGE_CODE = 'zh-hans'`：中文界面
- `TIME_ZONE = 'Asia/Shanghai'`：上海时区

### 生产部署
1. 设置`DEBUG = False`
2. 配置`ALLOWED_HOSTS`
3. 运行`python manage.py collectstatic`
4. 使用生产级WSGI服务器（如Gunicorn）
5. 配置反向代理（如Nginx）

## 技术栈

### 后端
- **Django 5**：Web框架
- **SQLite**：数据库（可升级到PostgreSQL）
- **django-bootstrap5**：Bootstrap集成

### 前端
- **Bootstrap 5**：UI框架
- **simpleMindMap**：思维导图核心
- **原生JavaScript**：交互逻辑
- **Axios**：HTTP请求

### 开发工具
- **uv**：Python包管理器
- **Git**：版本控制

## 开发计划

### 已完成
- [x] 项目基础结构
- [x] Django配置和设置
- [x] 模板系统和静态文件
- [x] 思维导图基本功能
- [x] 文件保存/加载API
- [x] 主题和布局切换

### 待完成
- [ ] 用户认证系统
- [ ] 实时协作功能
- [ ] 导出为PNG/PDF/SVG
- [ ] 导入XMind等格式
- [ ] 移动端优化
- [ ] 插件系统扩展

## 许可证

本项目基于MIT许可证开源。

## 贡献

欢迎提交Issue和Pull Request！

## 联系方式

如有问题或建议，请通过项目Issue页面反馈。
