# 培训ROI量化工具 - 部署指南

## 快速开始

### 1. 本地构建

```bash
# 安装依赖
npm install

# 构建生产版本
npm run build

# 构建产物在 dist 文件夹中
```

---

## 部署方案

### 方案一：Vercel（推荐，最简单）

1. 访问 https://vercel.com 并登录
2. 点击 "New Project"
3. 导入 GitHub 仓库或拖拽项目文件夹
4. Vercel 会自动识别配置并部署
5. 获得在线地址，如：`https://your-project.vercel.app`

**特点：**
- ✅ 完全免费
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 每次推送自动部署

---

### 方案二：Netlify

#### 方法一：CLI 部署

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy --prod
```

#### 方法二：拖拽部署

1. 访问 https://app.netlify.com/drop
2. 将 `dist` 文件夹拖入页面
3. 立即获得在线地址

---

### 方案三：GitHub Pages（自动部署）

1. 将代码推送到 GitHub 仓库
2. 进入仓库 Settings → Pages
3. Source 选择 "GitHub Actions"
4. 已配置的工作流会自动部署
5. 访问地址：`https://你的用户名.github.io/仓库名`

**自动部署触发条件：**
- 推送到 main/master 分支
- 合并 Pull Request

---

### 方案四：Docker 部署

#### 本地测试

```bash
# 构建并运行
docker-compose up -d

# 访问 http://localhost:8080
```

#### 服务器部署

```bash
# 构建镜像
docker build -t training-roi .

# 运行容器
docker run -d -p 80:80 --name training-roi training-roi

# 访问 http://服务器IP
```

---

### 方案五：阿里云/腾讯云/华为云服务器

1. **上传文件**
   ```bash
   # 使用 scp 上传 dist 文件夹
   scp -r dist root@你的服务器IP:/var/www/html/
   ```

2. **安装 Nginx**
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install nginx

   # CentOS/RHEL
   sudo yum install nginx
   ```

3. **配置 Nginx**
   ```bash
   # 复制配置文件
   sudo cp nginx.conf /etc/nginx/conf.d/default.conf

   # 测试配置
   sudo nginx -t

   # 重启 Nginx
   sudo systemctl restart nginx
   ```

4. **访问网站**
   - 打开浏览器访问服务器 IP 或域名

---

## 配置文件说明

| 文件 | 用途 |
|------|------|
| `vite.config.ts` | Vite 构建配置 |
| `vercel.json` | Vercel 部署配置 |
| `netlify.toml` | Netlify 部署配置 |
| `Dockerfile` | Docker 镜像构建 |
| `docker-compose.yml` | Docker Compose 配置 |
| `nginx.conf` | Nginx 服务器配置 |
| `.github/workflows/deploy.yml` | GitHub Actions 自动部署 |

---

## 环境变量

如需配置环境变量，创建 `.env` 文件：

```env
# 生产环境
NODE_ENV=production

# API 地址（如有后端）
VITE_API_URL=https://api.example.com
```

---

## 常见问题

### Q: 部署后页面空白？
A: 检查 `vite.config.ts` 中的 `base` 配置是否正确。如果是子路径部署，需要设置为 `./` 或具体路径。

### Q: 刷新页面 404？
A: 确保服务器配置了前端路由回退到 index.html。

### Q: 资源加载失败？
A: 检查网络请求路径是否正确，确保 `base` 配置与实际部署路径一致。

---

## 技术支持

如有问题，请检查：
1. Node.js 版本是否 >= 18
2. npm 依赖是否完整安装
3. 构建命令是否成功执行
4. 服务器配置是否正确
