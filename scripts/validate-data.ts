import {
  timelineData,
  nationalGiftData,
  bikeModelData,
  tourRoutes,
  metricData,
  regions,
  bikeCategories,
  type TimelineNode,
  type NationalGift,
  type BikeModel,
  type TourRoute,
  type Metric,
} from "../src/data/museumData";
import {
  createLogger,
  isNonEmptyString,
  isFourDigitYear,
  printReport,
  exitWithSummary,
} from "./_shared";

const SCOPE_TIMELINE = "年代轴";
const SCOPE_GIFT = "国礼专题";
const SCOPE_BIKE = "车型陈列";
const SCOPE_ROUTE = "导览路线";
const SCOPE_METRIC = "数据指标";

const tlLogger = createLogger();
const giftLogger = createLogger();
const bikeLogger = createLogger();
const routeLogger = createLogger();
const metricLogger = createLogger();

function validateTimeline() {
  const seenYears = new Set<string>();
  (timelineData as unknown[]).forEach((raw, idx) => {
    const node = raw as TimelineNode;
    const id = node.year || String(idx);

    if (!node.year) {
      tlLogger.error(SCOPE_TIMELINE, id, "year", "缺少 year 字段");
    } else if (!isFourDigitYear(node.year)) {
      tlLogger.error(
        SCOPE_TIMELINE,
        id,
        "year",
        `年份格式异常：${node.year}，需为 4 位数字`,
      );
    } else if (seenYears.has(node.year)) {
      tlLogger.error(SCOPE_TIMELINE, id, "year", `年份重复：${node.year}`);
    } else {
      seenYears.add(node.year);
    }

    if (!isNonEmptyString(node.title)) {
      tlLogger.error(SCOPE_TIMELINE, id, "title", "缺少标题");
    } else if (node.title.length > 30) {
      tlLogger.warn(
        SCOPE_TIMELINE,
        id,
        "title",
        `标题过长（${node.title.length}），建议 ≤30 字`,
      );
    }

    if (!isNonEmptyString(node.model)) {
      tlLogger.error(SCOPE_TIMELINE, id, "model", "缺少代表车型");
    }

    if (!isNonEmptyString(node.craftsmanship)) {
      tlLogger.error(SCOPE_TIMELINE, id, "craftsmanship", "缺少工艺突破描述");
    }

    if (!isNonEmptyString(node.socialMemory)) {
      tlLogger.error(SCOPE_TIMELINE, id, "socialMemory", "缺少社会记忆描述");
    }

    if (!isNonEmptyString(node.image)) {
      tlLogger.error(SCOPE_TIMELINE, id, "image", "缺少配图 URL");
    }
  });

  const ordered = timelineData.every(
    (n, i) => i === 0 || Number(n.year) >= Number(timelineData[i - 1].year),
  );
  if (!ordered) {
    tlLogger.warn(
      SCOPE_TIMELINE,
      "GLOBAL",
      "order",
      "节点未按年份升序排列，建议排序",
    );
  }
}

