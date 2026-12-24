/* modules/projects/image.ts/src/canvas/Canvas.ts */
import { makeRAFCycle, getCorrectOrientation, orientationNumberMap, whenAnyScreenChanges } from "@fest-lib/dom";
import { yieldToMain } from "@fest-lib/core";
import { applyThemeFromWallpaper, restoreWallpaperThemeCache } from "../engine/WallpaperTheme.js";

const WALLPAPER_STORAGE_KEY = "rs-wallpaper-image";
const DEFAULT_WALLPAPER_URL = "/assets/wallpaper.jpg";
export const USER_WALLPAPER_PATH = "/assets/user-wallpaper";
export const USER_WALLPAPER_CACHE = "cwsp-user-wallpaper";
export const WALLPAPER_IDB_MARKER = "idb:rs-wallpaper";
const IDB_NAME = "cwsp-wallpaper-v1";
const IDB_STORE = "blobs";
const IDB_KEY = "current";
const LOCAL_STORAGE_SAFE_CHARS = 512_000;
const APP_WALLPAPER_CANVAS_SELECTOR =
    '[data-app-layer="canvas"] canvas[is="ui-canvas"], [data-app-layer="canvas"] canvas.ui-canvas';

export type CanvasLayerState = {
    root: HTMLElement;
    canvas: HTMLCanvasElement;
    glow: HTMLDivElement;
    disposeOrient?: () => void;
};

let liveObjectUrl: string | null = null;
let wallpaperEpoch = 0;

const currentOrientNumber = (): number =>
    orientationNumberMap?.[getCorrectOrientation()] ?? 0;

const isIdbPointer = (pointer: string): boolean => pointer.startsWith("idb:");
const isUnusableStoredUrl = (pointer: string): boolean =>
    /^blob:/i.test(pointer) ||
    (/^data:/i.test(pointer) && (!/^data:image\//i.test(pointer) || pointer.length > LOCAL_STORAGE_SAFE_CHARS));
const isInlinePayload = (url: string): boolean => /^(data|blob):/i.test(url);

const revokeLiveObjectUrl = (): void => {
    wallpaperEpoch += 1;
    if (liveObjectUrl) {
        try { URL.revokeObjectURL(liveObjectUrl); } catch { /* ignore */ }
    }
    liveObjectUrl = null;
    warmPromise = null;
};

const adoptWallpaperBlob = (blob: Blob, epoch: number): string | null => {
    if (epoch !== wallpaperEpoch) return null;
    return liveObjectUrl ??= URL.createObjectURL(blob);
};

const openWallpaperDb = (): Promise<IDBDatabase> => new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
        reject(new Error("indexedDB unavailable"));
        return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("IDB open failed"));
});

const writeWallpaperDb = async (blob?: Blob): Promise<void> => {
    const db = await openWallpaperDb();
    try {
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, "readwrite");
            const store = tx.objectStore(IDB_STORE);
            tx.oncomplete = () => resolve();
            tx.onerror = tx.onabort = () => reject(tx.error || new Error("IDB write failed"));
            if (blob) store.put(blob, IDB_KEY);
            else store.delete(IDB_KEY);
        });
    } finally {
        db.close();
    }
};

const idbGetWallpaper = async (): Promise<Blob | null> => {
    const db = await openWallpaperDb();
    try {
        return await new Promise<Blob | null>((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, "readonly");
            const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
            req.onsuccess = () => resolve(req.result instanceof Blob ? req.result : null);
            req.onerror = tx.onabort = () => reject(req.error || tx.error || new Error("IDB get failed"));
        });
    } finally {
        db.close();
    }
};

const cacheUserWallpaper = async (blob: Blob): Promise<void> => {
    if (typeof caches === "undefined" || blob.size <= 0) return;
    const cache = await caches.open(USER_WALLPAPER_CACHE);
    const type = blob.type.startsWith("image/") ? blob.type : "image/jpeg";
    await cache.put(new Request(USER_WALLPAPER_PATH), new Response(blob, { headers: { "Content-Type": type } }));
};

const clearCachedUserWallpaper = async (): Promise<void> => {
    if (typeof caches === "undefined") return;
    const cache = await caches.open(USER_WALLPAPER_CACHE);
    await cache.delete(new Request(USER_WALLPAPER_PATH));
};

const readStoragePointer = (): string => {
    try {
        return localStorage.getItem(WALLPAPER_STORAGE_KEY)?.trim() || DEFAULT_WALLPAPER_URL;
    } catch {
        return DEFAULT_WALLPAPER_URL;
    }
};

const writeStoragePointer = (value: string): boolean => {
    // Object URLs are session-only. Persist the blob in IDB instead.
    if (/^blob:/i.test(value)) return false;
    try {
        localStorage.setItem(WALLPAPER_STORAGE_KEY, value);
        return true;
    } catch {
        return false;
    }
};

const processHostSkipsBundledWallpaper = (): boolean => {
    try {
        const sku = String(document.documentElement?.dataset?.cwspSku || "").toLowerCase();
        const host = String(globalThis.location?.hostname || "").toLowerCase();
        return sku === "process" || ["process.u2re.space", "workcenter.u2re.space", "ai.u2re.space"].includes(host);
    } catch {
        return false;
    }
};

