## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["React 18 应用"] --> B["展厅导览首页"]
        A --> C["车型陈列页"]
        B --> D["中央年代轴组件"]
        B --> E["国礼车专题组件"]
        B --> F["数据指标面板组件"]
        C --> G["车型筛选栏组件"]
        C --> H["车型卡片墙组件"]
    end
    subgraph "数据层"
        I["内嵌JSON数据"] --> J["年代节点数据"]
        I --> K["国礼车数据"]
        I --> L["指标数据"]
        I --> M["车型数据"]
    end
    A --> I
```

## 2. 技术说明

- 前端：React@18 + Tailwind CSS@3 + Vite
- 初始化工具：Vite
- 后端：无（纯前端）
- 数据库：无（所有数据内嵌为前端JSON常量）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 展厅导览首页：年代轴 + 国礼专题 + 数据指标 |
| /gallery | 车型陈列页：按类别筛选浏览车型卡片 |

## 4. API定义

无后端API，所有数据为前端内嵌静态JSON。

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    TimelineNode {
        string year "年份"
        string title "节点标题"
        string model "代表车型"
        string craftsmanship "工艺突破"
        string socialMemory "社会记忆"
        string image "配图URL"
    }
    NationalGift {
        string id "唯一标识"
        string region "受赠地区"
        string country "受赠国家"
        string recipient "受赠人"
        string model "车型名称"
        string element "车身元素"
        string meaning "寓意"
        string image "配图URL"
    }
    Metric {
        string key "指标键"
        string label "指标名"
        number value "数值"
        string unit "单位"
    }
    BikeModel {
        string id "唯一标识"
        string name "车型名称"
        string category "类别"
        string year "年代"
        string description "工艺特色"
        string image "配图URL"
    }
```

### 5.2 数据初始化

内嵌约12个年代节点（1950-2020）、8条国礼车记录、4项指标、16款车型数据，覆盖四类车型类别。
