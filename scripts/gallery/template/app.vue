<template>
  <el-config-provider :locale="zhCn">
    <UpgradeTask v-if="upgradePage" />
    <div v-else class="gallery">
      <header class="gallery-top">
        <a class="gallery-brand" href="#type" @click.prevent="navigate('type')"><span>H</span> HOTA <small>设计资产</small></a>
      </header>
      <div class="gallery-layout" :style="layoutColumns">
        <aside id="gallery-sidebar" class="gallery-sidebar">
          <nav aria-label="资产分类">
            <div class="gallery-nav-search" role="search" aria-label="搜索设计资产">
              <el-input v-model="assetQuery" clearable placeholder="搜索组件、图标库、Block、Pattern" aria-label="搜索组件、图标库、Block、Pattern"
                @keydown.enter="openFirstSearchResult" @keydown.esc="clearAssetSearch">
                <template #prefix><Icon name="search" size="1rem" aria-hidden="true" /></template>
              </el-input>
            </div>
            <template v-if="searchingAssets">
              <p v-if="!assetSearchResults.length" class="gallery-note gallery-nav-search-empty" role="status">未找到匹配的资产</p>
              <div v-for="group in assetSearchResults" :key="group.label" class="gallery-nav-group">
                <span>{{ group.label }}</span>
                <ul class="gallery-nav-search-results">
                  <li v-for="entry in group.items" :key="entry.route">
                    <a :href="'#' + entry.route" :aria-current="activeRoute === entry.route ? 'page' : undefined"
                      @click.prevent="navigate(entry.route)"><span lang="en">{{ entry.english }}</span> · {{ entry.label }}</a>
                  </li>
                </ul>
              </div>
            </template>
            <template v-else>
            <div v-for="group in groups" :key="group.title" class="gallery-nav-group">
              <span>{{ group.title }}</span>
              <div v-for="item in group.items" :key="item.id">
                <template v-if="item.id === 'controls'">
                  <button type="button" class="gallery-nav-toggle" :class="{ 'is-active': tab === 'controls' }" :aria-expanded="controlsOpen" aria-controls="gallery-component-nav" @click="toggleControls">
                    <span>所有组件</span><Icon name="chevron-right" size="0.875rem" />
                  </button>
                  <div v-show="controlsOpen" id="gallery-component-nav" class="gallery-component-nav">
                    <div v-for="category in componentGroups" :key="category.id" class="gallery-nav-category">
                      <button type="button" class="gallery-category-toggle" :aria-expanded="openGroups.includes(category.id)" :aria-controls="'category-' + category.id" @click="toggleGroup(category.id)">
                        <span>{{ category.label }}</span><span class="gallery-category-count">{{ category.items.length }}</span><Icon name="chevron-right" size="0.75rem" />
                      </button>
                      <ul v-show="openGroups.includes(category.id)" :id="'category-' + category.id">
                        <li v-for="entry in category.items" :key="entry.id">
                          <a :href="'#controls/' + entry.id" :title="entry.english + ' · ' + entry.label" :aria-current="tab === 'controls' && component === entry.id ? 'page' : undefined" @click.prevent="navigate('controls/' + entry.id)"><span lang="en">{{ entry.english }}</span> · {{ entry.label }}</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </template>
                <template v-else-if="componentGuide.composites[item.id]">
                  <button type="button" class="gallery-nav-toggle" :class="{ 'is-active': tab === item.id }"
                    :aria-expanded="openGroups.includes(item.id)" :aria-controls="'category-' + item.id" @click="toggleComposite(item.id)">
                    <span>{{ item.label }}</span><Icon name="chevron-right" size="0.875rem" />
                  </button>
                  <ul v-show="openGroups.includes(item.id)" :id="'category-' + item.id" class="gallery-component-nav">
                    <li v-for="entry in componentGuide.composites[item.id]" :key="entry.id">
                      <template v-if="entry.id === 'card-block'">
                        <button type="button" class="gallery-category-toggle gallery-card-nav-toggle" :aria-expanded="openGroups.includes(entry.id)"
                          aria-controls="category-card-block" @click="toggleGroup(entry.id)">
                          <span><span lang="en">{{ entry.english }}</span> · {{ entry.name }}</span><Icon name="chevron-right" size="0.75rem" />
                        </button>
                        <ul v-show="openGroups.includes(entry.id)" id="category-card-block" class="gallery-component-nav">
                          <li v-for="variant in cardVariants" :key="variant.id">
                            <a :href="entry.preview + '/' + variant.id"
                              :aria-current="tab === item.id && asset === entry.id && cardVariant?.id === variant.id ? 'page' : undefined"
                              @click.prevent="navigate(item.id + '/' + entry.id + '/' + variant.id)">{{ variant.label }}</a>
                          </li>
                        </ul>
                      </template>
                      <a v-else :href="entry.preview" :aria-current="tab === item.id && asset === entry.id ? 'page' : undefined"
                        @click.prevent="navigate(item.id + '/' + entry.id)"><span lang="en">{{ entry.english }}</span> · {{ entry.name }}</a>
                    </li>
                  </ul>
                </template>
                <a v-else :href="'#' + item.id" :aria-current="tab === item.id ? 'page' : undefined" @click.prevent="navigate(item.id)">{{ item.label }}</a>
              </div>
            </div>
            </template>
          </nav>
          <div class="gallery-sidebar-resizer" :class="{ 'is-dragging': resizingSidebar }"
            role="separator" tabindex="0" aria-label="调整左侧导航宽度" aria-orientation="vertical"
            aria-controls="gallery-sidebar" :aria-valuemin="minSidebarWidth" :aria-valuemax="maxSidebarWidth"
            :aria-valuenow="sidebarWidth" :aria-valuetext="sidebarWidth + ' 像素'"
            @pointerdown="startSidebarResize" @pointermove="moveSidebarResize"
            @pointerup="stopSidebarResize" @pointercancel="stopSidebarResize"
            @lostpointercapture="stopSidebarResize" @keydown="resizeSidebarWithKeys"></div>
        </aside>
        <main id="gallery-main" class="gallery-main">
          <p class="gallery-path">HOTA / {{ activeGroup }}<span v-if="tab === 'controls'"> / {{ activeCategory.label }}</span><span v-else-if="activeAsset"> / {{ current.label }}</span><span v-if="cardVariant"> / {{ activeAsset.name }} / {{ cardVariant.label }}</span></p>
          <h1>{{ tab === 'controls' ? activeComponent.label : activeGuide?.name || current.label }}<span v-if="tab === 'controls' || activeGuide" class="gallery-title-english" lang="en"> · {{ activeGuide?.english || activeComponent.english }}</span></h1>
          <p v-if="tab === 'controls' && activeComponent.api" class="gallery-intro"><code>{{ activeComponent.api }}</code></p>
          <p v-else-if="activeGuide" class="gallery-intro">{{ activeGuide.when }}</p>
          <p v-else-if="current.description" class="gallery-intro">{{ current.description }}</p>
          <IconLibrary v-if="tab === 'icon-library'" />
          <Foundations v-if="['type','spacing','tokens'].includes(tab)" :section="tab" />
          <div v-if="activeSample && tab === 'controls'" class="gallery-controls gallery-stack">
            <component :is="activeSample" :key="component" />
          </div>
          <component v-else-if="activeSample" :is="activeSample" :key="asset"
            v-bind="activeExampleProps" />
          <ComponentGuide v-if="tab === 'controls' && componentGuide.components[component]" :key="component" :info="componentGuide.components[component]" />
          <ComponentGuide v-if="activeGuide" :key="activeGuide.id" :info="activeGuide" :variants="relatedVariants" />
          <section v-if="extraAssets.length" class="gallery-box gallery-extra"><h2>已登记资产</h2><ul class="gallery-stack"><li v-for="item in extraAssets" :key="item.id"><code>{{ item.id }}</code> · {{ item.version }}<p class="gallery-note">{{ item.description }} · 暂无交互示例</p></li></ul></section>
        </main>
      </div>
    </div>
  </el-config-provider>
