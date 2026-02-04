window.addEventListener("DOMContentLoaded", () => {
  const analyzeBtn = document.getElementById("analyzeBtn");
  const copyBtn = document.getElementById("copyBtn");
  const statusText = document.getElementById("statusText");
  const scoreValue = document.getElementById("scoreValue");
  const rawReport = document.getElementById("rawReport");
  const jsResourcesList = document.getElementById("jsResourcesList");
  const cssResourcesList = document.getElementById("cssResourcesList");
  const otherResourcesList = document.getElementById("otherResourcesList");
  const toggleJsResourcesBtn = document.getElementById("toggleJsResourcesBtn");
  const toggleCssResourcesBtn = document.getElementById("toggleCssResourcesBtn");
  const toggleOtherResourcesBtn =
    document.getElementById("toggleOtherResourcesBtn");

  const metricTargets = {
    ttfbValue: document.getElementById("ttfbValue"),
    fcpValue: document.getElementById("fcpValue"),
    lcpValue: document.getElementById("lcpValue"),
    clsValue: document.getElementById("clsValue"),
    tbtValue: document.getElementById("tbtValue"),
    dclValue: document.getElementById("dclValue"),
    loadValue: document.getElementById("loadValue"),
    transferValue: document.getElementById("transferValue"),
    resourceCount: document.getElementById("resourceCount"),
    jsTransfer: document.getElementById("jsTransfer"),
    cssTransfer: document.getElementById("cssTransfer"),
    resourceTime: document.getElementById("resourceTime"),
    jsHeap: document.getElementById("jsHeap"),
  };

  const categoryTargets = {
    performance: {
      score: document.getElementById("perfScore"),
      items: document.getElementById("perfItems"),
    },
    accessibility: {
      score: document.getElementById("a11yScore"),
      items: document.getElementById("a11yItems"),
    },
    bestPractices: {
      score: document.getElementById("bpScore"),
      items: document.getElementById("bpItems"),
    },
    seo: {
      score: document.getElementById("seoScore"),
      items: document.getElementById("seoItems"),
    },
  };

  const requiredNodes = [
    analyzeBtn,
    copyBtn,
    statusText,
    scoreValue,
    rawReport,
    ...Object.values(metricTargets),
    ...Object.values(categoryTargets).flatMap((target) => [
      target.score,
      target.items,
    ]),
    jsResourcesList,
    cssResourcesList,
    otherResourcesList,
    toggleJsResourcesBtn,
    toggleCssResourcesBtn,
    toggleOtherResourcesBtn,
  ];

  if (requiredNodes.some((node) => !node)) {
    return;
  }

  const api = globalThis.browser || globalThis.chrome;
  const i18n = api && api.i18n;

  const defaultMessages = {
    appTitle: "Website Performance Analyzer Tool",
    analyzeButton: "Analyze",
    copyButton: "Copy report",
    overallScoreLabel: "Overall score",
    statusLabel: "Status",
    statusReady: "Ready",
    statusCollecting: "Collecting data...",
    statusNoData: "No data returned. Reload the page and try again.",
    statusComplete: "Analysis complete",
    statusFailed: "Failed to analyze the page. Open a tab and try again.",
    statusCopied: "Report copied to clipboard",
    statusClipboardDenied: "Clipboard permission denied",
    keyMetricsHeading: "Key metrics",
    metricTtfb: "TTFB",
    metricFcp: "FCP",
    metricLcp: "LCP",
    metricCls: "CLS",
    metricTbt: "Total blocking time",
    metricDcl: "DOMContentLoaded",
    metricLoad: "Load",
    metricTransfer: "Total transfer",
    auditsHeading: "Audits",
    categoryPerformance: "Performance",
    categoryAccessibility: "Accessibility",
    categoryBestPractices: "Best practices",
    categorySeo: "SEO",
    detailsHeading: "Details",
    detailResources: "Resources",
    detailJsTransfer: "JS transfer",
    detailCssTransfer: "CSS transfer",
    detailResourceTime: "Total resource time",
    detailJsHeap: "JS heap used",
    rawHeading: "Raw report",
    detailOtherResources: "Other resources",
    resourcesEmpty: "No resources to display.",
    notAvailable: "Not available",
    learnMore: "Learn more",
    auditDetailsTitle: "Examples",
    auditTtfbTitle: "Time to first byte",
    auditTtfbDesc: "Fast server response helps improve overall load time.",
    auditFcpTitle: "First contentful paint",
    auditFcpDesc: "Shows when the first content appears on the page.",
    auditLcpTitle: "Largest contentful paint",
    auditLcpDesc: "Tracks when the largest element becomes visible.",
    auditClsTitle: "Cumulative layout shift",
    auditClsDesc: "Measures visual stability during the page lifecycle.",
    auditTbtTitle: "Total blocking time",
    auditTbtDesc: "Sum of long tasks that block the main thread.",
    auditTransferTitle: "Total transfer size",
    auditTransferDesc: "Keep payloads small for faster delivery.",
    auditRenderBlockingTitle: "Render-blocking resources",
    auditRenderBlockingDesc: "Reduce render-blocking scripts and styles.",
    auditImgAltTitle: "Images have alt text",
    auditImgAltDesc: "Screen readers rely on alt text for images.",
    auditButtonNameTitle: "Buttons have accessible names",
    auditButtonNameDesc: "Buttons should have visible or ARIA labels.",
    auditLinkNameTitle: "Links have accessible names",
    auditLinkNameDesc: "Links should be descriptive for assistive tech.",
    auditInputLabelTitle: "Form inputs have labels",
    auditInputLabelDesc: "Labels improve navigation for screen readers.",
    auditHtmlLangTitle: "Document language",
    auditHtmlLangDesc: "The HTML element should include a lang attribute.",
    auditHttpsTitle: "Uses HTTPS",
    auditHttpsDesc: "Secure contexts protect user data in transit.",
    auditMixedContentTitle: "No mixed content",
    auditMixedContentDesc: "Avoid loading insecure resources on HTTPS pages.",
    auditDoctypeTitle: "Document has a doctype",
    auditDoctypeDesc: "Ensures standards mode rendering.",
    auditViewportTitle: "Viewport meta tag",
    auditViewportDesc: "Helps ensure proper mobile rendering.",
    auditImageSizeTitle: "Images have explicit size",
    auditImageSizeDesc: "Set width and height to reduce layout shifts.",
    auditTitleTitle: "Document title",
    auditTitleDesc: "Titles help search engines understand the page.",
    auditMetaDescTitle: "Meta description",
    auditMetaDescDesc: "Descriptions improve search result snippets.",
    auditCanonicalTitle: "Canonical link",
    auditCanonicalDesc: "Canonical URLs help avoid duplicate content.",
    auditIndexableTitle: "Page is indexable",
    auditIndexableDesc: "Pages should not be blocked from indexing.",
    auditNoDetails: "No details available.",
    auditPass: "Pass",
    auditNeedsImprovement: "Needs improvement",
    auditFail: "Fail",
    valueMissing: "Missing",
    valuePresent: "Present",
    valueHttps: "HTTPS",
    valueNotHttps: "Not HTTPS",
    valueNoMixedContent: "No mixed content",
    valueNoBlocking: "No blocking resources",
    valueBlockingCount: "$1 blocking resources",
    valueImagesAltOk: "All images have alt text",
    valueImagesAltMissing: "$1 missing",
    valueButtonsOk: "All buttons labeled",
    valueButtonsMissing: "$1 missing",
    valueLinksOk: "All links labeled",
    valueLinksMissing: "$1 missing",
    valueInputsOk: "All inputs labeled",
    valueInputsMissing: "$1 missing",
    valueImagesSizedOk: "All images sized",
    valueImagesSizedMissing: "$1 missing",
    valueMixedContentCount: "$1 insecure",
    valueRobotsNone: "No robots directives",
  };

  function substitute(message, substitutions) {
    if (!message || substitutions == null) return message;
    const values = Array.isArray(substitutions)
      ? substitutions
      : [substitutions];
    return message.replace(/\$(\d+)/g, (match, index) => {
      const value = values[Number(index) - 1];
      return value == null ? match : value;
    });
  }

  function t(key, fallback, substitutions) {
    if (i18n && typeof i18n.getMessage === "function") {
      const message = i18n.getMessage(key, substitutions);
      if (message) return message;
    }
    const base =
      fallback != null ? fallback : defaultMessages[key] || "";
    return substitute(base, substitutions);
  }

  function applyI18n() {
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const value = t(key, el.textContent);
      if (value) el.textContent = value;
    });
    document.title = t("appTitle", document.title);
  }

  function bindResourceToggle(button, list) {
    if (!button || !list) return;
    let isOpen = false;
    button.setAttribute("aria-expanded", "false");
    list.classList.toggle("hidden", true);
    button.addEventListener("click", () => {
      isOpen = !isOpen;
      list.classList.toggle("hidden", !isOpen);
      button.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const kbFormatter = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  const msFormatter = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  });

  function formatMs(value) {
    if (value == null || Number.isNaN(value)) return t("notAvailable", "--");
    return `${msFormatter.format(value)} ms`;
  }

  function formatKb(value) {
    if (value == null || Number.isNaN(value)) return t("notAvailable", "--");
    return `${kbFormatter.format(value / 1024)} KB`;
  }

  function formatNumber(value, digits = 2) {
    if (value == null || Number.isNaN(value)) return t("notAvailable", "--");
    return Number(value).toFixed(digits);
  }

  function setStatus(keyOrText) {
    statusText.textContent = t(keyOrText, keyOrText);
  }

  function metricScore(value, thresholds) {
    if (value == null || Number.isNaN(value)) return null;
    const [good, okay, poor] = thresholds;
    if (value <= good) return 1;
    if (value <= okay) return 0.75;
    if (value <= poor) return 0.5;
    return 0.25;
  }

  function passFailScore(passed) {
    return passed ? 1 : 0;
  }

  function scoreClass(score) {
    if (score == null) return "warn";
    if (score >= 0.9) return "pass";
    if (score >= 0.5) return "warn";
    return "fail";
  }

  function buildAudit({
    id,
    title,
    description,
    score,
    displayValue,
    learnMoreUrl,
    details,
    weight = 1,
  }) {
    return {
      id,
      title,
      description,
      score,
      displayValue,
      learnMoreUrl,
      details,
      weight,
    };
  }

  function formatCountMessage(okKey, missingKey, count) {
    return count === 0 ? t(okKey) : t(missingKey, null, String(count));
  }

  function buildAudits(report) {
    const audits = {
      performance: [],
      accessibility: [],
      bestPractices: [],
      seo: [],
    };

    const timings = report.timings || {};
    const resources = report.resources || {};
    const dom = report.audits?.dom || {};
    const counts = report.audits?.counts || {};
    const renderBlocking = report.audits?.renderBlocking || {};

    const addPerformance = (audit) => audits.performance.push(audit);
    const addAccessibility = (audit) => audits.accessibility.push(audit);
    const addBestPractices = (audit) => audits.bestPractices.push(audit);
    const addSeo = (audit) => audits.seo.push(audit);

    addPerformance(
      buildAudit({
        id: "ttfb",
        title: t("auditTtfbTitle"),
        description: t("auditTtfbDesc"),
        score: metricScore(timings.ttfb, [200, 500, 800]),
        displayValue: formatMs(timings.ttfb),
        learnMoreUrl:
          "https://developer.mozilla.org/docs/Web/Performance/How_browsers_work",
        weight: 2,
      })
    );
    addPerformance(
      buildAudit({
        id: "fcp",
        title: t("auditFcpTitle"),
        description: t("auditFcpDesc"),
        score: metricScore(timings.fcp, [1800, 3000, 4000]),
        displayValue: formatMs(timings.fcp),
        learnMoreUrl:
          "https://developer.mozilla.org/docs/Web/API/PerformancePaintTiming",
        weight: 2,
      })
    );
    addPerformance(
      buildAudit({
        id: "lcp",
        title: t("auditLcpTitle"),
        description: t("auditLcpDesc"),
        score: metricScore(timings.lcp, [2500, 4000, 5500]),
        displayValue: formatMs(timings.lcp),
        learnMoreUrl:
          "https://developer.mozilla.org/docs/Web/API/PerformanceEntry",
        weight: 3,
      })
    );
    addPerformance(
      buildAudit({
        id: "cls",
        title: t("auditClsTitle"),
        description: t("auditClsDesc"),
        score: metricScore(timings.cls, [0.1, 0.25, 0.4]),
        displayValue: formatNumber(timings.cls, 2),
        learnMoreUrl:
          "https://developer.mozilla.org/docs/Web/Performance/How_browsers_work",
        weight: 2,
      })
    );
    addPerformance(
      buildAudit({
        id: "tbt",
        title: t("auditTbtTitle"),
        description: t("auditTbtDesc"),
        score: metricScore(timings.tbt, [200, 600, 1000]),
        displayValue: formatMs(timings.tbt),
        learnMoreUrl:
          "https://developer.mozilla.org/docs/Web/Performance/How_browsers_work",
        weight: 2,
      })
    );
    addPerformance(
      buildAudit({
        id: "transfer-size",
        title: t("auditTransferTitle"),
        description: t("auditTransferDesc"),
        score: metricScore(resources.transferSize, [
          700 * 1024,
          1500 * 1024,
          2500 * 1024,
        ]),
        displayValue: formatKb(resources.transferSize),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/Performance",
      })
    );
    addPerformance(
      buildAudit({
        id: "render-blocking",
        title: t("auditRenderBlockingTitle"),
        description: t("auditRenderBlockingDesc"),
        score: passFailScore(
          (renderBlocking.css || 0) + (renderBlocking.scripts || 0) === 0
        ),
        displayValue:
          (renderBlocking.css || 0) + (renderBlocking.scripts || 0) === 0
            ? t("valueNoBlocking")
            : t(
                "valueBlockingCount",
                null,
                String(
                  (renderBlocking.css || 0) + (renderBlocking.scripts || 0)
                )
              ),
        learnMoreUrl:
          "https://developer.mozilla.org/docs/Web/Performance/Critical_rendering_path",
      })
    );

    addAccessibility(
      buildAudit({
        id: "img-alt",
        title: t("auditImgAltTitle"),
        description: t("auditImgAltDesc"),
        score: passFailScore((counts.imagesMissingAlt || 0) === 0),
        displayValue: formatCountMessage(
          "valueImagesAltOk",
          "valueImagesAltMissing",
          counts.imagesMissingAlt || 0
        ),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/Accessibility",
        details: report.audits?.samples?.imagesMissingAlt,
      })
    );
    addAccessibility(
      buildAudit({
        id: "button-name",
        title: t("auditButtonNameTitle"),
        description: t("auditButtonNameDesc"),
        score: passFailScore((counts.buttonsMissingName || 0) === 0),
        displayValue: formatCountMessage(
          "valueButtonsOk",
          "valueButtonsMissing",
          counts.buttonsMissingName || 0
        ),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/Accessibility",
        details: report.audits?.samples?.buttonsMissingName,
      })
    );
    addAccessibility(
      buildAudit({
        id: "link-name",
        title: t("auditLinkNameTitle"),
        description: t("auditLinkNameDesc"),
        score: passFailScore((counts.linksMissingText || 0) === 0),
        displayValue: formatCountMessage(
          "valueLinksOk",
          "valueLinksMissing",
          counts.linksMissingText || 0
        ),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/Accessibility",
        details: report.audits?.samples?.linksMissingText,
      })
    );
    addAccessibility(
      buildAudit({
        id: "input-labels",
        title: t("auditInputLabelTitle"),
        description: t("auditInputLabelDesc"),
        score: passFailScore((counts.inputsMissingLabel || 0) === 0),
        displayValue: formatCountMessage(
          "valueInputsOk",
          "valueInputsMissing",
          counts.inputsMissingLabel || 0
        ),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/Accessibility",
        details: report.audits?.samples?.inputsMissingLabel,
      })
    );
    addAccessibility(
      buildAudit({
        id: "html-lang",
        title: t("auditHtmlLangTitle"),
        description: t("auditHtmlLangDesc"),
        score: passFailScore(Boolean(dom.htmlLang)),
        displayValue: dom.htmlLang ? dom.htmlLang : t("valueMissing"),
        learnMoreUrl:
          "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/lang",
      })
    );

    addBestPractices(
      buildAudit({
        id: "https",
        title: t("auditHttpsTitle"),
        description: t("auditHttpsDesc"),
        score: passFailScore(dom.protocol === "https:"),
        displayValue:
          dom.protocol === "https:" ? t("valueHttps") : t("valueNotHttps"),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/Security",
      })
    );
    addBestPractices(
      buildAudit({
        id: "mixed-content",
        title: t("auditMixedContentTitle"),
        description: t("auditMixedContentDesc"),
        score: passFailScore((counts.mixedContent || 0) === 0),
        displayValue:
          (counts.mixedContent || 0) === 0
            ? t("valueNoMixedContent")
            : t("valueMixedContentCount", null, String(counts.mixedContent)),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/Security/Mixed_content",
        details: report.audits?.samples?.mixedContent,
      })
    );
    addBestPractices(
      buildAudit({
        id: "doctype",
        title: t("auditDoctypeTitle"),
        description: t("auditDoctypeDesc"),
        score: passFailScore(dom.hasDoctype),
        displayValue: dom.hasDoctype ? t("valuePresent") : t("valueMissing"),
        learnMoreUrl: "https://developer.mozilla.org/docs/Glossary/Doctype",
      })
    );
    addBestPractices(
      buildAudit({
        id: "viewport",
        title: t("auditViewportTitle"),
        description: t("auditViewportDesc"),
        score: passFailScore(Boolean(dom.viewportMeta)),
        displayValue: dom.viewportMeta ? t("valuePresent") : t("valueMissing"),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/HTML/Viewport_meta_tag",
      })
    );
    addBestPractices(
      buildAudit({
        id: "image-size",
        title: t("auditImageSizeTitle"),
        description: t("auditImageSizeDesc"),
        score: passFailScore((counts.imagesMissingSize || 0) === 0),
        displayValue: formatCountMessage(
          "valueImagesSizedOk",
          "valueImagesSizedMissing",
          counts.imagesMissingSize || 0
        ),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/HTML/Element/img",
        details: report.audits?.samples?.imagesMissingSize,
      })
    );

    addSeo(
      buildAudit({
        id: "title",
        title: t("auditTitleTitle"),
        description: t("auditTitleDesc"),
        score: passFailScore(Boolean(dom.title && dom.title.trim())),
        displayValue: dom.title ? `"${dom.title.trim()}"` : t("valueMissing"),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/HTML/Element/title",
        weight: 2,
      })
    );
    addSeo(
      buildAudit({
        id: "meta-description",
        title: t("auditMetaDescTitle"),
        description: t("auditMetaDescDesc"),
        score: passFailScore(Boolean(dom.metaDescription)),
        displayValue: dom.metaDescription
          ? `"${dom.metaDescription.trim().slice(0, 80)}"`
          : t("valueMissing"),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/HTML/Element/meta",
      })
    );
    addSeo(
      buildAudit({
        id: "canonical",
        title: t("auditCanonicalTitle"),
        description: t("auditCanonicalDesc"),
        score: passFailScore(Boolean(dom.canonical)),
        displayValue: dom.canonical ? dom.canonical : t("valueMissing"),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/HTML/Element/link",
      })
    );
    addSeo(
      buildAudit({
        id: "indexable",
        title: t("auditIndexableTitle"),
        description: t("auditIndexableDesc"),
        score: passFailScore(!dom.robots?.toLowerCase().includes("noindex")),
        displayValue: dom.robots
          ? dom.robots
          : t("valueRobotsNone"),
        learnMoreUrl: "https://developer.mozilla.org/docs/Web/HTML/Element/meta",
      })
    );

    return audits;
  }

  function computeCategoryScore(items) {
    const { total, weight } = items.reduce(
      (acc, item) => {
        if (item.score == null || Number.isNaN(item.score)) return acc;
        const auditWeight = item.weight || 1;
        acc.total += item.score * auditWeight;
        acc.weight += auditWeight;
        return acc;
      },
      { total: 0, weight: 0 }
    );
    if (!weight) return null;
    return Math.round((total / weight) * 100);
  }

  function buildCategories(audits) {
    return {
      performance: {
        score: computeCategoryScore(audits.performance),
        items: audits.performance,
      },
      accessibility: {
        score: computeCategoryScore(audits.accessibility),
        items: audits.accessibility,
      },
      bestPractices: {
        score: computeCategoryScore(audits.bestPractices),
        items: audits.bestPractices,
      },
      seo: {
        score: computeCategoryScore(audits.seo),
        items: audits.seo,
      },
    };
  }

  function setMetrics(report) {
    metricTargets.ttfbValue.textContent = formatMs(report.timings?.ttfb);
    metricTargets.fcpValue.textContent = formatMs(report.timings?.fcp);
    metricTargets.lcpValue.textContent = formatMs(report.timings?.lcp);
    metricTargets.clsValue.textContent = formatNumber(report.timings?.cls, 2);
    metricTargets.tbtValue.textContent = formatMs(report.timings?.tbt);
    metricTargets.dclValue.textContent = formatMs(
      report.timings?.domContentLoaded
    );
    metricTargets.loadValue.textContent = formatMs(report.timings?.load);
    metricTargets.transferValue.textContent = formatKb(
      report.resources?.transferSize
    );
    metricTargets.resourceCount.textContent =
      report.resources?.count == null ? "--" : report.resources.count.toString();
    metricTargets.jsTransfer.textContent = formatKb(
      report.resources?.jsTransfer
    );
    metricTargets.cssTransfer.textContent = formatKb(
      report.resources?.cssTransfer
    );
    metricTargets.resourceTime.textContent = formatMs(
      report.resources?.totalDuration
    );

    if (report.memory?.usedJSHeapSize != null) {
      metricTargets.jsHeap.textContent = formatKb(report.memory.usedJSHeapSize);
    } else {
      metricTargets.jsHeap.textContent = "--";
    }
  }

  function setScore(categories) {
    const scores = Object.values(categories)
      .map((category) => category.score)
      .filter((score) => score != null);
    if (!scores.length) {
      scoreValue.textContent = "--";
      return;
    }
    const total = scores.reduce((sum, score) => sum + score, 0);
    scoreValue.textContent = Math.round(total / scores.length).toString();
  }

  function renderCategories(categories) {
    Object.entries(categories).forEach(([key, category]) => {
      const target = categoryTargets[key];
      if (!target) return;

      target.score.textContent =
        category.score == null ? "--" : category.score.toString();
      target.items.innerHTML = "";

      const sorted = [...category.items].sort((a, b) => {
        const aScore = a.score == null ? 1 : a.score;
        const bScore = b.score == null ? 1 : b.score;
        return aScore - bScore;
      });

      sorted.forEach((audit) => {
        const item = document.createElement("div");
        item.className = `audit ${scoreClass(
          audit.score == null ? 0.5 : audit.score
        )}`;

        const title = document.createElement("div");
        title.className = "audit-title";
        title.textContent = audit.title;

        const description = document.createElement("div");
        description.className = "audit-description";
        description.textContent =
          audit.description || t("auditNoDetails");

        const value = document.createElement("div");
        value.className = "audit-value";
        const displayValue =
          audit.displayValue && audit.displayValue !== "--"
            ? audit.displayValue
            : audit.score == null
              ? t("notAvailable")
              : audit.score >= 0.9
                ? t("auditPass")
                : audit.score >= 0.5
                  ? t("auditNeedsImprovement")
                  : t("auditFail");
        value.textContent = displayValue;

        item.appendChild(title);
        item.appendChild(description);
        item.appendChild(value);

        if (Array.isArray(audit.details) && audit.details.length) {
          const detailsBlock = document.createElement("div");
          detailsBlock.className = "audit-details";

          const detailsTitle = document.createElement("div");
          detailsTitle.className = "audit-details-title";
          detailsTitle.textContent = t("auditDetailsTitle");

          const detailsList = document.createElement("ul");
          detailsList.className = "audit-details-list";
          audit.details.slice(0, 5).forEach((detail) => {
            const li = document.createElement("li");
            li.className = "audit-details-item";
            li.textContent = detail;
            detailsList.appendChild(li);
          });

          detailsBlock.appendChild(detailsTitle);
          detailsBlock.appendChild(detailsList);
          item.appendChild(detailsBlock);
        }

        if (audit.learnMoreUrl) {
          const link = document.createElement("a");
          link.className = "audit-link";
          link.href = audit.learnMoreUrl;
          link.target = "_blank";
          link.rel = "noopener";
          link.textContent = t("learnMore");
          item.appendChild(link);
        }

        target.items.appendChild(item);
      });
    });
  }

  function setRawReport(report) {
    rawReport.value = JSON.stringify(report, null, 2);
  }

  function renderResourcesList(target, items) {
    if (!target) return;
    target.innerHTML = "";
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "resource-meta";
      empty.textContent = t("resourcesEmpty");
      target.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "resource-item";

      const name = document.createElement("div");
      name.className = "resource-name";
      name.textContent = item.name || "";

      const meta = document.createElement("div");
      meta.className = "resource-meta";
      const initiator = item.initiatorType || "other";
      const transfer = formatKb(item.transferSize);
      const duration = formatMs(item.duration);
      meta.textContent = `${initiator} • ${transfer} • ${duration}`;

      row.appendChild(name);
      row.appendChild(meta);
      fragment.appendChild(row);
    });

    target.appendChild(fragment);
  }

  function evalInPage(expression) {
    return new Promise((resolve, reject) => {
      api.devtools.inspectedWindow.eval(expression, (result, exceptionInfo) => {
        if (exceptionInfo && exceptionInfo.isException) {
          reject(exceptionInfo);
          return;
        }
        resolve(result);
      });
    });
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function reloadInspectedPage() {
    return new Promise((resolve) => {
      let settled = false;
      const onNavigated = () => {
        if (settled) return;
        settled = true;
        api.devtools.network.onNavigated.removeListener(onNavigated);
        clearTimeout(timeoutId);
        resolve(true);
      };

      const timeoutId = setTimeout(() => {
        if (settled) return;
        settled = true;
        api.devtools.network.onNavigated.removeListener(onNavigated);
        resolve(false);
      }, 15000);

      api.devtools.network.onNavigated.addListener(onNavigated);
      api.devtools.inspectedWindow.reload({ ignoreCache: true });
    });
  }

  async function waitForPageLoad({ timeoutMs = 30000, pollMs = 200 } = {}) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      try {
        const state = await evalInPage(`(() => {
          const navEntry = performance.getEntriesByType("navigation")[0] || null;
          const loadEventEnd = navEntry
            ? navEntry.loadEventEnd
            : (performance.timing ? performance.timing.loadEventEnd : 0);
          return {
            ready: document.readyState === "complete",
            loadEventEnd
          };
        })()`);

        if (state && state.ready && state.loadEventEnd > 0) {
          return true;
        }
      } catch (error) {
        // Ignore transient eval failures during navigation.
      }
      await delay(pollMs);
    }
    return false;
  }

  async function collectReport() {
    const expression = `(() => {
      const navEntry = performance.getEntriesByType("navigation")[0] || null;
      const timing = performance.timing || null;
      const paintEntries = performance.getEntriesByType("paint") || [];
      const resourceEntries = performance.getEntriesByType("resource") || [];
      const lcpEntries = performance.getEntriesByType("largest-contentful-paint") || [];
      const lcpEntry = lcpEntries.length ? lcpEntries[lcpEntries.length - 1] : null;
      const layoutShiftEntries = performance.getEntriesByType("layout-shift") || [];
      let cls = null;
      if (layoutShiftEntries.length) {
        cls = layoutShiftEntries
          .filter((entry) => !entry.hadRecentInput)
          .reduce((sum, entry) => sum + entry.value, 0);
      }
      const longTasks = performance.getEntriesByType("longtask") || [];
      let tbt = null;
      if (longTasks.length) {
        tbt = longTasks.reduce((sum, entry) => sum + Math.max(0, entry.duration - 50), 0);
      }
      const navBase = navEntry ? navEntry.startTime : (timing ? timing.navigationStart : 0);
      let ttfb = null;
      let domContentLoaded = null;
      let load = null;
      if (navEntry) {
        ttfb = navEntry.responseStart - navEntry.requestStart;
        domContentLoaded = navEntry.domContentLoadedEventEnd - navBase;
        load = navEntry.loadEventEnd - navBase;
      } else if (timing) {
        ttfb = timing.responseStart - timing.requestStart;
        domContentLoaded = timing.domContentLoadedEventEnd - timing.navigationStart;
        load = timing.loadEventEnd - timing.navigationStart;
      }

      const fcpEntry = paintEntries.find((entry) => entry.name === "first-contentful-paint");
      const fpEntry = paintEntries.find((entry) => entry.name === "first-paint");

      const firstInputEntries = performance.getEntriesByType("first-input") || [];
      let firstInputDelay = null;
      if (firstInputEntries.length) {
        const entry = firstInputEntries[0];
        firstInputDelay = entry.processingStart - entry.startTime;
      }

      const transferSize = resourceEntries.reduce((sum, entry) => sum + (entry.transferSize || 0), 0);
      const totalDuration = resourceEntries.reduce((sum, entry) => sum + (entry.duration || 0), 0);
      const jsTransfer = resourceEntries
        .filter((entry) => entry.initiatorType === "script")
        .reduce((sum, entry) => sum + (entry.transferSize || 0), 0);
      const cssTransfer = resourceEntries
        .filter((entry) => entry.initiatorType === "link" || entry.initiatorType === "css")
        .reduce((sum, entry) => sum + (entry.transferSize || 0), 0);
      const imageTransfer = resourceEntries
        .filter((entry) => entry.initiatorType === "img" || entry.initiatorType === "image")
        .reduce((sum, entry) => sum + (entry.transferSize || 0), 0);
      const fontTransfer = resourceEntries
        .filter((entry) => entry.initiatorType === "font")
        .reduce((sum, entry) => sum + (entry.transferSize || 0), 0);

      const pageHost = location.hostname;
      const thirdPartyEntries = resourceEntries.filter((entry) => {
        try {
          const url = new URL(entry.name);
          return url.hostname && url.hostname !== pageHost;
        } catch (error) {
          return false;
        }
      });
      const thirdPartyCount = thirdPartyEntries.length;
      const thirdPartyTransfer = thirdPartyEntries.reduce((sum, entry) => sum + (entry.transferSize || 0), 0);

      const mixedContentEntries = resourceEntries.filter((entry) => {
        if (location.protocol !== "https:") return false;
        try {
          return new URL(entry.name).protocol === "http:";
        } catch (error) {
          return false;
        }
      });

      const buildSelector = (el) => {
        if (!el || !el.tagName) return "";
        const tag = el.tagName.toLowerCase();
        const id = el.id ? \`#\${el.id}\` : "";
        const classes = el.classList && el.classList.length
          ? \`.\${Array.from(el.classList).slice(0, 3).join(".")}\`
          : "";
        return \`\${tag}\${id}\${classes}\`;
      };

      const images = Array.from(document.images || []);
      const imagesMissingAlt = images.filter((img) => !img.hasAttribute("alt") || !img.getAttribute("alt"));
      const imagesMissingSize = images.filter((img) => !img.getAttribute("width") || !img.getAttribute("height"));

      const links = Array.from(document.querySelectorAll("a"));
      const linksMissingText = links.filter((link) => {
        const text = (link.textContent || "").trim();
        return !text && !link.getAttribute("aria-label") && !link.getAttribute("title");
      });

      const buttons = Array.from(document.querySelectorAll("button, [role='button']"));
      const buttonsMissingName = buttons.filter((button) => {
        const text = (button.textContent || "").trim();
        return !text && !button.getAttribute("aria-label") && !button.getAttribute("title");
      });

      const escape = (value) => {
        if (globalThis.CSS && CSS.escape) return CSS.escape(value);
        return value;
      };

      const inputs = Array.from(document.querySelectorAll("input, select, textarea"));
      const inputsMissingLabel = inputs.filter((input) => {
        if (input.type === "hidden") return false;
        const aria = input.getAttribute("aria-label") || input.getAttribute("aria-labelledby");
        if (aria) return false;
        if (input.closest && input.closest("label")) return false;
        const id = input.id;
        if (id) {
          try {
            if (document.querySelector(\`label[for="\${escape(id)}"]\`)) {
              return false;
            }
          } catch (error) {
            return false;
          }
        }
        return true;
      });

      const renderBlockingCss = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
        .filter((link) => {
          if (link.disabled) return false;
          const media = (link.media || "").trim().toLowerCase();
          return !media || media === "all" || media === "screen";
        });
      const renderBlockingScripts = Array.from(document.querySelectorAll("script[src]"))
        .filter((script) => !script.async && !script.defer && script.parentElement && script.parentElement.tagName === "HEAD");

      const viewportMeta = document.querySelector('meta[name="viewport"]');
      const metaDescription = document.querySelector('meta[name="description"]');
      const canonical = document.querySelector('link[rel="canonical"]');
      const robotsMeta = document.querySelector('meta[name="robots"]');
      const robotsContent = robotsMeta ? (robotsMeta.content || "") : "";

      const memory = performance.memory ? {
        usedJSHeapSize: performance.memory.usedJSHeapSize,
        totalJSHeapSize: performance.memory.totalJSHeapSize,
        jsHeapSizeLimit: performance.memory.jsHeapSizeLimit
      } : null;

      return {
        url: location.href,
        userAgent: navigator.userAgent,
        timeOrigin: performance.timeOrigin || Date.now(),
        timings: {
          ttfb,
          fcp: fcpEntry ? fcpEntry.startTime : null,
          fp: fpEntry ? fpEntry.startTime : null,
          lcp: lcpEntry ? lcpEntry.startTime : null,
          cls,
          tbt,
          fid: firstInputDelay,
          domContentLoaded,
          load
        },
        resources: {
          count: resourceEntries.length,
          transferSize,
          totalDuration,
          jsTransfer,
          cssTransfer,
          imageTransfer,
          fontTransfer,
          thirdPartyCount,
          thirdPartyTransfer,
          items: resourceEntries.map((entry) => ({
            name: entry.name,
            initiatorType: entry.initiatorType || "",
            transferSize: entry.transferSize || 0,
            duration: entry.duration || 0
          }))
        },
        memory,
        audits: {
          dom: {
            title: document.title || "",
            htmlLang: document.documentElement.getAttribute("lang") || "",
            viewportMeta: !!viewportMeta,
            metaDescription: metaDescription ? metaDescription.content || "" : "",
            canonical: canonical ? canonical.href || "" : "",
            robots: robotsContent,
            hasDoctype: !!document.doctype,
            isSecureContext: !!window.isSecureContext,
            protocol: location.protocol
          },
          counts: {
            imagesMissingAlt: imagesMissingAlt.length,
            imagesMissingSize: imagesMissingSize.length,
            linksMissingText: linksMissingText.length,
            buttonsMissingName: buttonsMissingName.length,
            inputsMissingLabel: inputsMissingLabel.length,
            mixedContent: mixedContentEntries.length
          },
          renderBlocking: {
            css: renderBlockingCss.length,
            scripts: renderBlockingScripts.length
          },
          samples: {
            imagesMissingAlt: imagesMissingAlt.slice(0, 5).map((img) => buildSelector(img) || "img"),
            imagesMissingSize: imagesMissingSize.slice(0, 5).map((img) => buildSelector(img) || "img"),
            linksMissingText: linksMissingText.slice(0, 5).map((link) => buildSelector(link) || "a"),
            buttonsMissingName: buttonsMissingName.slice(0, 5).map((button) => buildSelector(button) || "button"),
            inputsMissingLabel: inputsMissingLabel.slice(0, 5).map((input) => buildSelector(input) || "input"),
            mixedContent: mixedContentEntries.slice(0, 5).map((entry) => entry.name || "resource")
          }
        }
      };
    })()`;

    return evalInPage(expression);
  }

  async function runAnalysis({ reloadPage = true } = {}) {
    analyzeBtn.disabled = true;
    copyBtn.disabled = true;
    setStatus("statusCollecting");

    try {
      if (reloadPage) {
        const navigated = await reloadInspectedPage();
        if (!navigated) {
          setStatus("statusFailed");
          return;
        }
        const loaded = await waitForPageLoad();
        if (!loaded) {
          setStatus("statusFailed");
          return;
        }
      }

      const report = await collectReport();
      if (!report) {
        setStatus("statusNoData");
        return;
      }
      const audits = buildAudits(report);
      const categories = buildCategories(audits);
      const fullReport = {
        ...report,
        categories,
        audits,
      };

      setScore(categories);
      setMetrics(report);
      renderCategories(categories);
      const resourceItems = report.resources?.items || [];
      const jsItems = resourceItems.filter(
        (item) => item.initiatorType === "script"
      );
      const cssItems = resourceItems.filter(
        (item) =>
          item.initiatorType === "css" || item.initiatorType === "link"
      );
      const otherItems = resourceItems.filter(
        (item) => !jsItems.includes(item) && !cssItems.includes(item)
      );

      renderResourcesList(jsResourcesList, jsItems);
      renderResourcesList(cssResourcesList, cssItems);
      renderResourcesList(otherResourcesList, otherItems);
      setRawReport(fullReport);
      setStatus("statusComplete");
      copyBtn.disabled = false;
    } catch (error) {
      setStatus("statusFailed");
      rawReport.value = "";
    } finally {
      analyzeBtn.disabled = false;
    }
  }

  analyzeBtn.addEventListener("click", () => runAnalysis({ reloadPage: true }));

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(rawReport.value);
      setStatus("statusCopied");
    } catch (error) {
      setStatus("statusClipboardDenied");
    }
  });

  bindResourceToggle(toggleJsResourcesBtn, jsResourcesList);
  bindResourceToggle(toggleCssResourcesBtn, cssResourcesList);
  bindResourceToggle(toggleOtherResourcesBtn, otherResourcesList);

  applyI18n();
  runAnalysis({ reloadPage: false });
});
