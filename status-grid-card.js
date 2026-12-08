const DEFAULT_TILES = [
  { key: "Tile_1", profile: "cpu", name: "CPU", entity: "", unit: "%", sub_entity: "", sub_unit: "", icon: "mdi:chip" },
  { key: "Tile_2", profile: "temperature", name: "Temp", entity: "", unit: "", sub_entity: "", sub_unit: "", icon: "mdi:thermometer" },
  { key: "Tile_3", profile: "memory", name: "Memory", entity: "", unit: "%", sub_entity: "", sub_unit: "", icon: "mdi:memory" },
  { key: "Tile_4", profile: "disk", name: "Disk", entity: "", unit: "%", sub_entity: "", sub_unit: "", icon: "mdi:harddisk" },
];

const CARD_VERSION = "2026.04.08-4";
const DEFAULT_TILE_COLUMNS = 2;
const AUTO_TILE_COLUMNS = "auto";
const VALID_TILE_COLUMNS = [1, 2, 4, AUTO_TILE_COLUMNS];
const DEFAULT_TILE_CONTRAST = "default";
const VALID_TILE_CONTRASTS = ["off", "default", "high", "extra_high"];
const DEFAULT_TITLE_SIZE = 11;
const DEFAULT_TITLE_WEIGHT = "400";
const VALID_TITLE_WEIGHTS = ["300", "400", "500", "600", "700", "800", "900"];
const DEFAULT_TILE_COUNT = 4;
const VALID_TILE_COUNTS = [2, 4, 6, 8];
const SMALL_SCREEN_STACK_BREAKPOINT = 480;
const INVALID_STATE_VALUES = ["unknown", "unavailable", "None", null, undefined];
const DEFAULT_PROFILE = "custom";