</template>
<script lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import zhCn from "./assets/shared/element-zh.js";
import { Icon } from "./assets/shared/icon.js";
import UpgradeTask from "./src/views/controls/card-group/upgrade-task.vue";
import IconLibrary from "./src/views/icon-library/index.vue";
import Foundations from "./src/views/foundations/index.vue";
import { assetSearchScore } from "./src/views/asset-search.ts";
import { componentGroups } from "./src/views/controls/catalog.ts";
import ComponentGuide from "./src/views/controls/guide.vue";
import { gallerySamples } from "./src/views/controls/samples-data.ts";
import { componentGuide } from "./src/views/controls/guide-data.ts";
import { galleryCatalog } from "./src/views/foundations/data.ts";
import "./app.css";
export default {
  components: { UpgradeTask, Icon, IconLibrary, Foundations, ComponentGuide },
  setup() {
    const upgradePage = new URLSearchParams(window.location.search).has("upgrade");
    const minSidebarWidth = 200;
    const defaultSidebarWidth = 352;
    const preferredSidebarWidth = ref(defaultSidebarWidth);
    const viewportWidth = ref(1440);
    const resizingSidebar = ref(false);
    const maxSidebarWidth = computed(() => Math.max(minSidebarWidth, Math.min(560, viewportWidth.value - 420)));
    const sidebarWidth = computed(() => Math.min(preferredSidebarWidth.value, maxSidebarWidth.value));
    const layoutColumns = computed(() => viewportWidth.value > 820 ? { gridTemplateColumns: sidebarWidth.value + "px minmax(0, 1fr)" } : undefined);
    let sidebarDrag = null;

    function syncViewportWidth() {
      viewportWidth.value = document.documentElement.clientWidth || window.innerWidth || 1440;
    }
    function setSidebarWidth(width: number) {
      preferredSidebarWidth.value = Math.min(maxSidebarWidth.value, Math.max(minSidebarWidth, width));
    }
    function saveSidebarWidth() {
      try { window.localStorage.setItem("hota-gallery-sidebar-width", String(preferredSidebarWidth.value)); }
      catch { /* The preview can still resize when browser storage is unavailable. */ }
    }
    function startSidebarResize(event: PointerEvent) {
      if (event.button !== 0 || sidebarDrag) return;
      event.preventDefault();
      const handle = event.currentTarget as HTMLElement;
      handle.focus({ preventScroll: true });
      handle.setPointerCapture(event.pointerId);
      sidebarDrag = { id: event.pointerId, x: event.clientX, width: sidebarWidth.value };
      resizingSidebar.value = true;
    }
    function moveSidebarResize(event: PointerEvent) {
      if (sidebarDrag?.id !== event.pointerId) return;
      setSidebarWidth(sidebarDrag.width + event.clientX - sidebarDrag.x);
    }
    function stopSidebarResize(event: PointerEvent) {
      if (sidebarDrag?.id !== event.pointerId) return;
      sidebarDrag = null;
      resizingSidebar.value = false;
      saveSidebarWidth();
    }
    function resizeSidebarWithKeys(event: KeyboardEvent) {
      const widths = {
        ArrowLeft: sidebarWidth.value - 16,
        ArrowRight: sidebarWidth.value + 16,
        Home: minSidebarWidth,
        End: maxSidebarWidth.value,
      };
      if (!Object.hasOwn(widths, event.key)) return;
      event.preventDefault();
      setSidebarWidth(widths[event.key]);
      saveSidebarWidth();
    }

    const groups = [
      { title:"设计基础", items:[
        { id:"type",label:"字体与排版",description:"15 个文字角色，查看实际字形、字号、字重与行高。" },
        { id:"spacing",label:"间距与圆角",description:"查看 15 档间距、6 档圆角，以及边框和焦点的尺寸。" },
        { id:"icon-library",label:"图标库" },
        { id:"tokens",label:"Token 总表",description:"按基础、尺寸、语义或页面层查找 Token。" },
      ] },
      { title:"组件库", items:[
        { id:"controls",label:"所有组件" },
      ] },
      { title:"组合资产", items:[
        { id:"blocks",label:"Block" },
        { id:"patterns",label:"Pattern" },
      ] }
    ];
    const tabs = groups.flatMap(group => group.items);
    const tab = ref("type");
    const component = ref("button");
    const asset = ref("");
    const cardVariants = [
      { id: "titled", label: "有标题" },
      { id: "untitled", label: "无标题" },
    ];
    const cardVariant = ref<(typeof cardVariants)[number]>();
    const defaultAssets = { blocks: "header-block", patterns: "first-level-page" };
    const activeAsset = computed(() => componentGuide.composites[tab.value]?.find(entry => entry.id === asset.value));
    const variantGuides = Object.values(componentGuide.variants);
    const exampleRoute = ref("");
    const firstLevelView = ref("");
    const deviceRoute = ref<{ id?: string }>({});
    const activeVariant = computed(() => componentGuide.variants[exampleRoute.value]);
    const activeGuide = computed(() => activeVariant.value || activeAsset.value);
    const activeExampleProps = computed(() => ({
      ...(tab.value === "patterns" && asset.value === "first-level-page" ? { view: firstLevelView.value } : {}),
      ...(cardVariant.value ? { variant: cardVariant.value.id } : {}),
      ...(activeVariant.value ? { example: activeVariant.value.id } : {}),
      ...(tab.value === "patterns" && asset.value === "third-level-page" ? { deviceRoute: deviceRoute.value } : {}),
    }));
    const relatedVariants = computed(() => variantGuides.filter(guide => guide.parent === activeAsset.value?.id && guide.id !== activeGuide.value?.id));
    const activeSample = computed(() => {
      const id = tab.value === "controls" ? component.value : activeAsset.value?.id;
      return id ? gallerySamples[id] : undefined;
    });
    const controlsOpen = ref(false);
    const openGroups = ref(["basic"]);
    const components = componentGroups.flatMap(category => category.items);
    const assetQuery = ref("");
    const searchTerms = computed(() => assetQuery.value.trim().toLowerCase().split(/\s+/).filter(Boolean));
    const searchingAssets = computed(() => searchTerms.value.length > 0);
    const searchableAssets = [
      {
        label: "设计基础",
        items: [{ label: "图标库", english: "Icon Library", route: "icon-library", keywords: ["图标", "icons"] }],
      },
      {
        label: "组件",
        items: components.map(entry => ({
          ...searchGuide(componentGuide.components[entry.id], "controls/" + entry.id),
          label: entry.label, english: entry.english,
        })),
      },
      {
        label: "Block",
        items: componentGuide.composites.blocks.flatMap(entry => {
          const route = "blocks/" + entry.id;
          const block = searchGuide(entry, route);
          const sections = entry.id === "card-block" ? cardVariants.map(variant => ({
            ...block, label: entry.name + " / " + variant.label, route: route + "/" + variant.id,
          })) : [];
          const examples = variantGuides.filter(guide => guide.parent === entry.id)
            .map(guide => searchGuide(guide, guide.preview.slice(1)));
          return [block, ...sections, ...examples];
        }),
      },
      {
        label: "Pattern",
        items: componentGuide.composites.patterns.map(entry => searchGuide(entry, "patterns/" + entry.id)),
      },
    ];
    function searchGuide(guide: { name?: string; english?: string; when?: string; api?: string; keywords?: string[] } | undefined, route: string) {
      return {
        label: guide?.name ?? "", english: guide?.english, route,
        keywords: guide?.keywords, description: [guide?.when, guide?.api].join(" "),
      };
    }
    const assetSearchResults = computed(() => searchableAssets.map(group => ({
      label: group.label,
      items: group.items.map(entry => ({ ...entry, score: assetSearchScore(entry, searchTerms.value) }))
        .filter(entry => entry.score > 0).sort((a, b) => b.score - a.score),
    })).filter(group => group.items.length > 0).sort((a, b) => b.items[0].score - a.items[0].score));
    const activeRoute = computed(() => {
      if (tab.value === "controls") return "controls/" + component.value;
      if (activeAsset.value) return activeVariant.value?.preview.slice(1) || [tab.value, asset.value, cardVariant.value?.id].filter(Boolean).join("/");
      return tab.value;
    });
    function openFirstSearchResult(event: KeyboardEvent) {
      if (event.isComposing || !searchingAssets.value) return;
      const entry = assetSearchResults.value[0]?.items[0];
      if (entry) {
        event.preventDefault();
        navigate(entry.route);
      }
    }
    function clearAssetSearch(event: KeyboardEvent) {
      if (!event.isComposing) assetQuery.value = "";
    }
    const activeComponent = computed(() => components.find(entry => entry.id === component.value) || components[0]);
    const activeCategory = computed(() => componentGroups.find(category => category.items.includes(activeComponent.value)));
    const current = computed(() => tabs.find(item => item.id === tab.value) || tabs[0]);
    const activeGroup = computed(() => groups.find(group => group.items.includes(current.value))?.title);
    const extraAssets = computed(() => {
      const kinds = {blocks:["block"],patterns:["pattern"]};
      if (tab.value === "controls" && component.value === "index") return galleryCatalog.filter(item => !item.hasDemo && ["builtin","component"].includes(item.kind));
      return galleryCatalog.filter(item => !item.hasDemo && (kinds[tab.value] || []).includes(item.kind));
    });
    function openGroup(id: string) {
      if (!openGroups.value.includes(id)) openGroups.value.push(id);
    }
    function toggleGroup(id: string) {
      if (openGroups.value.includes(id)) openGroups.value = openGroups.value.filter(group => group !== id);
      else openGroup(id);
    }
    function applyRoute(route: string) {
      const [pathname, query] = route.split("?", 2);
      const params = new URLSearchParams(query);
      firstLevelView.value = params.get("view") || "";
      deviceRoute.value = { id: params.get("device") || undefined };
      const [routeSection, routeChild, routeVariant] = pathname.split("/");
      const section = routeSection === "assets" ? "controls" : routeSection;
      const child = routeSection === "assets" ? "section-card" : routeChild;
      if (!tabs.some(item => item.id === section)) return;
      tab.value = section;
      cardVariant.value = undefined;
      exampleRoute.value = "";
      if (section === "controls") {
        component.value = components.some(entry => entry.id === child) ? child : "button";
        controlsOpen.value = true;
        openGroup(activeCategory.value.id);
      }
      const entries = componentGuide.composites[section];
      if (entries) {
        asset.value = entries.some(entry => entry.id === child) ? child : defaultAssets[section];
        openGroup(section);
        if (componentGuide.variants["#" + pathname]) exampleRoute.value = "#" + pathname;
        if (section === "blocks" && asset.value === "card-block") {
          cardVariant.value = cardVariants.find(variant => variant.id === routeVariant);
          openGroup("card-block");
        }
      }
    }
    function toggleComposite(section: string) {
      const wasOpen = openGroups.value.includes(section);
      toggleGroup(section);
      if (!wasOpen && tab.value !== section) navigate(section + "/" + defaultAssets[section]);
    }
    function syncLocation() {
      if (window.location.hash === "#controls/progress") {
        history.replaceState(null, "", "#controls/chart");
      } else if (window.location.hash === "#controls/card") {
        history.replaceState(null, "", "#controls/section-card");
      } else if (window.location.hash === "#blocks/card-block/plain") {
        history.replaceState(null, "", "#blocks/card-block/untitled");
      } else if (window.location.hash.split("?")[0] === "#blocks/card-block/untitled/tabbed-device-table-card") {
        history.replaceState(null, "", window.location.hash.replace("#blocks/card-block/untitled/tabbed-device-table-card", "#blocks/card-block/titled/tabbed-device-table-card"));
      } else if (window.location.hash === "#patterns/third-level-page?mode=list") {
        history.replaceState(null, "", "#patterns/drawer-page");
      } else if (window.location.hash === "#patterns/query-table") {
        history.replaceState(null, "", "#patterns/first-level-page");
      }
      applyRoute(window.location.hash.slice(1));
    }
    function navigate(route: string) {
      applyRoute(route);
      const next = "#" + route;
      if (typeof history !== "undefined" && window.location.hash !== next) history.pushState(null,"",next);
      if (typeof window.scrollTo === "function") window.scrollTo(0,0);
    }
    function toggleControls() {
      if (controlsOpen.value) { controlsOpen.value = false; return; }
      controlsOpen.value = true;
      if (tab.value !== "controls") navigate("controls/" + component.value);
    }
    onMounted(() => {
      syncViewportWidth();
      try {
        const stored = Number(window.localStorage.getItem("hota-gallery-sidebar-width"));
        if (Number.isInteger(stored) && stored >= minSidebarWidth && stored <= 560) preferredSidebarWidth.value = stored;
      } catch { /* Keep the default when browser storage is unavailable. */ }
      window.addEventListener("resize", syncViewportWidth);
      syncLocation();
      window.addEventListener("hashchange",syncLocation);
      window.addEventListener("popstate",syncLocation);
    });
    onUnmounted(() => {
      window.removeEventListener("resize", syncViewportWidth);
      window.removeEventListener("hashchange",syncLocation);
      window.removeEventListener("popstate",syncLocation);
    });
    return { upgradePage, componentGuide, activeSample, activeAsset, activeGuide, activeExampleProps, relatedVariants, asset, cardVariants, cardVariant, assetQuery, searchingAssets, assetSearchResults, activeRoute, openFirstSearchResult, clearAssetSearch, toggleComposite, minSidebarWidth, maxSidebarWidth, sidebarWidth, layoutColumns, resizingSidebar, startSidebarResize, moveSidebarResize, stopSidebarResize, resizeSidebarWithKeys, zhCn, groups, tab, current, activeGroup, componentGroups, component, activeComponent, activeCategory, controlsOpen, openGroups, toggleControls, toggleGroup, extraAssets, navigate };
  }
};
</script>
