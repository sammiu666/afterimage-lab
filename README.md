# Afterimage Lab

Afterimage Lab 是一个个人影像实验网站，用来承载旅行照片、生成视频、声音反馈、路线记忆和互动页面。

当前包含：

- 首页图片拖尾实验。
- Travel Film Archive 胶卷主题影集。
- Mist Memory 雨雾影像独立页面。
- About Signal 个人介绍。

## 本地预览

在项目目录启动静态服务：

```bash
python3 -m http.server 4327
```

然后打开：

- `http://127.0.0.1:4327/`
- `http://127.0.0.1:4327/mist.html`
- `http://127.0.0.1:4327/album.html`

## 素材说明

仓库只保留网页运行所需素材：

- `assets/trail/旅行影集/web/`
- `assets/alpine/`
- `assets/mist-storyboard/`
- `assets/mist-video/`

原始大图目录 `assets/trail/旅行影集/图片素材/` 不上传。