export const resolveAppWallpaperUrl = async (): Promise<string> => {
    if (liveObjectUrl) return liveObjectUrl;
    const pointer = readStoragePointer();
    if (isIdbPointer(pointer) || isUnusableStoredUrl(pointer)) {
        const epoch = wallpaperEpoch;
        try {
            const blob = await idbGetWallpaper();
            if (epoch !== wallpaperEpoch) return resolveAppWallpaperUrl();
            const url = blob ? adoptWallpaperBlob(blob, epoch) : null;
            if (url) {
                if (!isIdbPointer(pointer)) writeStoragePointer(WALLPAPER_IDB_MARKER);
                return url;
            }
        } catch (err) {
            if (epoch !== wallpaperEpoch) return resolveAppWallpaperUrl();
            console.warn("[fest/image] wallpaper IDB restore failed", err);
        }
        return processHostSkipsBundledWallpaper() ? "" : DEFAULT_WALLPAPER_URL;
    }
    return pointer === DEFAULT_WALLPAPER_URL && processHostSkipsBundledWallpaper() ? "" : pointer;
};

export const getWallpaperStoragePointer = (): string => readStoragePointer();

type WarmedWallpaper = { url: string; blob: Blob };
let warmPromise: Promise<WarmedWallpaper | null> | null = null;

export const warmAppWallpaper = (): Promise<WarmedWallpaper | null> => {
    if (warmPromise) return warmPromise;
    const epoch = wallpaperEpoch;
    warmPromise = (async (): Promise<WarmedWallpaper | null> => {
        const pointer = readStoragePointer();
        if (isIdbPointer(pointer) || isUnusableStoredUrl(pointer)) {
            const blob = await idbGetWallpaper();
            if (!blob || epoch !== wallpaperEpoch) return null;
            void cacheUserWallpaper(blob).catch(() => undefined);
            const url = adoptWallpaperBlob(blob, epoch);
            return url ? { url, blob } : null;
        }
        if (pointer === DEFAULT_WALLPAPER_URL && processHostSkipsBundledWallpaper()) return null;
        const rsp = await fetch(pointer, { cache: "force-cache", priority: "high" } as RequestInit);
        if (!rsp.ok) return null;
        const blob = await rsp.blob();
        if (epoch !== wallpaperEpoch || !blob.size || (blob.type && !blob.type.startsWith("image/"))) return null;
        return { url: pointer, blob };
    })().catch(() => null);
    return warmPromise;
};

const warmedBlobFor = async (src: string): Promise<Blob | null> => {
    if (!warmPromise || !src) return null;
    const warm = await warmPromise;
    return warm && (warm.url === src || warm.url === src.split("#")[0]) ? warm.blob : null;
};

const setOrientAttrs = (canvas: HTMLCanvasElement, n: number): void => {
    const s = String(n);
    if (canvas.getAttribute("data-orient") !== s) canvas.setAttribute("data-orient", s);
    if (canvas.getAttribute("orient") !== s) canvas.setAttribute("orient", s);
    canvas.style.setProperty("--orient", s);
};

export const syncCanvasOrient = (canvas: HTMLCanvasElement): (() => void) => {
    const apply = (): void => {
        const n = currentOrientNumber();
        setOrientAttrs(canvas, n);
        (canvas as HTMLCanvasElement & { orient?: number }).orient = n;
    };
    apply();
    return whenAnyScreenChanges(apply);
};

export const syncAppWallpaperOrient = (): void => {
    const n = currentOrientNumber();
    document.querySelectorAll<HTMLCanvasElement>(APP_WALLPAPER_CANVAS_SELECTOR)
        .forEach((canvas) => setOrientAttrs(canvas, n));
};

const paintWallpaperOnCanvases = (url: string): void => {
    const n = currentOrientNumber();
    document.querySelectorAll<HTMLCanvasElement>(APP_WALLPAPER_CANVAS_SELECTOR).forEach((canvas) => {
        setOrientAttrs(canvas, n);
        canvas.setAttribute("data-src", url);
    });
};

export const refreshAppWallpaperPaint = (): void => {
    const epoch = wallpaperEpoch;
    void resolveAppWallpaperUrl().then((url) => {
        if (epoch === wallpaperEpoch) paintWallpaperOnCanvases(url);
    });
};

const syncGlowToTheme = (glow: HTMLElement): void => {
    glow.style.background = "none";
    glow.style.backgroundColor = "transparent";
};

const applyWallpaperTheme = (source: Blob | string): void => {
    void applyThemeFromWallpaper(source, { force: true }).then(() => {
        document.querySelectorAll<HTMLElement>(".app-canvas__glow").forEach(syncGlowToTheme);
    }).catch((err) => console.warn("[fest/image] wallpaper theme failed", err));
};

const dispatchWallpaperChange = (pointer: string, url: string): void => {
    try {
        globalThis.dispatchEvent?.(new CustomEvent("cwsp-wallpaper-change", { detail: { pointer, url } }));
    } catch { /* ignore */ }
};