function validateGifts() {
  const seenIds = new Set<string>();
  const validRegions = new Set(regions as unknown as string[]);
  (nationalGiftData as unknown[]).forEach((raw, idx) => {
    const gift = raw as NationalGift;
    const id = gift.id || String(idx);

    if (!isNonEmptyString(gift.id)) {
      giftLogger.error(SCOPE_GIFT, String(idx), "id", "缺少唯一 id");
    } else if (seenIds.has(gift.id)) {
      giftLogger.error(SCOPE_GIFT, id, "id", `id 重复：${gift.id}`);
    } else {
      seenIds.add(gift.id);
    }

    if (!isNonEmptyString(gift.region)) {
      giftLogger.error(SCOPE_GIFT, id, "region", "缺少受赠地区");
    } else if (!validRegions.has(gift.region)) {
      giftLogger.error(
        SCOPE_GIFT,
        id,
        "region",
        `地区不在合法列表中：${gift.region}（合法：${Array.from(validRegions).join("、")}）`,
      );
    }

    if (!isNonEmptyString(gift.country)) {
      giftLogger.error(SCOPE_GIFT, id, "country", "缺少受赠国家");
    }

    if (!isNonEmptyString(gift.recipient)) {
      giftLogger.error(SCOPE_GIFT, id, "recipient", "缺少受赠人");
    }

    if (!isNonEmptyString(gift.model)) {
      giftLogger.error(SCOPE_GIFT, id, "model", "缺少车型名称");
    }

    if (!isNonEmptyString(gift.element)) {
      giftLogger.error(SCOPE_GIFT, id, "element", "缺少车身元素描述");
    }

    if (!isNonEmptyString(gift.meaning)) {
      giftLogger.error(SCOPE_GIFT, id, "meaning", "缺少文化寓意描述");
    }

    if (!isNonEmptyString(gift.image)) {
      giftLogger.error(SCOPE_GIFT, id, "image", "缺少配图 URL");
    }
  });
}

function validateBikes() {
  const seenIds = new Set<string>();
  const validCats = new Set(bikeCategories as unknown as string[]);
  (bikeModelData as unknown[]).forEach((raw, idx) => {
    const bike = raw as BikeModel;
    const id = bike.id || String(idx);

    if (!isNonEmptyString(bike.id)) {
      bikeLogger.error(SCOPE_BIKE, String(idx), "id", "缺少唯一 id");
    } else if (seenIds.has(bike.id)) {
      bikeLogger.error(SCOPE_BIKE, id, "id", `id 重复：${bike.id}`);
    } else {
      seenIds.add(bike.id);
    }

    if (!isNonEmptyString(bike.name)) {
      bikeLogger.error(SCOPE_BIKE, id, "name", "缺少车型名称");
    }

    if (!isNonEmptyString(bike.category)) {
      bikeLogger.error(SCOPE_BIKE, id, "category", "缺少车型分类");
    } else if (!validCats.has(bike.category)) {
      bikeLogger.error(
        SCOPE_BIKE,
        id,
        "category",
        `分类不在合法列表中：${bike.category}（合法：${Array.from(validCats).join("、")}）`,
      );
    }

    if (!isNonEmptyString(bike.year)) {
      bikeLogger.error(SCOPE_BIKE, id, "year", "缺少年代");
    } else if (!isFourDigitYear(bike.year)) {
      bikeLogger.error(SCOPE_BIKE, id, "year", `年份格式异常：${bike.year}`);
    }

    if (!isNonEmptyString(bike.description)) {
      bikeLogger.error(SCOPE_BIKE, id, "description", "缺少简介描述");
    } else if (bike.description.length > 60) {
      bikeLogger.warn(
        SCOPE_BIKE,
        id,
        "description",
        `简介过长（${bike.description.length}），建议 ≤60 字`,
      );
    }

    if (!isNonEmptyString(bike.image)) {
      bikeLogger.error(SCOPE_BIKE, id, "image", "缺少配图 URL");
    }

    if (!isNonEmptyString(bike.details)) {
      bikeLogger.error(SCOPE_BIKE, id, "details", "缺少详细工艺描述");
    }
  });
}