const TILE_PROFILES = {
  cpu: { name: "CPU", icon: "mdi:chip", unit: "%", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  memory: { name: "Memory", icon: "mdi:memory", unit: "%", thresholds_pct: { warn: 75, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  disk: { name: "Disk", icon: "mdi:harddisk", unit: "%", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  temperature: { name: "Temp", icon: "mdi:thermometer", unit: "", thresholds_pct: { warn: 65, bad: 80 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  power: { name: "Power", icon: "mdi:flash", unit: "W", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  network: { name: "Network", icon: "mdi:network", unit: "", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  fan: { name: "Fan", icon: "mdi:fan", unit: "RPM", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  time: { name: "Time", icon: "mdi:clock-outline", unit: "", thresholds: null, bar_max: null, supports_bar: false, supports_threshold_inversion: false, supports_custom_thresholds: false, accepts_text_state: true },
  voltage: { name: "Voltage", icon: "mdi:sine-wave", unit: "V", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  battery: { name: "Battery", icon: "mdi:battery", unit: "%", thresholds_pct: { warn: 30, bad: 15, direction: "low" }, bar_max: 100, supports_bar: true, supports_threshold_inversion: false, supports_custom_thresholds: true },
  humidity: { name: "Humidity", icon: "mdi:water-percent", unit: "%", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  energy: { name: "Energy", icon: "mdi:lightning-bolt", unit: "", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true },
  dbm: {
    name: "dBm",
    icon: "mdi:wifi",
    unit: " dBm",
    thresholds: { warn: -70, bad: -75, direction: "low" },
    bar_min: -100,
    bar_max: -50,
    supports_bar: true,
    supports_threshold_inversion: false,
    supports_custom_thresholds: true,
  },
  custom: { name: "Custom", icon: "mdi:gauge", unit: "", thresholds_pct: { warn: 70, bad: 90 }, bar_max: 100, supports_bar: true, supports_threshold_inversion: true, supports_custom_thresholds: true, accepts_text_state: true },
};

const DEFAULT_STATUS_COLORS = {
  good: "#34c759",
  warn: "#ff9f0a",
  bad: "#ff4d4d",
};

const TILE_NUMBER_FIELDS = {
  bar_min: "Bar min",
  bar_max: "Bar max",
  warn_threshold: "Warning threshold",
  bad_threshold: "Critical threshold",
};

const EDITOR_FIELD_VISIBILITY = {
  unit: (profile) => profile?.accepts_text_state !== false,
  bar_min: (_profile, tile) => ["custom", "dbm"].includes(String(tile?.profile || "").trim().toLowerCase()),
  bar_max: (profile) => profile?.supports_bar !== false,
  warn_threshold: (profile) => Boolean(profile?.supports_custom_thresholds),
  bad_threshold: (profile) => Boolean(profile?.supports_custom_thresholds),
  invert_thresholds: (profile) => Boolean(profile?.supports_threshold_inversion),
  hide_bar: (profile) => profile?.supports_bar !== false,
};

function getProfileThresholdDefaults(profile) {
  const resolvedProfile = TILE_PROFILES[profile] || TILE_PROFILES[DEFAULT_PROFILE];

  if (resolvedProfile.thresholds) {
    return {
      warn_threshold: resolvedProfile.thresholds.warn,
      bad_threshold: resolvedProfile.thresholds.bad,
    };
  }

  if (resolvedProfile.thresholds_pct) {
    return {
      warn_threshold: resolvedProfile.thresholds_pct.warn,
      bad_threshold: resolvedProfile.thresholds_pct.bad,
    };
  }

  return {
    warn_threshold: "",
    bad_threshold: "",
  };
}

function getDefaultTile(index) {
  if (index < DEFAULT_TILES.length) {
    return { ...DEFAULT_TILES[index] };
  }

  return {
    key: `Tile_${index + 1}`,
    profile: "custom",
    name: `Tile ${index + 1}`,
    entity: "",
    unit: "",
    sub_entity: "",
    sub_unit: "",
    icon: "mdi:gauge",
    bar_max: 100,
    invert_thresholds: false,
    hide_bar: false,
  };
}

function normalizeProfile(value) {
  const profile = String(value ?? "").trim().toLowerCase();
  return Object.hasOwn(TILE_PROFILES, profile) ? profile : DEFAULT_PROFILE;
}

function normalizeTile(tile, index) {
  const fallback = getDefaultTile(index);
  const legacyProfiles = { cpu: "cpu", ram: "memory", disk: "disk", temp: "temperature" };
  const legacyProfile = Object.hasOwn(legacyProfiles, tile?.key) ? legacyProfiles[tile.key] : undefined;
  const profile = normalizeProfile(tile?.profile || legacyProfile || fallback.profile);
  const defaults = TILE_PROFILES[profile];

  return {
    key: fallback.key,
    entity: "",
    sub_entity: "",
    sub_unit: "",
    name: tile ? defaults.name : fallback.name,
    icon: defaults.icon,
    unit: defaults.unit,
    bar_min: defaults.bar_min ?? "",
    bar_max: defaults.bar_max ?? "",
    ...getProfileThresholdDefaults(profile),
    ...tile,
    profile,
    invert_thresholds: Boolean(tile?.invert_thresholds),
    hide_bar: Boolean(tile?.hide_bar),
  };
}

function buildTiles(tiles, count) {
  return Array.from({ length: count }, (_, index) => normalizeTile(tiles?.[index], index));
}

function optionalNumber(value) {
  if (typeof value === "string" && value.trim()) value = Number(value);
  return Number.isFinite(value) ? value : undefined;
}

function setText(element, text) {
  if (element.textContent !== text) element.textContent = text;
}

class StatusGridCard extends HTMLElement {
  constructor() {
    super();
    this._tiles = [];
  }

  static getConfigElement() {
    return document.createElement("status-grid-card-editor");
  }

  static getStubConfig() {
    return {
      type: "custom:status-grid-card",
      title: "",
      title_size: DEFAULT_TITLE_SIZE,
      title_weight: DEFAULT_TITLE_WEIGHT,
      tile_count: DEFAULT_TILE_COUNT,
      tile_columns: DEFAULT_TILE_COLUMNS,
      tile_contrast: DEFAULT_TILE_CONTRAST,
      stack_on_small_screens: false,
      hide_borders: false,
      colors: { ...DEFAULT_STATUS_COLORS },
      tiles: Array.from({ length: DEFAULT_TILE_COUNT }, (_, index) => getDefaultTile(index)),
    };
  }

  setConfig(config) {
    const tileCount = this._normalizeTileCount(config?.tile_count ?? config?.tiles?.length);
    this._config = {
      ...(config || {}),
      type: "custom:status-grid-card",
      title: String(config?.title ?? ""),
      title_size: this._normalizeTitleSize(config?.title_size),
      title_weight: this._normalizeTitleWeight(config?.title_weight),
      tile_count: tileCount,
      tile_columns: this._normalizeTileColumns(config?.tile_columns),
      tile_contrast: this._normalizeTileContrast(config?.tile_contrast),
      stack_on_small_screens: Boolean(config?.stack_on_small_screens),
      hide_borders: Boolean(config?.hide_borders),
      colors: this._normalizeColors(config?.colors),
      tiles: buildTiles(config?.tiles, tileCount),
    };
    this.render();
    this._updateTitleTemplate();
  }

  set hass(hass) {
    const previous = this._hass;
    this._hass = hass;
    if (!this.isConnected || !this._config) return;
    if (previous?.connection !== hass?.connection) this._updateTitleTemplate();
    this._syncTiles(previous);
  }

  connectedCallback() {
    this.render();
    this._updateTitleTemplate();
  }

  disconnectedCallback() {
    this._clearTitleTemplate();
  }

  getCardSize() {
    if (!this._config) return 1;
    const { tile_columns: columns, tile_count: count, title, stack_on_small_screens: stack } = this._config;
    const stacked = stack && window.matchMedia(`(max-width: ${SMALL_SCREEN_STACK_BREAKPOINT}px)`).matches;
    const rows = Math.ceil(count / (stacked || columns === AUTO_TILE_COLUMNS ? 1 : columns));
    return Math.ceil((rows * 76 + (title ? 22 : 10)) / 50);
  }

  getGridOptions() {
    const columns = this._config?.tile_columns;
    return {
      rows: "auto",
      columns: columns === 1 ? 3 : columns === 4 ? 12 : 6,
      min_columns: 3,
      max_columns: 12,
    };
  }

  _normalizeTileColumns(value) {
    if (value === AUTO_TILE_COLUMNS) return AUTO_TILE_COLUMNS;
    const num = Number(value);
    if (VALID_TILE_COLUMNS.includes(num)) return num;
    return DEFAULT_TILE_COLUMNS;
  }

  _normalizeTileCount(value) {
    const num = Number(value);
    if (VALID_TILE_COUNTS.includes(num)) return num;
    return DEFAULT_TILE_COUNT;
  }

  _normalizeTitleSize(value) {
    const num = Number(value);
    return Number.isFinite(num) && num > 0 ? num : DEFAULT_TITLE_SIZE;
  }

  _normalizeTitleWeight(value) {
    const normalized = String(value || "").trim();
    if (VALID_TITLE_WEIGHTS.includes(normalized)) return normalized;
    return DEFAULT_TITLE_WEIGHT;
  }

  _normalizeTileContrast(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (VALID_TILE_CONTRASTS.includes(normalized)) return normalized;
    return DEFAULT_TILE_CONTRAST;
  }

  _normalizeColors(colors) {
    return Object.fromEntries(Object.entries(DEFAULT_STATUS_COLORS).map(([key, fallback]) => {
      const value = colors?.[key];
      return [key, typeof value === "string" && CSS.supports("color", value) ? value : fallback];
    }));
  }

  _getBarRange(tile) {
    const profile = TILE_PROFILES[tile.profile];
    const min = optionalNumber(tile.bar_min) ?? profile.bar_min ?? 0;
    const max = optionalNumber(tile.bar_max) ?? profile.bar_max;
    return max > min ? { min, max } : null;
  }

  _getThresholds(tile) {
    const profile = TILE_PROFILES[tile.profile];
    const range = this._getBarRange(tile);
    const thresholds = profile.thresholds;
    const thresholdsPct = profile.thresholds_pct;
    const warnOverride = optionalNumber(tile.warn_threshold);
    const badOverride = optionalNumber(tile.bad_threshold);
    const allowThresholdInversion = Boolean(profile?.supports_threshold_inversion);

    if (thresholds) {
      const isProfileLowDirection = thresholds.direction === "low";
      const isInverted = allowThresholdInversion && Boolean(tile?.invert_thresholds);
      const warn = warnOverride ?? thresholds.warn;
      const bad = badOverride ?? thresholds.bad;
      return {
        warn: isInverted ? bad : warn,
        bad: isInverted ? warn : bad,
        direction: isInverted
          ? (isProfileLowDirection ? undefined : "low")
          : thresholds.direction,
      };
    }

    if (!thresholdsPct || !range) {
      return null;
    }

    const span = range.max - range.min;
    const isProfileLowDirection = thresholdsPct.direction === "low";
    const isInverted = allowThresholdInversion && Boolean(tile?.invert_thresholds);
    const effectiveDirection = isInverted
      ? (isProfileLowDirection ? undefined : "low")
      : thresholdsPct.direction;
    const warnPct = warnOverride ?? thresholdsPct.warn;
    const badPct = badOverride ?? thresholdsPct.bad;
    const effectiveWarnPct = isInverted && !isProfileLowDirection
      ? 100 - warnPct
      : warnPct;
    const effectiveBadPct = isInverted && !isProfileLowDirection
      ? 100 - badPct
      : badPct;

    return {
      warn: range.min + (span * effectiveWarnPct) / 100,
      bad: range.min + (span * effectiveBadPct) / 100,
      direction: effectiveDirection,
    };
  }

  _formatEntityStateNative(stateObj, unit) {
    const hass = this._hass;
    if (!stateObj || INVALID_STATE_VALUES.includes(stateObj.state)) return null;

    const entityUnit = stateObj.attributes?.unit_of_measurement || "";
    if (String(unit || "").trim() === entityUnit) {
      return hass?.formatEntityState?.(stateObj) ?? null;
    }

    const parts = hass?.formatEntityStateToParts?.(stateObj);
    if (!parts?.some((part) => part.type === "unit")) return null;
    const value = parts.filter((part) => part.type === "value").map((part) => part.value).join("");
    return `${value}${unit}`;
  }

  _getSubValue(tile, stateObj) {
    const value = stateObj?.state;
    if (INVALID_STATE_VALUES.includes(value)) return "";
    const unit = tile.sub_unit || stateObj.attributes?.unit_of_measurement || "";
    return this._formatEntityStateNative(stateObj, unit) ?? this._formatValueString(value, unit);
  }

  _getUnit(tile, stateObj) {
    if (tile.unit) return tile.unit;
    const profile = TILE_PROFILES[tile.profile];
    if (profile.unit) return profile.unit;
    return stateObj?.attributes?.unit_of_measurement || "";
  }

  _getColor(tile, value) {
    if (!Number.isFinite(value)) return "var(--secondary-text-color)";
    const colors = this._config.colors;
    const thresholds = this._getThresholds(tile);

    if (!thresholds) {
      return colors.good;
    }

    if (thresholds.direction === "low") {
      if (value <= thresholds.bad) return colors.bad;
      if (value <= thresholds.warn) return colors.warn;
      return colors.good;
    }

    if (value >= thresholds.bad) return colors.bad;
    if (value >= thresholds.warn) return colors.warn;
    return colors.good;
  }

  _getBarWidth(tile, value) {
    if (!Number.isFinite(value)) return 0;
    const range = this._getBarRange(tile);

    if (!range) {
      return 0;
    }

    return Math.max(0, Math.min(((value - range.min) / (range.max - range.min)) * 100, 100));
  }

  _formatValue(value, unit) {
    if (!Number.isFinite(value)) return `--${unit || ""}`;
    const formatted = this._formatNumber(value);
    return `${formatted}${unit || ""}`;
  }

  _getDisplayValue(tile, stateObj, numericValue, unit) {
    const nativeFormatted = this._formatEntityStateNative(stateObj, unit);
    if (nativeFormatted !== null) {
      return nativeFormatted;
    }

    if (Number.isFinite(numericValue)) {
      return this._formatValue(numericValue, unit);
    }

    const profile = TILE_PROFILES[tile.profile];
    if (profile?.accepts_text_state) {
      const rawValue = stateObj?.state;
      if (!INVALID_STATE_VALUES.includes(rawValue)) {
        return this._formatValueString(rawValue, unit);
      }
    }

    return this._formatValue(numericValue, unit);
  }

  _formatValueString(value, unit) {
    const numericValue = optionalNumber(value);
    if (Number.isFinite(numericValue)) {
      return `${this._formatNumber(numericValue)}${unit || ""}`;
    }

    return `${value}${unit || ""}`;
  }

  _formatNumber(value) {
    if (!Number.isFinite(value)) return "--";
    return value.toFixed(2).replace(/\.?0+$/, "");
  }

  _openMoreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId },
      }),
    );
  }

  _ensureCardShell() {
    if (this._grid) return;

    this.innerHTML = `
      <div class="status-grid-card">
        <ha-card>
          <div class="wrap">
            <div class="title" hidden></div>
            <div class="grid"></div>
          </div>
        </ha-card>
      </div>
      <style>
        .status-grid-card {
          display: block;
          height: 100%;
          min-height: 100%;
          overflow-anchor: none;
        }

        .status-grid-card ha-card {
          box-sizing: border-box;
          overflow: auto;
          overflow-anchor: none;
          background: var(--ha-card-background, var(--card-background-color));
          border-radius: var(--ha-card-border-radius, 12px);
          box-shadow: var(--ha-card-box-shadow);
          border-width: var(--ha-card-border-width, 1px);
          border-style: solid;
          border-color: var(--ha-card-border-color, var(--divider-color));
          color: var(--primary-text-color);
          height: 100%;
        }

        .status-grid-card .wrap {
          min-height: 100%;
          padding: 8px;
          box-sizing: border-box;
          display: grid;
          grid-template-rows: 1fr;
          gap: 6px;
          align-content: stretch;
        }

        .status-grid-card [hidden] {
          display: none;
        }

        .status-grid-card .wrap.wrap--with-title {
          grid-template-rows: auto 1fr;
        }

        .status-grid-card .title {
          font-size: var(--sgc-title-size, 11px);
          font-weight: var(--sgc-title-weight, 400);
          color: var(--secondary-text-color);
          text-align: center;
        }

        .status-grid-card .grid {
          display: grid;
          grid-template-columns: repeat(var(--tile-columns), minmax(0, 1fr));
          grid-auto-rows: minmax(min-content, 1fr);
          gap: 8px;
        }

        .status-grid-card .grid.grid--auto {
          grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
        }

        .status-grid-card .tile {
          position: relative;
          border: 1px solid transparent;
          background: rgba(var(--rgb-primary-text-color, 255, 255, 255), var(--sgc-tile-bg-opacity, 0.07));
          color: inherit;
          text-align: left;
          padding: 8px;
          border-radius: max(12px, calc(var(--ha-card-border-radius, 12px) * 0.8));
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 50px;
          transition: transform 0.1s ease;
        }

        .status-grid-card .tile::before {
          content: "";
          position: absolute;
          inset: 0;
          border: 1px solid var(--divider-color);
          border-radius: inherit;
          pointer-events: none;
        }

        .status-grid-card.status-grid-card--hide-borders .tile::before {
          display: none;
        }

        .status-grid-card .tile__primary {
          position: absolute;
          inset: 0;
          border: 0;
          border-radius: inherit;
          background: none;
          cursor: pointer;
        }

        .status-grid-card .tile__primary:focus-visible {
          outline: 2px solid var(--primary-color);
          outline-offset: -3px;
        }

        .status-grid-card .tile:has(.tile__primary:active) {
          transform: scale(0.97);
        }

        .status-grid-card .tile__content {
          display: grid;
          grid-template-columns: auto 1fr;
          grid-template-rows: 1fr auto;
          gap: 6px;
          align-items: stretch;
          flex: 1;
        }

        .status-grid-card .tile.tile--no-bar .tile__content {
          grid-template-rows: 1fr;
          align-items: center;
        }

        .status-grid-card .tile.tile--no-bar .tile__label-stack {
          grid-row: 1;
          align-self: center;
        }

        .status-grid-card .tile.tile--no-bar .tile__value-row {
          align-self: center;
          width: 100%;
          padding-block: 0;
        }

        .status-grid-card .tile.tile--no-bar .tile__value-main {
          align-items: center;
        }

        .status-grid-card .tile__label-stack {
          display: flex;
          flex-direction: column;
          justify-content: center;
          grid-row: 1 / span 2;
          white-space: pre-line;
          min-width: 10px;
          color: var(--secondary-text-color);
          font-size: 9px;
          font-weight: 700;
          line-height: 0.9;
          text-transform: uppercase;
        }

        .status-grid-card .tile__value-row {
          display: flex;
          align-items: center;
          align-self: center;
          gap: 6px;
          min-width: 0;
          min-height: 0;
          width: 100%;
          padding-block: 2px;
        }

        .status-grid-card .tile__icon {
          --mdc-icon-size: 26px;
          flex: 0 0 auto;
          color: var(--state-icon-color, var(--icon-color, var(--secondary-text-color)));
        }

        .status-grid-card .tile__value-main {
          display: flex;
          align-items: baseline;
          gap: 8px;
          min-width: 0;
          width: 100%;
        }

        .status-grid-card .tile__value {
          color: var(--tile-color);
          font-size: clamp(22px, 2.2vw, 28px);
          font-weight: 700;
          line-height: 1;
          white-space: nowrap;
        }

        .status-grid-card .tile__sub {
          position: relative;
          font: inherit;
          font-size: 14px;
          line-height: 1;
          color: var(--secondary-text-color);
          margin-left: auto;
          text-align: right;
          white-space: nowrap;
          cursor: pointer;
          background: none;
          border: 0;
          padding: 0;
          align-self: center;
        }

        .status-grid-card .tile__bar-track {
          grid-column: 2;
          height: 4px;
          border-radius: 4px;
          overflow: hidden;
          background: rgba(var(--rgb-primary-text-color, 255, 255, 255), 0.16);
          margin-top: 0;
        }

        .status-grid-card .tile__bar-fill {
          display: block;
          position: relative;
          height: 100%;
          width: var(--bar-width, 0);
          border-radius: inherit;
          background: var(--tile-color);
          opacity: 0.96;
        }

        @media (max-width: 420px) {
          .status-grid-card .wrap {
            padding: 8px;
            gap: 6px;
          }

          .status-grid-card .grid {
            gap: 6px;
          }

          .status-grid-card .tile {
            min-height: 48px;
            padding: 8px;
          }

          .status-grid-card .tile__value {
            font-size: 20px;
          }
        }

        @media (max-width: ${SMALL_SCREEN_STACK_BREAKPOINT}px) {
          .status-grid-card .grid.grid--stack-small {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      </style>
    `;
    this._card = this.querySelector(".status-grid-card");
    this._wrap = this.querySelector(".wrap");
    this._title = this.querySelector(".title");
    this._grid = this.querySelector(".grid");
    this._grid.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-entity]");
      if (button) this._openMoreInfo(button.dataset.entity);
    });
  }

  _clearTitleTemplate() {
    const subscription = this._titleSubscription;
    this._titleSubscription = undefined;
    subscription?.unsubscribe?.();
  }

  _updateTitleTemplate() {
    const title = this._config?.title ?? "";
    const connection = this._hass?.connection;
    const current = this._titleSubscription;
    if (current?.title === title && current.connection === connection) return;
    this._clearTitleTemplate();
    this._updateTitle(title);
    if (!this.isConnected || !connection?.subscribeMessage || !/\{[{%#]/.test(title)) return;

    const subscription = { title, connection };
    this._titleSubscription = subscription;
    this._subscribeTitle(subscription);
  }

  async _subscribeTitle(subscription) {
    const { title, connection } = subscription;
    try {
      const unsubscribe = await connection.subscribeMessage((message) => {
        if (this._titleSubscription === subscription && message?.result !== undefined) {
          this._updateTitle(message.result);
        }
      }, { type: "render_template", template: title });
      const safelyUnsubscribe = () => Promise.resolve().then(unsubscribe).catch(() => {});
      if (this._titleSubscription === subscription) {
        subscription.unsubscribe = safelyUnsubscribe;
      } else {
        await safelyUnsubscribe();
      }
    } catch {
      if (this._titleSubscription === subscription) this._updateTitle(title);
    }
  }

  _updateTitle(value) {
    if (!this._title) return;
    const title = String(value ?? "").trim();
    setText(this._title, title);
    this._title.hidden = !title;
    this._wrap.classList.toggle("wrap--with-title", Boolean(title));
  }

  _createTile() {
    const element = document.createElement("div");
    element.className = "tile";
    element.innerHTML = `
      <div class="tile__content">
        <div class="tile__label-stack" aria-hidden="true"></div>
        <div class="tile__value-row">
          <ha-icon class="tile__icon" aria-hidden="true"></ha-icon>
          <div class="tile__value-main">
            <div class="tile__value"></div>
            <button type="button" class="tile__primary"></button>
            <button type="button" class="tile__sub"></button>
          </div>
        </div>
        <div class="tile__bar-track" aria-hidden="true"><div class="tile__bar-fill"></div></div>
      </div>
    `;
    this._grid.append(element);
    return {
      element,
      label: element.querySelector(".tile__label-stack"),
      icon: element.querySelector(".tile__icon"),
      main: element.querySelector(".tile__primary"),
      sub: element.querySelector(".tile__sub"),
      value: element.querySelector(".tile__value"),
      bar: element.querySelector(".tile__bar-track"),
    };
  }

  _syncTiles(previousHass) {
    const hass = this._hass;
    const previousStates = previousHass?.states;
    const formattingChanged = !previousHass
      || previousHass.formatEntityState !== hass?.formatEntityState
      || previousHass.formatEntityStateToParts !== hass?.formatEntityStateToParts
      || previousHass.formatEntityName !== hass?.formatEntityName
      || previousHass.localize !== hass?.localize
      || previousHass.locale !== hass?.locale
      || previousHass.config?.time_zone !== hass?.config?.time_zone;

    this._config.tiles.forEach((tile, index) => {
      const view = this._tiles[index];
      const state = hass?.states?.[tile.entity];
      const subState = hass?.states?.[tile.sub_entity];
      if (formattingChanged || state !== previousStates?.[tile.entity]
        || hass?.entities?.[tile.entity] !== previousHass?.entities?.[tile.entity]) {
        const value = optionalNumber(state?.state);
        const displayValue = this._getDisplayValue(tile, state, value, this._getUnit(tile, state));
        const color = this._getColor(tile, value);
        const barWidth = this._getBarWidth(tile, value);
        setText(view.value, displayValue);
        const label = `${tile.name || tile.key}: ${displayValue}`;
        if (view.main.getAttribute("aria-label") !== label) view.main.setAttribute("aria-label", label);
        if (view.element.style.getPropertyValue("--tile-color") !== color) {
          view.element.style.setProperty("--tile-color", color);
        }
        const width = `${barWidth > 0 ? Math.max(barWidth, 2) : 0}%`;
        if (view.element.style.getPropertyValue("--bar-width") !== width) {
          view.element.style.setProperty("--bar-width", width);
        }
      }
      if (formattingChanged || subState !== previousStates?.[tile.sub_entity]
        || hass?.entities?.[tile.sub_entity] !== previousHass?.entities?.[tile.sub_entity]) {
        const subValue = this._getSubValue(tile, subState);
        setText(view.sub, subValue);
        if (view.sub.hidden !== !subValue) view.sub.hidden = !subValue;
        if (subValue) {
          const name = hass?.formatEntityName?.(subState) || subState.attributes?.friendly_name || tile.sub_entity;
          const label = `${name}: ${subValue}`;
          if (view.sub.getAttribute("aria-label") !== label) view.sub.setAttribute("aria-label", label);
        }
      }
    });
  }

  render() {
    if (!this.isConnected || !this._config) return;
    this._ensureCardShell();
    const config = this._config;
    const auto = config.tile_columns === AUTO_TILE_COLUMNS;
    const tileOpacity = { off: 0, default: 0.07, high: 0.105, extra_high: 0.21 };

    this.style.display = "block";
    this.style.height = "100%";
    this._card.classList.toggle("status-grid-card--hide-borders", config.hide_borders);
    this._card.style.setProperty("--sgc-title-size", `${config.title_size}px`);
    this._card.style.setProperty("--sgc-title-weight", config.title_weight);
    this._card.style.setProperty("--sgc-tile-bg-opacity", String(tileOpacity[config.tile_contrast]));
    this._grid.classList.toggle("grid--auto", auto);
    this._grid.classList.toggle("grid--stack-small", config.stack_on_small_screens);
    if (auto) this._grid.style.removeProperty("--tile-columns");
    else this._grid.style.setProperty("--tile-columns", String(config.tile_columns));

    while (this._tiles.length > config.tiles.length) this._tiles.pop().element.remove();
    config.tiles.forEach((tile, index) => {
      const view = this._tiles[index] ?? (this._tiles[index] = this._createTile());
      const label = String(tile.name || tile.key || "").replaceAll(" ", "");
      const shortLabel = [...label].slice(0, 4).join("\n") || "?";
      setText(view.label, shortLabel);
      view.icon.hidden = !tile.icon;
      if (tile.icon && view.icon.getAttribute("icon") !== tile.icon) view.icon.setAttribute("icon", tile.icon);
      view.main.dataset.entity = tile.entity || "";
      view.main.hidden = !tile.entity;
      view.sub.dataset.entity = tile.sub_entity || "";
      const hideBar = tile.hide_bar || !TILE_PROFILES[tile.profile].supports_bar;
      view.element.classList.toggle("tile--no-bar", hideBar);
      view.bar.hidden = hideBar;
    });
    this._syncTiles();
  }
}

class StatusGridCardEditor extends HTMLElement {
  constructor() {
    super();
    this._elements = {};
    this._initialized = false;
  }

  setConfig(config) {
    const tileCount = this._normalizeTileCount(config?.tile_count ?? config?.tiles?.length);
    const savedTileCount = Math.min(config?.tiles?.length || 0, Math.max(...VALID_TILE_COUNTS));
    this._config = {
      ...(config || {}),
      type: "custom:status-grid-card",
      title: String(config?.title ?? ""),
      title_size: this._normalizeTitleSize(config?.title_size),
      title_weight: this._normalizeTitleWeight(config?.title_weight),
      tile_count: tileCount,
      tile_columns: this._normalizeTileColumns(config?.tile_columns),
      tile_contrast: this._normalizeTileContrast(config?.tile_contrast),
      stack_on_small_screens: Boolean(config?.stack_on_small_screens),
      hide_borders: Boolean(config?.hide_borders),
      colors: {
        ...DEFAULT_STATUS_COLORS,
        ...(config?.colors || {}),
      },
      tiles: buildTiles(config?.tiles, Math.max(tileCount, savedTileCount)),
    };

    this._renderIfNeeded();
    this._syncValues();
  }

  set hass(hass) {
    this._hass = hass;
    this._renderIfNeeded();
    this._syncHass();
  }

  _emitConfig() {
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: true,
        composed: true,
        detail: { config: this._config },
      }),
    );
  }

  _getEventValue(event) {
    if (Object.hasOwn(event?.detail || {}, "value")) {
      return event.detail.value ?? "";
    }

    return event?.target?.value ?? "";
  }

  _updateTitle(value) {
    this._config = { ...this._config, title: value };
    this._emitConfig();
  }

  _updateTitleSize(value) {
    this._config = { ...this._config, title_size: this._normalizeTitleSize(value) };
    this._emitConfig();
  }

  _updateTitleWeight(value) {
    this._config = { ...this._config, title_weight: this._normalizeTitleWeight(value) };
    this._emitConfig();
  }

  _updateTile(index, field, value) {
    const tiles = [...this._config.tiles];
    const nextTile = { ...tiles[index], [field]: value };

    if (field === "profile") {
      const previousProfile = TILE_PROFILES[tiles[index].profile];
      const nextProfileName = normalizeProfile(value);
      const nextProfile = TILE_PROFILES[nextProfileName];
      const thresholdDefaults = getProfileThresholdDefaults(nextProfileName);

      if (!tiles[index]?.name || tiles[index].name === previousProfile.name) {
        nextTile.name = nextProfile.name || "";
      }

      if (!tiles[index]?.icon || tiles[index].icon === previousProfile.icon) {
        nextTile.icon = nextProfile.icon || "";
      }

      if ((tiles[index]?.unit ?? "") === (previousProfile.unit ?? "")) {
        nextTile.unit = nextProfile.unit ?? "";
      }

      if (optionalNumber(tiles[index].bar_min) === previousProfile.bar_min) {
        nextTile.bar_min = nextProfile.bar_min ?? "";
      }

      if (optionalNumber(tiles[index].bar_max) === (previousProfile.bar_max ?? undefined)) {
        nextTile.bar_max = nextProfile.bar_max ?? "";
      }

      if (!nextProfile.supports_threshold_inversion) {
        nextTile.invert_thresholds = false;
      }

      nextTile.warn_threshold = thresholdDefaults.warn_threshold;
      nextTile.bad_threshold = thresholdDefaults.bad_threshold;
    }

    tiles[index] = normalizeTile(nextTile, index);
    this._config = { ...this._config, tiles };
    this._emitConfig();
    this._syncValues();
  }

  _updateTileCount(value) {
    const tileCount = this._normalizeTileCount(value);
    const tiles = buildTiles(this._config.tiles, Math.max(tileCount, this._config.tiles.length));
    this._config = { ...this._config, tile_count: tileCount, tiles };
    this._emitConfig();
    this._syncValues();
  }

  _updateTileColumns(value) {
    const tileColumns = this._normalizeTileColumns(value);
    this._config = { ...this._config, tile_columns: tileColumns };
    this._emitConfig();
  }

  _updateTileContrast(value) {
    const tileContrast = this._normalizeTileContrast(value);
    this._config = { ...this._config, tile_contrast: tileContrast };
    this._emitConfig();
  }

  _updateStackOnSmallScreens(value) {
    this._config = { ...this._config, stack_on_small_screens: Boolean(value) };
    this._emitConfig();
  }

  _updateHideBorders(value) {
    this._config = { ...this._config, hide_borders: Boolean(value) };
    this._emitConfig();
  }

  _updateColor(key, value) {
    const colors = {
      ...DEFAULT_STATUS_COLORS,
      ...(this._config.colors || {}),
      [key]: value || DEFAULT_STATUS_COLORS[key],
    };
    this._config = { ...this._config, colors };
    this._emitConfig();
  }

  _getTileSummary(index) {
    const tile = this._config.tiles[index];
    const profile = TILE_PROFILES[tile.profile];
    const title = tile.name || profile.name || `Tile ${index + 1}`;
    const metaParts = [profile.name || tile.profile || "Custom"];

    if (tile.entity) {
      metaParts.push(tile.entity);
    }

    return {
      title,
      meta: metaParts.filter(Boolean).join(" • "),
    };
  }

  _syncTileSummaries() {
    if (!this._initialized || !this._config) return;

    (this._config.tiles || []).forEach((_, index) => {
      const summary = this._getTileSummary(index);
      const titleEl = this.querySelector(`[data-tile-title="${index}"]`);
      const metaEl = this.querySelector(`[data-tile-meta="${index}"]`);

      if (titleEl) {
        titleEl.textContent = summary.title;
      }

      if (metaEl) {
        metaEl.textContent = summary.meta;
      }
    });
  }

  _renderIfNeeded() {
    if (this._initialized) return;

    this.innerHTML = `
      <div class="editor">
        <label class="editor-code">
          <span>Title</span>
          <ha-code-editor
            id="title"
            mode="yaml"
            autocomplete-entities=""
            dir="ltr"
          ></ha-code-editor>
        </label>
        <div class="editor-inline">
          <ha-selector id="title_size"></ha-selector>
          <ha-selector id="title_weight"></ha-selector>
        </div>
        <ha-selector id="tile_count"></ha-selector>
        <ha-selector id="tile_columns"></ha-selector>
        <ha-selector id="tile_contrast"></ha-selector>
        <ha-selector id="stack_on_small_screens"></ha-selector>
        <ha-selector id="hide_borders"></ha-selector>
        <div class="editor-section">
          <div class="editor-section__title">COLORS</div>
          <label class="editor-color">
            <span>Normal</span>
            <input id="color_good" type="color" />
          </label>
          <label class="editor-color">
            <span>Medium</span>
            <input id="color_warn" type="color" />
          </label>
          <label class="editor-color">
            <span>Critical</span>
            <input id="color_bad" type="color" />
          </label>
        </div>
        ${Array.from({ length: Math.max(...VALID_TILE_COUNTS) }, (_, index) => `
          <ha-expansion-panel class="editor-tile" data-tile-panel="${index}" outlined>
            <div slot="header" class="editor-tile__summary">
              <span class="editor-tile__title" data-tile-title="${index}">Tile ${index + 1}</span>
              <span class="editor-tile__meta" data-tile-meta="${index}"></span>
            </div>
            <div class="editor-section editor-section--tile">
              <div class="editor-group">
                <div class="editor-group__title">Header Title</div>
                <div data-index="${index}" data-field-wrap="profile"><ha-selector data-index="${index}" data-field="profile" data-selector-type="profile"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="name"><ha-selector data-index="${index}" data-field="name" data-selector-type="name"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="icon"><ha-selector data-index="${index}" data-field="icon" data-selector-type="icon"></ha-selector></div>
              </div>
              <div class="editor-group">
                <div class="editor-group__title">Entity</div>
                <div data-index="${index}" data-field-wrap="entity"><ha-selector data-index="${index}" data-field="entity" data-selector-type="entity"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="unit"><ha-selector data-index="${index}" data-field="unit" data-selector-type="unit"></ha-selector></div>
              </div>
              <div class="editor-group">
                <div class="editor-group__title">Sub Entity</div>
                <div data-index="${index}" data-field-wrap="sub_entity"><ha-selector data-index="${index}" data-field="sub_entity" data-selector-type="sub_entity"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="sub_unit"><ha-selector data-index="${index}" data-field="sub_unit" data-selector-type="sub_unit"></ha-selector></div>
              </div>
              <div class="editor-group">
                <div class="editor-group__title">Tile</div>
                <div data-index="${index}" data-field-wrap="bar_min"><ha-selector data-index="${index}" data-field="bar_min" data-selector-type="bar_min"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="bar_max"><ha-selector data-index="${index}" data-field="bar_max" data-selector-type="bar_max"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="warn_threshold"><ha-selector data-index="${index}" data-field="warn_threshold" data-selector-type="warn_threshold"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="bad_threshold"><ha-selector data-index="${index}" data-field="bad_threshold" data-selector-type="bad_threshold"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="invert_thresholds"><ha-selector data-index="${index}" data-field="invert_thresholds" data-selector-type="invert_thresholds"></ha-selector></div>
                <div data-index="${index}" data-field-wrap="hide_bar"><ha-selector data-index="${index}" data-field="hide_bar" data-selector-type="hide_bar"></ha-selector></div>
              </div>
            </div>
          </ha-expansion-panel>
        `).join("")}
        <div class="editor-version">Editor bundle ${CARD_VERSION}</div>
      </div>
      <style>
        .editor {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 8px 0;
        }

        .editor-section {
          display: grid;
          gap: 10px;
          padding: 12px;
          border-radius: 12px;
          background: var(--card-background-color, rgba(127,127,127,0.08));
        }

        .editor-section--tile {
          margin-top: 8px;
        }

        .editor-group {
          display: grid;
          gap: 10px;
        }

        .editor-group__title {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          opacity: 0.7;
          padding-top: 2px;
        }

        .editor-section__title {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          opacity: 0.7;
        }

        .editor-tile {
          --expansion-panel-content-padding: 0 0 12px 0;
        }

        .editor-tile__summary {
          list-style: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
        }

        .editor-tile__title {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          opacity: 0.8;
        }

        .editor-tile__meta {
          font-size: 12px;
          color: var(--secondary-text-color);
          text-align: right;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .editor-code {
          display: grid;
          gap: 6px;
        }

        .editor-code span {
          font-size: 13px;
          opacity: 0.8;
        }

        .editor-code ha-code-editor {
          border-radius: 10px;
          overflow: hidden;
        }

        .editor-inline {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .editor-color {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .editor-color span {
          font-size: 13px;
          opacity: 0.8;
        }

        .editor-color input[type="color"] {
          width: 52px;
          height: 36px;
          padding: 0;
          border: none;
          border-radius: 10px;
          background: transparent;
          cursor: pointer;
        }

        .editor-version {
          font-size: 12px;
          color: var(--secondary-text-color);
          opacity: 0.8;
          text-align: right;
        }
      </style>
    `;

    this._elements.title = this.querySelector("#title");
    this._elements.titleSize = this.querySelector("#title_size");
    this._elements.titleWeight = this.querySelector("#title_weight");
    this._elements.tileCount = this.querySelector("#tile_count");
    this._elements.tileColumns = this.querySelector("#tile_columns");
    this._elements.tileContrast = this.querySelector("#tile_contrast");
    this._elements.stackOnSmallScreens = this.querySelector("#stack_on_small_screens");
    this._elements.hideBorders = this.querySelector("#hide_borders");
    this._elements.colorGood = this.querySelector("#color_good");
    this._elements.colorWarn = this.querySelector("#color_warn");
    this._elements.colorBad = this.querySelector("#color_bad");
    this._elements.fields = Array.from(this.querySelectorAll("[data-field]"));
    this._elements.fieldWraps = Array.from(this.querySelectorAll("[data-field-wrap]"));

    this._elements.title?.addEventListener("value-changed", (event) => {
      this._updateTitle(this._getEventValue(event));
    });

    this._elements.titleSize.selector = {
      number: {
        min: 1,
        max: 64,
        mode: "box",
        unit_of_measurement: "px",
      },
    };
    this._elements.titleSize.label = "Title size";

    this._elements.titleSize?.addEventListener("value-changed", (event) => {
      this._updateTitleSize(this._getEventValue(event));
    });

    this._elements.titleWeight.selector = {
      select: {
        mode: "dropdown",
        options: VALID_TITLE_WEIGHTS.map((weight) => ({ value: weight, label: weight })),
      },
    };
    this._elements.titleWeight.label = "Title weight";

    this._elements.titleWeight?.addEventListener("value-changed", (event) => {
      this._updateTitleWeight(this._getEventValue(event));
    });

    this.querySelectorAll('ha-selector[data-selector-type="name"]').forEach((field) => {
      field.selector = { text: {} };
      field.label = "Name";
    });
    this.querySelectorAll('ha-selector[data-selector-type="unit"]').forEach((field) => {
      field.selector = { text: {} };
      field.label = "Unit override";
    });
    this.querySelectorAll('ha-selector[data-selector-type="sub_unit"]').forEach((field) => {
      field.selector = { text: {} };
      field.label = "Sub unit override";
    });
    Object.entries(TILE_NUMBER_FIELDS).forEach(([key, label]) => {
      this.querySelectorAll(`ha-selector[data-selector-type="${key}"]`).forEach((field) => {
        field.selector = { number: { mode: "box", step: "any" } };
        field.label = label;
        field.required = false;
      });
    });

    this._elements.tileCount.selector = {
      select: {
        mode: "dropdown",
        options: VALID_TILE_COUNTS.map((count) => ({ value: String(count), label: String(count) })),
      },
    };
    this._elements.tileCount.label = "Tile count";

    this._elements.tileColumns.selector = {
      select: {
        mode: "dropdown",
        options: [
          { value: AUTO_TILE_COLUMNS, label: "Auto" },
          { value: "1", label: "Column" },
          { value: "2", label: "2 x 2" },
          { value: "4", label: "Row" },
        ],
      },
    };
    this._elements.tileColumns.label = "Widget layout";

    this._elements.tileContrast.selector = {
      select: {
        mode: "dropdown",
        options: [
          { value: "off", label: "Off" },
          { value: "default", label: "Default" },
          { value: "high", label: "High" },
          { value: "extra_high", label: "Extra high" },
        ],
      },
    };
    this._elements.tileContrast.label = "Tile contrast";

    this._elements.stackOnSmallScreens.selector = { boolean: {} };
    this._elements.stackOnSmallScreens.label = "Stack on small screens";

    this._elements.hideBorders.selector = { boolean: {} };
    this._elements.hideBorders.label = "Hide borders";
    this._configureSelectors();

    const handleTileCountChange = (event) => {
      this._updateTileCount(this._getEventValue(event));
    };

    const handleTileColumnsChange = (event) => {
      this._updateTileColumns(this._getEventValue(event));
    };

    const handleTileContrastChange = (event) => {
      this._updateTileContrast(this._getEventValue(event));
    };

    const handleStackOnSmallScreensChange = (event) => {
      this._updateStackOnSmallScreens(this._getEventValue(event));
    };

    const handleHideBordersChange = (event) => {
      this._updateHideBorders(this._getEventValue(event));
    };

    this._elements.tileCount?.addEventListener("value-changed", handleTileCountChange);
    this._elements.tileColumns?.addEventListener("value-changed", handleTileColumnsChange);
    this._elements.tileContrast?.addEventListener("value-changed", handleTileContrastChange);
    this._elements.stackOnSmallScreens?.addEventListener("value-changed", handleStackOnSmallScreensChange);
    this._elements.hideBorders?.addEventListener("value-changed", handleHideBordersChange);

    this._elements.colorGood?.addEventListener("input", (event) => {
      this._updateColor("good", event.target.value);
    });

    this._elements.colorWarn?.addEventListener("input", (event) => {
      this._updateColor("warn", event.target.value);
    });

    this._elements.colorBad?.addEventListener("input", (event) => {
      this._updateColor("bad", event.target.value);
    });

    this._elements.fields.forEach((field) => {
      const eventName = field.tagName.toLowerCase() === "ha-selector"
        ? "value-changed"
        : "input";

      field.addEventListener(eventName, (event) => {
        const index = Number(field.dataset.index);
        const key = field.dataset.field;
        const value = this._getEventValue(event);
        this._updateTile(index, key, value);
      });
    });

    this._initialized = true;
    this._syncHass();
  }

  _normalizeTileColumns(value) {
    if (value === AUTO_TILE_COLUMNS) return AUTO_TILE_COLUMNS;
    const num = Number(value);
    if (VALID_TILE_COLUMNS.includes(num)) return num;
    return DEFAULT_TILE_COLUMNS;
  }

  _normalizeTileCount(value) {
    const num = Number(value);
    if (VALID_TILE_COUNTS.includes(num)) return num;
    return DEFAULT_TILE_COUNT;
  }

  _normalizeTitleSize(value) {
    const num = Number(value);
    return Number.isFinite(num) && num > 0 ? num : DEFAULT_TITLE_SIZE;
  }

  _normalizeTitleWeight(value) {
    const normalized = String(value || "").trim();
    if (VALID_TITLE_WEIGHTS.includes(normalized)) return normalized;
    return DEFAULT_TITLE_WEIGHT;
  }

  _normalizeTileContrast(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (VALID_TILE_CONTRASTS.includes(normalized)) return normalized;
    return DEFAULT_TILE_CONTRAST;
  }

  _isFieldVisibleForTile(tile, fieldName) {
    const visibilityRule = EDITOR_FIELD_VISIBILITY[fieldName];
    if (!visibilityRule) return true;
    return visibilityRule(TILE_PROFILES[tile.profile], tile) !== false;
  }

  _configureSelectors() {
    this.querySelectorAll('ha-selector[data-selector-type="hide_bar"]').forEach((field) => {
      field.selector = { boolean: {} };
      field.label = "Hide bar";
    });

    this.querySelectorAll('ha-selector[data-selector-type="invert_thresholds"]').forEach((field) => {
      field.selector = { boolean: {} };
      field.label = "Invert thresholds";
    });

    this.querySelectorAll('ha-selector[data-selector-type="profile"]').forEach((field) => {
      field.selector = {
        select: {
          mode: "dropdown",
          options: [
            { value: "cpu", label: "CPU" },
            { value: "memory", label: "Memory" },
            { value: "disk", label: "Disk" },
            { value: "temperature", label: "Temperature" },
            { value: "power", label: "Power" },
            { value: "network", label: "Network" },
            { value: "fan", label: "Fan" },
            { value: "time", label: "Time" },
            { value: "voltage", label: "Voltage" },
            { value: "battery", label: "Battery" },
            { value: "humidity", label: "Humidity" },
            { value: "energy", label: "Energy" },
            { value: "dbm", label: "dBm" },
            { value: "custom", label: "Custom" },
          ],
        },
      };
      field.label = "Profile";
    });

    this.querySelectorAll('ha-selector[data-selector-type="icon"]').forEach((field) => {
      field.selector = { icon: {} };
      field.label = "Icon";
    });

    this.querySelectorAll('ha-selector[data-selector-type="entity"]').forEach((field) => {
      field.selector = { entity: {} };
      field.label = " ";
      field.required = true;
    });

    this.querySelectorAll('ha-selector[data-selector-type="sub_entity"]').forEach((field) => {
      field.selector = { entity: {} };
      field.label = " ";
      field.required = false;
      field.clearable = true;
    });
  }

  _syncHass() {
    if (!this._initialized || !this._hass) return;

    if (this._elements.title) {
      this._elements.title.hass = this._hass;
    }

    if (this._elements.titleSize) {
      this._elements.titleSize.hass = this._hass;
    }

    if (this._elements.titleWeight) {
      this._elements.titleWeight.hass = this._hass;
    }

    if (this._elements.tileCount) {
      this._elements.tileCount.hass = this._hass;
    }

    if (this._elements.tileColumns) {
      this._elements.tileColumns.hass = this._hass;
    }

    if (this._elements.tileContrast) {
      this._elements.tileContrast.hass = this._hass;
    }

    if (this._elements.stackOnSmallScreens) {
      this._elements.stackOnSmallScreens.hass = this._hass;
    }

    if (this._elements.hideBorders) {
      this._elements.hideBorders.hass = this._hass;
    }

    this._elements.fields?.forEach((field) => {
      field.hass = this._hass;
    });
  }

  _syncValues() {
    if (!this._initialized || !this._config) return;

    if (this._elements.title && this._elements.title.value !== this._config.title) {
      this._elements.title.value = this._config.title || "";
    }

    if (
      this._elements.titleSize
      && this._elements.titleSize.value !== this._config.title_size
    ) {
      this._elements.titleSize.value = this._config.title_size;
    }

    if (
      this._elements.titleWeight
      && this._elements.titleWeight.value !== this._normalizeTitleWeight(this._config.title_weight)
    ) {
      this._elements.titleWeight.value = this._normalizeTitleWeight(this._config.title_weight);
    }

    if (
      this._elements.tileCount &&
      this._elements.tileCount.value !== String(this._config.tile_count || DEFAULT_TILE_COUNT)
    ) {
      this._elements.tileCount.value = String(this._config.tile_count || DEFAULT_TILE_COUNT);
    }

    if (
      this._elements.tileColumns &&
      this._elements.tileColumns.value !== String(this._config.tile_columns || DEFAULT_TILE_COLUMNS)
    ) {
      this._elements.tileColumns.value = String(
        this._config.tile_columns || DEFAULT_TILE_COLUMNS,
      );
    }

    if (
      this._elements.tileContrast
      && this._elements.tileContrast.value !== this._normalizeTileContrast(this._config.tile_contrast)
    ) {
      this._elements.tileContrast.value = this._normalizeTileContrast(this._config.tile_contrast);
    }

    if (
      this._elements.stackOnSmallScreens
      && this._elements.stackOnSmallScreens.value !== Boolean(this._config.stack_on_small_screens)
    ) {
      this._elements.stackOnSmallScreens.value = Boolean(this._config.stack_on_small_screens);
    }

    if (
      this._elements.hideBorders
      && this._elements.hideBorders.value !== Boolean(this._config.hide_borders)
    ) {
      this._elements.hideBorders.value = Boolean(this._config.hide_borders);
    }

    const colors = {
      ...DEFAULT_STATUS_COLORS,
      ...(this._config.colors || {}),
    };

    if (this._elements.colorGood && this._elements.colorGood.value !== colors.good) {
      this._elements.colorGood.value = colors.good;
    }

    if (this._elements.colorWarn && this._elements.colorWarn.value !== colors.warn) {
      this._elements.colorWarn.value = colors.warn;
    }

    if (this._elements.colorBad && this._elements.colorBad.value !== colors.bad) {
      this._elements.colorBad.value = colors.bad;
    }

    this._elements.fields?.forEach((field) => {
      const index = Number(field.dataset.index);
      const key = field.dataset.field;
      const tile = this._config.tiles[index] || {};
      const nextValue = Object.hasOwn(TILE_NUMBER_FIELDS, key)
        ? optionalNumber(tile[key])
        : tile[key] ?? "";

      if (field.value !== nextValue) {
        field.value = nextValue;
      }
    });

    this._syncTileVisibility();
    this._syncTileSummaries();
  }

  _syncTileVisibility() {
    if (!this._initialized || !this._config) return;

    const tileCount = this._normalizeTileCount(this._config.tile_count);
    this.querySelectorAll("[data-tile-panel]").forEach((panel) => {
      const index = Number(panel.dataset.tilePanel);
      panel.hidden = index >= tileCount;
    });

    this._elements.fieldWraps?.forEach((wrap) => {
      const index = Number(wrap.dataset.index);
      const fieldName = wrap.dataset.fieldWrap;
      const tile = this._config.tiles[index] || getDefaultTile(index);
      wrap.hidden = !this._isFieldVisibleForTile(tile, fieldName);
    });
  }
}

if (!customElements.get("status-grid-card")) {
  customElements.define("status-grid-card", StatusGridCard);
}

if (!customElements.get("status-grid-card-editor")) {
  customElements.define("status-grid-card-editor", StatusGridCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "status-grid-card",
  name: "Status Grid Card",
  description: "Flexible status and metric grid card with a built-in visual editor.",
});