export const setAppWallpaperFromBlob = async (blob: Blob): Promise<string> => {
    if (!(blob instanceof Blob) || blob.size <= 0) {
        setAppWallpaper(DEFAULT_WALLPAPER_URL);
        return DEFAULT_WALLPAPER_URL;
    }
    revokeLiveObjectUrl();
    const epoch = wallpaperEpoch;
    const url = liveObjectUrl = URL.createObjectURL(blob);
    warmPromise = Promise.resolve({ url, blob });
    paintWallpaperOnCanvases(url);
    applyWallpaperTheme(blob);
    let pointer = readStoragePointer();
    try {
        await writeWallpaperDb(blob);
        if (epoch === wallpaperEpoch) {
            if (writeStoragePointer(WALLPAPER_IDB_MARKER)) pointer = WALLPAPER_IDB_MARKER;
            void cacheUserWallpaper(blob).catch(() => undefined);
        }
    } catch (err) {
        console.warn("[fest/image] wallpaper IDB persist failed", err);
        try {
            const reader = new FileReader();
            const dataUrl = await new Promise<string>((resolve, reject) => {
                reader.onload = () => resolve(String(reader.result || ""));
                reader.onerror = () => reject(reader.error || new Error("read failed"));
                reader.readAsDataURL(blob);
            });
            if (epoch === wallpaperEpoch && dataUrl && !isUnusableStoredUrl(dataUrl)) {
                if (writeStoragePointer(dataUrl)) pointer = dataUrl;
                else console.warn("[fest/image] wallpaper localStorage persist failed");
            }
        } catch { /* keep the current session wallpaper */ }
    }
    if (epoch === wallpaperEpoch) dispatchWallpaperChange(pointer, url);
    return liveObjectUrl ?? resolveAppWallpaperUrl();
};

export const setAppWallpaper = (wallpaperUrl: string): void => {
    const value = String(wallpaperUrl || "").trim() || DEFAULT_WALLPAPER_URL;
    if (isInlinePayload(value) || value.length > LOCAL_STORAGE_SAFE_CHARS) {
        void (async () => {
            try {
                const response = await fetch(value);
                if (!response.ok) throw new Error(`Wallpaper HTTP ${response.status}`);
                await setAppWallpaperFromBlob(await response.blob());
            } catch (err) {
                console.warn("[fest/image] setAppWallpaper inline persist failed", err);
                const fallback = /^blob:/i.test(value) ? DEFAULT_WALLPAPER_URL : value;
                paintWallpaperOnCanvases(fallback);
                applyWallpaperTheme(fallback);
            }
        })();
        return;
    }
    revokeLiveObjectUrl();
    void writeWallpaperDb().catch(() => undefined);
    void clearCachedUserWallpaper().catch(() => undefined);
    if (!writeStoragePointer(value)) console.warn("[fest/image] wallpaper pointer write failed");
    const url = value === DEFAULT_WALLPAPER_URL && processHostSkipsBundledWallpaper() ? "" : value;
    paintWallpaperOnCanvases(url);
    if (url) applyWallpaperTheme(url);
    dispatchWallpaperChange(value, url);
};

const WALLPAPER_LAYOUT_KEY = "rs-wallpaper-layout";
export type WallpaperPosition = "start" | "center" | "end" | `${number}%`;
export type WallpaperLayout = { scale: number; positionX: WallpaperPosition; positionY: WallpaperPosition };

const normalizeWallpaperScale = (raw: unknown): number => {
    const n = typeof raw === "number" ? raw : typeof raw === "string"
        ? Number(raw.trim().toLowerCase().replace(/x$/, "")) : NaN;
    return Number.isFinite(n) && n > 0 ? n : 1;
};

const normalizeWallpaperPosition = (raw: unknown): WallpaperPosition => {
    const value = typeof raw === "string" ? raw.trim().toLowerCase() : "";
    if (value === "start" || value === "center" || value === "end") return value;
    if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)%$/.test(value)) {
        const percent = Number(value.slice(0, -1));
        if (Number.isFinite(percent)) return `${Math.max(0, Math.min(100, percent))}%`;
    }
    return "center";
};

const wallpaperPositionRatio = (raw: string | null): number => {
    const position = normalizeWallpaperPosition(raw);
    if (position === "start") return 0;
    if (position === "center") return 0.5;
    if (position === "end") return 1;
    return Number(position.slice(0, -1)) / 100;
};

const normalizeWallpaperLayout = (layout?: Partial<WallpaperLayout> | null): WallpaperLayout => ({
    scale: normalizeWallpaperScale(layout?.scale),
    positionX: normalizeWallpaperPosition(layout?.positionX),
    positionY: normalizeWallpaperPosition(layout?.positionY)
});

let sessionWallpaperLayout: WallpaperLayout | undefined;
export const getAppWallpaperLayout = (): WallpaperLayout => {
    if (sessionWallpaperLayout) return { ...sessionWallpaperLayout };
    try {
        return normalizeWallpaperLayout(JSON.parse(localStorage.getItem(WALLPAPER_LAYOUT_KEY) ?? "null"));
    } catch {
        return normalizeWallpaperLayout();
    }
};