function validateRoutes() {
  const seenIds = new Set<string>();
  const validYears = new Set(timelineData.map((n) => n.year));
  const validGiftIds = new Set(nationalGiftData.map((g) => g.id));
  const validBikeIds = new Set(bikeModelData.map((b) => b.id));

  (tourRoutes as unknown[]).forEach((raw, idx) => {
    const route = raw as TourRoute;
    const id = route.id || String(idx);

    if (!isNonEmptyString(route.id)) {
      routeLogger.error(SCOPE_ROUTE, String(idx), "id", "缺少唯一 id");
    } else if (seenIds.has(route.id)) {
      routeLogger.error(SCOPE_ROUTE, id, "id", `id 重复：${route.id}`);
    } else {
      seenIds.add(route.id);
    }

    if (!isNonEmptyString(route.name)) {
      routeLogger.error(SCOPE_ROUTE, id, "name", "缺少路线名称");
    }

    if (!isNonEmptyString(route.description)) {
      routeLogger.error(SCOPE_ROUTE, id, "description", "缺少路线描述");
    }

    if (
      !isNonEmptyString(route.color) ||
      !/^#[0-9A-Fa-f]{6}$/.test(route.color)
    ) {
      routeLogger.error(
        SCOPE_ROUTE,
        id,
        "color",
        `颜色格式需为 #RRGGBB，当前：${route.color}`,
      );
    }

    if (
      !Array.isArray(route.timelineYears) ||
      route.timelineYears.length === 0
    ) {
      routeLogger.warn(SCOPE_ROUTE, id, "timelineYears", "未关联任何年代节点");
    } else {
      route.timelineYears.forEach((y) => {
        if (!validYears.has(y)) {
          routeLogger.error(
            SCOPE_ROUTE,
            id,
            "timelineYears",
            `引用的年代不存在：${y}`,
          );
        }
      });
    }

    if (!Array.isArray(route.giftIds)) {
      routeLogger.error(SCOPE_ROUTE, id, "giftIds", "giftIds 需为数组");
    } else {
      route.giftIds.forEach((gid) => {
        if (!validGiftIds.has(gid)) {
          routeLogger.error(
            SCOPE_ROUTE,
            id,
            "giftIds",
            `引用的国礼 id 不存在：${gid}`,
          );
        }
      });
    }

    if (!Array.isArray(route.bikeIds)) {
      routeLogger.error(SCOPE_ROUTE, id, "bikeIds", "bikeIds 需为数组");
    } else {
      route.bikeIds.forEach((bid) => {
        if (!validBikeIds.has(bid)) {
          routeLogger.error(
            SCOPE_ROUTE,
            id,
            "bikeIds",
            `引用的车型 id 不存在：${bid}`,
          );
        }
      });
    }
  });
}

function validateMetrics() {
  const seenKeys = new Set<string>();
  (metricData as unknown[]).forEach((raw, idx) => {
    const metric = raw as Metric;
    const id = metric.key || String(idx);

    if (!isNonEmptyString(metric.key)) {
      metricLogger.error(SCOPE_METRIC, String(idx), "key", "缺少 key");
    } else if (seenKeys.has(metric.key)) {
      metricLogger.error(SCOPE_METRIC, id, "key", `key 重复：${metric.key}`);
    } else {
      seenKeys.add(metric.key);
    }

    if (!isNonEmptyString(metric.label)) {
      metricLogger.error(SCOPE_METRIC, id, "label", "缺少指标名");
    }

    if (typeof metric.value !== "number") {
      metricLogger.error(
        SCOPE_METRIC,
        id,
        "value",
        `数值类型错误，应为 number`,
      );
    } else if (metric.value < 0) {
      metricLogger.warn(SCOPE_METRIC, id, "value", `数值为负：${metric.value}`);
    }
  });
}

validateTimeline();
validateGifts();
validateBikes();
validateRoutes();
validateMetrics();

printReport(tlLogger, SCOPE_TIMELINE);
printReport(giftLogger, SCOPE_GIFT);
printReport(bikeLogger, SCOPE_BIKE);
printReport(routeLogger, SCOPE_ROUTE);
printReport(metricLogger, SCOPE_METRIC);

exitWithSummary([
  { name: SCOPE_TIMELINE, logger: tlLogger },
  { name: SCOPE_GIFT, logger: giftLogger },
  { name: SCOPE_BIKE, logger: bikeLogger },
  { name: SCOPE_ROUTE, logger: routeLogger },
  { name: SCOPE_METRIC, logger: metricLogger },
]);
