# <div align="left">SQLine</div>

![Typescript version](https://img.shields.io/badge/typescript-6.0.3-blue.svg) ![Vscode version](https://img.shields.io/badge/vscode-1.105.0-blue.svg) ![Version](https://img.shields.io/badge/version-0.0.1-green.svg)

<a href="https://github.com/tqd9563/SQLine/blob/main/README.md"><kbd>&nbsp; English &nbsp;</kbd></a>&ensp;|&ensp;<kbd>&nbsp; 简体中文 &nbsp;</kbd>

## 简介

将多行 SQL 文本压缩成单行字符串，可直接粘贴到 HTTP 请求体、JSON 字段、YAML 配置等任何换行会导致出错的地方。

压缩结果会**自动复制到剪贴板**，编辑器里的原始 SQL 保持不变。

## 使用方法

1. 选中需要压缩的 SQL 文本。
2. 通过任意一种方式触发命令：
   - 命令面板 → `SQLine: Compress SQL to One Line`
   - 右键选中区域 → `SQLine: Compress SQL to One Line`
   - 快捷键 → `Ctrl + Shift + L`
3. 通知栏会显示压缩前后的字符数和结果预览，之后用 `Ctrl + V` 粘贴到任意位置。

> **关于快捷键：** `Ctrl + Shift + L` 在 VS Code 默认键位中是「选择所有匹配项」。如果你需要保留该功能，可通过 `首选项: 打开键盘快捷方式` 搜索 `sqline.compressSql` 重新绑定。

## 压缩规则

| 规则 | 压缩前 | 压缩后 |
| --- | --- | --- |
| CRLF 统一为 LF | `SELECT 1\r\n` | `SELECT 1` |
| 换行符和制表符转为空格 | `SELECT *\n\tFROM t` | `SELECT * FROM t` |
| 连续空格合并为一个 | `SELECT      *` | `SELECT *` |
| 去除首尾空白 | `  SELECT 1  ` | `SELECT 1` |

示例：

```sql
SELECT
    user_id,
    COUNT(*) AS cnt
FROM
    events
WHERE
    dt = '2026-07-30'
GROUP BY
    user_id
```

压缩为：

```
SELECT user_id, COUNT(*) AS cnt FROM events WHERE dt = '2026-07-30' GROUP BY user_id
```

## 功能特性

- [x] 纯文本处理，不解析 SQL 语法，因此不受方言限制
- [x] 结果写入剪贴板，编辑器中的原始 SQL 保持格式不变
- [x] 支持命令面板、右键菜单、快捷键三种触发方式

## 更新日志

[0.0.1] - 2026-07-30

初始版本发布。

## 许可证

本项目采用 MIT 许可证进行许可。