const wallpaperLayoutAttrs = (layout: WallpaperLayout) => ({
    scale: String(layout.scale), "position-x": layout.positionX, "position-y": layout.positionY
});

let defaultWallpaperLayoutAttrs = wallpaperLayoutAttrs(getAppWallpaperLayout());
const applyWallpaperLayout = (canvas: HTMLCanvasElement, layout: WallpaperLayout): void => {
    for (const [name, value] of Object.entries(wallpaperLayoutAttrs(layout))) {
        if (canvas.getAttribute(name) !== value) canvas.setAttribute(name, value);
    }
};

export const syncWallpaperLayoutAttrs = (): void => {
    const layout = getAppWallpaperLayout();
    defaultWallpaperLayoutAttrs = wallpaperLayoutAttrs(layout);
    if (typeof document === "undefined") return;
    document.querySelectorAll<HTMLCanvasElement>(APP_WALLPAPER_CANVAS_SELECTOR)
        .forEach((canvas) => applyWallpaperLayout(canvas, layout));
};

export const setAppWallpaperLayout = (patch: Partial<WallpaperLayout>): void => {
    const layout = normalizeWallpaperLayout({ ...getAppWallpaperLayout(), ...patch });
    sessionWallpaperLayout = layout;
    try { localStorage.setItem(WALLPAPER_LAYOUT_KEY, JSON.stringify(layout)); } catch { /* session-only */ }
    syncWallpaperLayoutAttrs();
};

// Shared caches used by other canvas integrations.
const blobImageSymbol = Symbol.for("image.canvas.blob");
const delayedSymbol = Symbol.for("image.canvas.delayed");
const schedulerSymbol = Symbol.for("image.canvas.scheduler");
const failedWallpaperSrcSymbol = Symbol.for("image.canvas.failedWallpaperSrc");
const bindCacheSymbol = Symbol.for("image.canvas.bindCache");
const shared = globalThis as typeof globalThis & Record<symbol, unknown>;
export const blobImageMap = (shared[blobImageSymbol] ??= new WeakMap()) as WeakMap<object, Promise<ImageBitmap>>;
export const delayed = (shared[delayedSymbol] ??= new Map()) as Map<number, Function | null>;
export const schedulerRf = (shared[schedulerSymbol] ??= makeRAFCycle()) as ReturnType<typeof makeRAFCycle>;
export const failedWallpaperSrc = (shared[failedWallpaperSrcSymbol] ??= new Set()) as Set<string>;
export const bindCache = (shared[bindCacheSymbol] ??= new WeakMap()) as WeakMap<object, Function>;

export const initializeAppCanvasLayer = (
    container: HTMLElement,
    { visualViewport = true }: { visualViewport?: boolean } = {}
): CanvasLayerState => {
    const root = container;
    const doc = root.ownerDocument;
    root.replaceChildren();
    root.dataset.appLayer = "canvas";
    Object.assign(root.style, { position: "fixed", inset: "auto", insetInline: "0px", insetBlockStart: "0px", overflow: "hidden", background: "none", backgroundColor: "transparent" });

    const glow = doc.createElement("div");
    glow.className = "app-canvas__glow";
    Object.assign(glow.style, { position: "fixed", inset: "auto", insetInline: "0px", insetBlockStart: "0px", pointerEvents: "none", opacity: "0" });
    syncGlowToTheme(glow);

    const canvas = doc.createElement("canvas", { is: "ui-canvas" });
    canvas.className = "app-canvas__image ui-canvas";
    if (visualViewport) canvas.setAttribute("data-visual-viewport", "");
    Object.assign(canvas.style, {
        position: "fixed", inset: "0", pointerEvents: "none",
        inlineSize: "min(100cqi, 100dvi)", blockSize: "min(100cqb, 100dvb)",
        maxInlineSize: "min(100cqi, 100dvi)", maxBlockSize: "min(100cqb, 100dvb)",
        opacity: "1", mixBlendMode: "normal", filter: "none", backdropFilter: "none"
    });
    canvas.style.setProperty("dynamic-range-limit", "no-limit");
    canvas.style.setProperty("color-space", getCurrentDisplayColorSpace(doc.defaultView));
    canvas.style.setProperty("background-color", "transparent", "important");
    canvas.style.setProperty("opacity", "1", "important");
    canvas.setAttribute("is", "ui-canvas");

    if (processHostSkipsBundledWallpaper()) failedWallpaperSrc.add(DEFAULT_WALLPAPER_URL);
    const pointer = readStoragePointer();
    const coldUrl = isIdbPointer(pointer) ? USER_WALLPAPER_PATH : isInlinePayload(pointer) ? "" : pointer;
    const epoch = wallpaperEpoch;
    const warming = warmAppWallpaper();
    applyWallpaperLayout(canvas, getAppWallpaperLayout());
    const disposeOrient = syncCanvasOrient(canvas);
    if (coldUrl && !failedWallpaperSrc.has(coldUrl)) canvas.setAttribute("data-src", coldUrl);
    root.append(canvas);
    restoreWallpaperThemeCache();

    void (async () => {
        // Prefer the warmed blob for an IDB wallpaper, without reloading the bundled photo.
        const wallpaper = await resolveAppWallpaperUrl();
        if (epoch !== wallpaperEpoch || !root.contains(canvas) || !wallpaper || failedWallpaperSrc.has(wallpaper)) return;
        if (canvas.getAttribute("data-src") !== wallpaper) canvas.setAttribute("data-src", wallpaper);
        const warm = wallpaper.startsWith("blob:") ? await warming : null;
        const source = wallpaper.startsWith("blob:") ? (warm?.url === wallpaper ? warm.blob : await idbGetWallpaper().catch(() => null)) || wallpaper : wallpaper;
        const extract = (): void => {
            if (epoch !== wallpaperEpoch || !canvas.isConnected) return;
            void applyThemeFromWallpaper(source).then(() => syncGlowToTheme(glow))
                .catch((err) => console.warn("[fest/image] wallpaper theme restore failed", err));
        };
        const win = doc.defaultView;
        if (typeof win?.requestIdleCallback === "function") win.requestIdleCallback(extract, { timeout: 1200 });
        else globalThis.setTimeout(extract, 320);
    })();

    return { root, canvas, glow, disposeOrient };
};

