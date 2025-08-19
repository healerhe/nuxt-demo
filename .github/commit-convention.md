## Git 提交信息约定

> 该约定基于 [Angular's commit convention](https://github.com/conventional-changelog/conventional-changelog/tree/master/packages/conventional-changelog-angular)

#### 提交信息检测

提交信息必须与以下正则表达式匹配：

``` js
/^(revert:)?\u3010(feat|fix|style|docs|refactor|chore|test|perf|ci|release|merge|sync)(\(.+\))?\u3011.{1,50}; review by .{1,30}$/
```

#### 提交信息格式

Messages must be matched by the following regex:

```text
【<type>(<scope>)】<summary>; review by <reviewer>
    |        |         |                    |
    │        │         │                    └─⫸ Reviewer in 1-30 characters
    │        │         |
    │        │         └─⫸ Summary in 1-50 characters
    │        │
    │        └─⫸ Commit Scope: template|compiler|language|router|... and so on
    │
    └─⫸ Commit Type: feat|fix|style|docs|refactor|chore|test|perf|ci|release|merge|sync
```

其中 `<type>`、`<summary>` 字段是必填的，`<scope>` 字段是可选的。

##### Type

`<type>` 字段用于说明 commit 的类别，其值必须是以下指定的标识：

- feat: 新功能；
- fix: bug 修复；
- style: 样式的更改，不影响代码逻辑;
- docs: 文档相关的更改；
- refactor: 重构，既不是修复 bug，也不是添加新功能；
- chore: 影像构建打包或者三方依赖项的更改；
- test: 添加缺失的测试或更正现有测试；
- perf: 性能优化的代码更改；
- ci: ci 配置文件或脚本的更改；
- release: 发布相关的更改，比如修改 package.json 的 version;
- merge: 代码合并；
- revert: 回滚指定版本的代码；
- sync: 同步分支的 bug;

##### Scope

`<scope>` 字段用于说明 commit 影响的范围。

##### Summary

`<scope>` 字段用于说明 commit 目的的简短描述，不超过 50 个字符。

#### Revert 回滚

如果当前 commit 是回滚之前的 commit，其 commit message 应该以 `revert: ` 开头，其后跟着上一次的 commit message；

#### 举个例子

根据以上的规范，git commit message 应是以下的格式：

```text
【feat】新增数据加载完成提示; review by zhangsan
【feat(pages)】新增工程列表页; review by zhangsan
【fix】新增数据加载完成提示; review by zhangsan
【fix(toolbar)】修复工具栏选中状态; review by zhangsan
 revert:【feat】新增数据加载完成提示; review by zhangsan
```
