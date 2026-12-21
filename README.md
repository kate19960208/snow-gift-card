# 雪境星笺 · Snow Gift Card

用一句话定制一张四幕互动圣诞贺卡。粉色丝带盘旋点亮星树，星光聚成礼盒，打开后浮现水晶苹果或自选礼物，最后由羽毛笔写下祝福。

## 用 Codex 制作

下载仓库 ZIP，解压后把包含 SKILL.md 的目录改名为 `snow-gift-card`，放进 `~/.codex/skills/`。在新会话中输入：

> 用 $snow-gift-card 给小鹿做贺卡，十层薄荷绿松树，蓝紫丝绒礼盒，第三幕是心形吊坠，祝福写「愿每一场初雪，都带来好消息」。

## 直接生成

需要 Node.js，无需安装 npm 依赖。在仓库根目录执行：

```sh
node scripts/make.cjs assets/example.json card.html
node scripts/preview.cjs card.html
```

打开终端打印的 localhost 链接。生成器不会覆盖已有文件。想使用原版粉色星树、红金礼盒和水晶球，可以用只含 `{}` 的 JSON 文件替代示例配置。

[示例配置](assets/example.json) · [配色、造型、礼物与祝福参数](SKILL.md)

## 互动

| 按键 | 手势 | 场景 |
| --- | --- | --- |
| 1 | 剪刀手 | 星树点亮 |
| 2 | 握拳 | 礼盒 |
| 3 | 张开五指 | 水晶球或自选礼物 |
| 4 | 伸出食指 | 羽毛笔写祝福 |

也可以点击底部导航。摄像头默认关闭，手势识别在本机运行，请使用 localhost 或 HTTPS 并允许摄像头访问。输出的 HTML 内嵌手势资源、字体及所选图片，分享前请核对昵称、祝福语和图片内容。

## 第三方资源

模板包含 [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) 运行时和手部模型，以及 Great Vibes 字体。字体授权说明随 [HTML 模板](assets/base.html) 保留。