type DimensionalImage = { naturalWidth?: number; naturalHeight?: number; width?: number; height?: number };
const getImgWidth = (img: DimensionalImage): number => img.naturalWidth || img.width || 1;
const getImgHeight = (img: DimensionalImage): number => img.naturalHeight || img.height || 1;
const HALF_PI = Math.PI / 2;

export const callByFrame = (pointerId: number, cb: Function | null): void => { delayed.set(pointerId, cb); };
export const cover = (ctx: CanvasRenderingContext2D, img: DimensionalImage, scale = 1, port: number, orient = 0): void => {
    const { width, height } = ctx.canvas;
    ctx.translate(Math.round(width / 2), Math.round(height / 2));
    ctx.rotate(Math.round((-orient || 0) + (1 - port)) * HALF_PI);
    ctx.translate(Math.round(-(getImgWidth(img) / 2) * scale), Math.round(-(getImgHeight(img) / 2) * scale));
};

function getCurrentDisplayColorSpace(win?: Window | null): "rec2020" | "display-p3" | "srgb" {
    if (win?.matchMedia("(color-gamut: rec2020)").matches) return "rec2020";
    if (win?.matchMedia("(color-gamut: p3)").matches) return "display-p3";
    return "srgb";
}

const create2dContext = (canvas: HTMLCanvasElement): CanvasRenderingContext2D | null => {
    const opts = {
        alpha: true, desynchronized: true, powerPreference: "high-performance", preserveDrawingBuffer: true,
        colorSpace: getCurrentDisplayColorSpace(canvas.ownerDocument.defaultView),
        colorType: "float16", pixelFormat: "rgba-float16"
    } as CanvasRenderingContext2DSettings;
    try {
        return canvas.getContext("2d", opts) ?? canvas.getContext("2d");
    } catch {
        return canvas.getContext("2d");
    }
};

export const createImageBitmapCache = (source: ImageBitmapSource): Promise<ImageBitmap> => {
    const cached = blobImageMap.get(source);
    if (cached) return cached;
    const pending = (async () => {
        if (typeof Blob === "function" && source instanceof Blob && source.size > 180_000) {
            const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
            const css = Math.max(globalThis.screen?.width || 0, globalThis.screen?.height || 0, 800);
            try {
                return await createImageBitmap(source, { resizeWidth: Math.round(css * dpr), resizeQuality: "high" });
            } catch { /* older WebView: full decode */ }
        }
        return createImageBitmap(source);
    })().catch((err) => {
        blobImageMap.delete(source);
        throw err;
    });
    blobImageMap.set(source, pending);
    return pending;
};

// Viewport canvases retain full source resolution instead of pre-downsampling.
const viewportBitmapCache = new WeakMap<Blob, Promise<ImageBitmap>>();
const getViewportBitmap = (blob: Blob): Promise<ImageBitmap> => {
    const cached = viewportBitmapCache.get(blob);
    if (cached) return cached;
    const pending = createImageBitmap(blob).catch((err) => {
        viewportBitmapCache.delete(blob);
        throw err;
    });
    viewportBitmapCache.set(blob, pending);
    return pending;
};

const bindCached = (cb: Function, target: object): Function => {
    const cached = bindCache.get(target);
    if (typeof cached === "function") return cached;
    const bound = cb.bind(target);
    bindCache.set(target, bound);
    return bound;
};

const rafYield = (win: Window) => Promise.race([
    yieldToMain(), new Promise<number>((resolve) => win.requestAnimationFrame(resolve))
]);

type VisualCanvasFrame = {
    left: number; top: number; width: number; height: number;
    layoutWidth: number; layoutHeight: number; pixelsWide: number; pixelsHigh: number;
};
type SourceKey = string | Blob;

