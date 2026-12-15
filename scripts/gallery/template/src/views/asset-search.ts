type SearchableAsset = {
  label: string;
  english?: string;
  route: string;
  keywords?: readonly string[];
  description?: string;
};

// Match the user action and its result. Explicit component names and keywords take precedence.
const scenarios: [string, RegExp, RegExp, RegExp?][] = [
  ["device-statistic-tabs", /数量|总数|计数|统计|数字/, /点|联动|切换|筛选|只看|钻取/, /只读|不可点|不联动|不切换|不需要联动|不需要点击|不能点|不点击|不筛选/],
  ["untitled-statistic-card", /无标题|单独一张|独立成卡/, /统计|指标|数量/],
  ["device-statistic-card", /首页|概览|看板|汇总|并列/, /在线|总数|统计|指标|数量/],
  ["device-group-columns", /机房|左树|分组|组织树|目录树/, /右侧|右边|右表|组内/],
  ["tabbed-device-table-card", /文字页签|文字标签|文字tab|页签/, /列表|表格|分类|切换设备/, /数量|统计/],
  ["drawer-page", /滑出|抽屉|侧滑|右边|侧边/, /留在|保留|原来|原页|不跳转|关掉|关闭/],
  ["device-detail-drawer", /设备/, /抽屉|右侧滑出|侧滑/],
  ["third-level-page", /二级列表|二级页.*(?:再|进入|打开)|三级|首页.*列表/, /详情|独立访问/],
  ["second-level-page", /首页|二级|主页面|概览/, /进入|点|打开|详情|下钻/, /主导航直达/],
  ["first-level-page", /首页|主导航|主菜单|左侧菜单/, /设备管理|列表|概览|直达|首页/],
  ["step-task", /分步|逐步|下一步|向导/, /配置|填写|提交|校验|创建/],
  ["dialog", /确认|二次/, /删除|危险操作|弹窗/],
  ["device-table-card", /设备|列表|记录|表格/, /批量|翻页|分页|搜索|查询|勾选/],
  ["advanced-filter", /按|筛选|过滤/, /多条件|区域.*状态|类型.*区域|多个条件/],
  ["popover", /点击|点开/, /少量|补充信息|气泡/],
  ["tooltip", /悬停|hover|移入/, /全文|完整|提示/],
];

export function assetSearchScore(asset: SearchableAsset, terms: readonly string[]) {
  const names = [asset.label, asset.english, asset.route].join(" ").toLowerCase();
  const keywords = (asset.keywords ?? []).map(value => value.toLowerCase());
  const description = (asset.description ?? "").toLowerCase();
  const phrase = terms.join(" ");
  if (!phrase) return 0;
  if (asset.label.toLowerCase() === phrase || asset.english?.toLowerCase() === phrase) return 4;
  const id = asset.route.split("/").at(-1);
  if (id === phrase) return 4;
  if (keywords.includes(phrase)) return 3;
  const intent = scenarios.find(([, subject, outcome, exclude]) =>
    subject.test(phrase) && outcome.test(phrase) && !exclude?.test(phrase));
  if (intent && id === intent[0]) return 2.5;
  if (terms.every(term => names.includes(term))) return 2;
  const searchable = [names, ...keywords, description].join(" ");
  return terms.every(term => searchable.includes(term)) ? 1 : 0;
}