let UICanvas: any = null;
if (typeof HTMLCanvasElement !== "undefined") {
    UICanvas = class UICanvas extends HTMLCanvasElement {
        static observedAttributes = ["data-src", "data-orient", "orient", "scale", "position-x", "position-y"];

        ctx: CanvasRenderingContext2D | null = null;
        image: ImageBitmap | null = null;
        #size: [number, number] = [1, 1];
        #loading: SourceKey = "";
        #ready: SourceKey = "";
        #request = 0;
        #pending: string | null = null;
        #initialized = false;
        #renderQueued = false;
        #visualFrame: VisualCanvasFrame | null = null;
        #stopVisualViewport?: () => void;
        #stopSizeObserver?: () => void;

        #viewport(win = this.ownerDocument.defaultView): VisualViewport | null {
            return this.hasAttribute("data-visual-viewport") ? win?.visualViewport ?? null : null;
        }

        get #orient(): number {
            const raw = this.getAttribute("data-orient") ?? this.getAttribute("orient");
            const n = raw == null ? NaN : Number.parseInt(raw, 10);
            return Number.isFinite(n) ? n : currentOrientNumber();
        }

        #trackVisualViewport(win: Window, viewport: VisualViewport): void {
            if (this.#stopVisualViewport) return;
            const style = this.style;
            // The layout viewport must be the containing block of this fixed layer.
            // Placing it under a transformed ancestor changes that coordinate system.
            const properties = ["position", "inset", "left", "top", "right", "bottom", "width", "height",
                "max-width", "max-height", "inline-size", "block-size", "max-inline-size", "max-block-size", "object-fit"];
            const previous = properties.map((name) => [name, style.getPropertyValue(name), style.getPropertyPriority(name)]);
            for (const name of properties) style.removeProperty(name);
            style.position = "fixed";
            style.insetBlockEnd = "auto";
            style.maxWidth = style.maxHeight = "none";
            style.objectPosition = "center";
            style.objectFit = "cover";

            let raf: number | null = null;
            const update = (): void => {
                raf = null;
                if (!this.isConnected) return;
                const { width, height, offsetLeft: left, offsetTop: top, scale } = viewport;
                const root = this.ownerDocument.documentElement;
                const layoutWidth = root.clientWidth || win.innerWidth;
                const layoutHeight = root.clientHeight || win.innerHeight;
                if (![width, height, layoutWidth, layoutHeight, scale].every((n) => Number.isFinite(n) && n > 0)
                    || !Number.isFinite(left) || !Number.isFinite(top)) return;
                // The CSS box already accounts for pinch zoom; only boost pixel density.
                const density = Math.min((win.devicePixelRatio || 1) * scale,
                    4096 / (Math.max(width, height, 1) || 1), Math.sqrt(4_194_304 / Math.max(width * height, 1)));
                this.#visualFrame = {
                    left, top, width, height, layoutWidth, layoutHeight,
                    pixelsWide: Math.max(1, Math.floor(width * density)),
                    pixelsHigh: Math.max(1, Math.floor(height * density))
                };

                const screenWidth = Math.min(win.screen.width, win.screen.availWidth || win.screen.width) || 1;
                const screenHeight = Math.min(win.screen.height, win.screen.availHeight || win.screen.height) || 1;

                //style.insetInlineStart = `${left}px`;
                //style.insetBlockStart = `${top}px`;
                //style.inlineSize = `${Math.min(width, screenWidth)}px`;
                //style.blockSize = `${Math.min(height, screenHeight)}px`;

                style.transform = `translate(${left}px, ${top}px) scale(${1 / scale})`;
                style.transformOrigin = "0px 0px";

                this.$renderPass();
            };
            const schedule = (): void => {
                if (raf === null) raf = win.requestAnimationFrame(update);
            };
            viewport.addEventListener("resize", schedule);
            viewport.addEventListener("scroll", schedule);
            win.addEventListener("resize", schedule);
            win.addEventListener("scroll", schedule, { passive: true });
            this.#stopVisualViewport = () => {
                viewport.removeEventListener("resize", schedule);
                viewport.removeEventListener("scroll", schedule);
                win.removeEventListener("resize", schedule);
                win.removeEventListener("scroll", schedule);
                if (raf !== null) win.cancelAnimationFrame(raf);
                for (const name of properties) style.removeProperty(name);
                for (const [name, value, priority] of previous) {
                    if (value) style.setProperty(name, value, priority);
                }
                this.#visualFrame = null;
                this.#stopVisualViewport = undefined;
            };
            update();
        }

        #trackElementSize(win: Window): void {
            if (this.#stopSizeObserver) return;
            const measure = (): void => {
                if (!this.isConnected) return;
                const parent = this.parentElement;
                const cssZoom = (this as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom || 1;
                const dpr = win.devicePixelRatio || 1;
                const screenWidth = Math.min(win.screen.width, win.screen.availWidth || win.screen.width) || 1;
                const screenHeight = Math.min(win.screen.height, win.screen.availHeight || win.screen.height) || 1;
                this.#size = [
                    Math.min(Math.min(this.clientWidth || parent?.clientWidth || 1, parent?.clientWidth || 1) * cssZoom, screenWidth) * dpr,
                    Math.min(Math.min(this.clientHeight || parent?.clientHeight || 1, parent?.clientHeight || 1) * cssZoom, screenHeight) * dpr
                ];
                setOrientAttrs(this, currentOrientNumber());
                this.#render();
            };
            let observer: ResizeObserver | undefined;
            try {
                observer = new ResizeObserver((entries) => {
                    if (!this.isConnected) return;
                    const entry = entries[entries.length - 1];
                    if (!entry) return;
                    const deviceBox = entry.devicePixelContentBoxSize?.[0];
                    const box = deviceBox ?? entry.contentBoxSize?.[0];
                    const dpr = deviceBox ? 1 : (win.devicePixelRatio || 1);
                    this.#size = [
                        Math.max(1, (box?.inlineSize ?? entry.contentRect.width) * dpr),
                        Math.max(1, (box?.blockSize ?? entry.contentRect.height) * dpr)
                    ];
                    setOrientAttrs(this, currentOrientNumber());
                    this.#render();
                });
                try { observer.observe(this, { box: "device-pixel-content-box" }); }
                catch { observer.observe(this); }
            } catch (err) {
                console.warn("[ui-canvas] ResizeObserver unavailable:", err);
            }
            win.addEventListener("resize", measure);
            const raf = win.requestAnimationFrame(measure);
            this.#stopSizeObserver = () => {
                observer?.disconnect();
                win.removeEventListener("resize", measure);
                win.cancelAnimationFrame(raf);
                this.#stopSizeObserver = undefined;
            };
            measure();
        }

        attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
            if (oldValue === newValue) return;
            if (name === "data-src") {
                if (this.isConnected) void this.#preload(newValue);
                return;
            }
            this.#render();
        }

        #initialize(): void {
            const win = this.ownerDocument.defaultView;
            if (!win || !this.isConnected) return;
            if (!this.#initialized) {
                this.inert = true;
                this.classList.add("u-canvas", "u2-canvas", "ui-canvas");
                Object.assign(this.style, {
                    objectFit: "cover", objectPosition: "center", inlineSize: "min(100cqi, 100dvi)",
                    blockSize: "min(100cqb, 100dvb)", maxInlineSize: "min(100cqi, 100dvi)",
                    maxBlockSize: "min(100cqb, 100dvb)", filter: "none", backdropFilter: "none",
                    mixBlendMode: "normal", backgroundBlendMode: "normal", isolation: "isolate"
                });
                this.style.setProperty("dynamic-range-limit", "no-limit");
                this.style.setProperty("color-space", getCurrentDisplayColorSpace(win));
                this.style.setProperty("background-color", "transparent", "important");
                this.style.setProperty("opacity", "1", "important");
                this.style.setProperty("image-rendering", "auto", "important");
                this.ctx = create2dContext(this);
                type Hdr = { configureHighDynamicRange?: (options: { mode: string }) => void };
                try {
                    (this.ctx as Hdr | null)?.configureHighDynamicRange?.({ mode: "extended" });
                    (this as Hdr).configureHighDynamicRange?.({ mode: "extended" });
                } catch { /* HDR optional */ }
                this.#initialized = true;
            }
            setOrientAttrs(this, currentOrientNumber());
            const viewport = this.#viewport(win);
            if (viewport) this.#trackVisualViewport(win, viewport);
            else this.#trackElementSize(win);
            if (this.hasAttribute("data-src")) void this.#preload(this.getAttribute("data-src"));
            this.#render();
        }

        connectedCallback(): void { this.#initialize(); }
        adoptedCallback(): void {
            this.#stopVisualViewport?.();
            this.#stopSizeObserver?.();
            this.#initialize();
        }
        disconnectedCallback(): void {
            this.#stopVisualViewport?.();
            this.#stopSizeObserver?.();
        }

        async $useImageAsSource(source: ImageBitmapSource, ready: SourceKey | null = null): Promise<ImageBitmapSource> {
            const key = ready || this.#loading;
            if (key !== this.#loading) return source;
            const request = this.#request;
            try {
                const img = typeof ImageBitmap === "function" && source instanceof ImageBitmap
                    ? source
                    : await (this.#viewport() && typeof Blob === "function" && source instanceof Blob
                        ? getViewportBitmap(source) : createImageBitmapCache(source));
                if (request === this.#request && key === this.#loading) {
                    this.image = img;
                    this.#ready = key;
                    this.#render();
                }
            } catch (err) {
                console.warn("[ui-canvas] wallpaper decode failed", err);
            }
            return source;
        }

        $renderPass(whatIsReady?: SourceKey): void {
            const { ctx, image: img } = this;
            if (!ctx || !img || (whatIsReady != null && whatIsReady !== this.#ready && whatIsReady !== this.#loading)) return;
            const frame = this.#visualFrame;
            const targetWidth = frame?.pixelsWide ?? Math.max(1, Math.floor(this.#size[0]));
            const targetHeight = frame?.pixelsHigh ?? Math.max(1, Math.floor(this.#size[1]));
            if (this.width !== targetWidth) this.width = targetWidth;
            if (this.height !== targetHeight) this.height = targetHeight;
            if (!frame) this.style.aspectRatio = `${this.width || 1} / ${this.height || 1}`;

            const layoutWidth = frame?.layoutWidth ?? this.width;
            const layoutHeight = frame?.layoutHeight ?? this.height;
            const imgWidth = getImgWidth(img), imgHeight = getImgHeight(img);
            const port = imgWidth <= imgHeight ? 1 : 0;
            const turns = Math.round(1 - port - this.#orient);
            const swapsAxes = Math.abs(turns % 2) === 1;
            const rotatedWidth = swapsAxes ? imgHeight : imgWidth;
            const rotatedHeight = swapsAxes ? imgWidth : imgHeight;
            const coverScale = Math.max(layoutWidth / Math.max(rotatedWidth, 1), layoutHeight / Math.max(rotatedHeight, 1));
            const attr = (name: keyof typeof defaultWallpaperLayoutAttrs): string =>
                this.getAttribute(name) ?? defaultWallpaperLayoutAttrs[name];
            const scale = coverScale * normalizeWallpaperScale(attr("scale"));
            const drawWidth = imgWidth * scale, drawHeight = imgHeight * scale;
            if (!Number.isFinite(drawWidth) || !Number.isFinite(drawHeight)) return;

            const boundsWidth = swapsAxes ? drawHeight : drawWidth;
            const boundsHeight = swapsAxes ? drawWidth : drawHeight;
            // Like CSS object-position, offsets are a percentage of the leftover space.
            const left = (layoutWidth - boundsWidth) * wallpaperPositionRatio(attr("position-x"));
            const top = (layoutHeight - boundsHeight) * wallpaperPositionRatio(attr("position-y"));
            ctx.save();
            try {
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.clearRect(0, 0, this.width, this.height);
                if (frame) {
                    const sx = this.width / Math.max(frame.width, 1), sy = this.height / Math.max(frame.height, 1);
                    // Layout viewport CSS coordinates → visible backing-store pixels.
                    ctx.setTransform(sx, 0, 0, sy, -frame.left * sx, -frame.top * sy);
                }
                ctx.translate(left + boundsWidth / 2, top + boundsHeight / 2);
                ctx.rotate(turns * HALF_PI);
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = "high";
                ctx.drawImage(img, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
            } finally {
                ctx.restore();
            }
        }

        async #preload(src: string | null): Promise<void> {
            const key = src || "";
            if (!key) {
                this.#request++;
                this.#loading = this.#ready = "";
                this.#pending = null;
                this.image = null;
                if (this.ctx) {
                    this.ctx.save();
                    try {
                        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
                        this.ctx.clearRect(0, 0, this.width, this.height);
                    } finally { this.ctx.restore(); }
                }
                return;
            }
            if (key === this.#loading && (key === this.#pending || (key === this.#ready && this.image))) return;
            const request = ++this.#request;
            this.#loading = key;
            this.#pending = null;
            if (failedWallpaperSrc.has(key)) return;
            if (/^data:/i.test(key) && !/^data:image\//i.test(key)) {
                failedWallpaperSrc.add(key);
                return;
            }
            this.#pending = key;
            try {
                let blob = await warmedBlobFor(key);
                if (request !== this.#request) return;
                if (!blob) {
                    const rsp = await fetch(key, { cache: "force-cache", mode: "same-origin", priority: "high" } as RequestInit);
                    if (request !== this.#request) return;
                    if (!rsp.ok) throw new Error(`Wallpaper HTTP ${rsp.status}`);
                    blob = await rsp.blob();
                }
                if (request !== this.#request) return;
                if (!blob.size || (blob.type && !blob.type.startsWith("image/"))) throw new Error("Invalid wallpaper image");
                await this.$useImageAsSource(blob, key);
            } catch {
                if (request === this.#request) failedWallpaperSrc.add(key);
            } finally {
                if (request === this.#request) this.#pending = null;
            }
        }

        #render(): void {
            const win = this.ownerDocument.defaultView;
            if (!win || !this.ctx || !this.image || this.#renderQueued || !this.isConnected) return;
            this.#renderQueued = true;
            const render = (): void => {
                this.#renderQueued = false;
                if (this.isConnected) bindCached(this.$renderPass, this)();
            };
            void rafYield(win).then(render, render);
        }
    };
} else {
    UICanvas = class UICanvas {
        ctx: CanvasRenderingContext2D | null = null;
        image: ImageBitmap | null = null;
        $renderPass(_whatIsReady?: SourceKey): void { }
        $useImageAsSource<T>(source: T, _ready?: SourceKey | null): T { return source; }
    };
}

export { UICanvas };
export default UICanvas;

const registerUiCanvas = (): void => {
    const registry = globalThis.customElements;
    if (!registry || typeof registry.define !== "function") return;
    try {
        if (registry.get?.("ui-canvas")) return;
        registry.define("ui-canvas", UICanvas as CustomElementConstructor, { extends: "canvas" });
    } catch { /* An existing owner or unsupported customized built-in: leave it alone. */ }
};

registerUiCanvas();
