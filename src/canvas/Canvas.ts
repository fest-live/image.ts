/* modules/projects/image.ts/src/canvas/Canvas.ts */

import {
    makeRAFCycle,
    getCorrectOrientation,
    orientationNumberMap,
    whenAnyScreenChanges
} from "@fest-lib/dom";

import { yieldToMain } from "@fest-lib/core";

import {
    applyThemeFromWallpaper,
    restoreWallpaperThemeCache
} from "../engine/WallpaperTheme.js";

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const WALLPAPER_STORAGE_KEY = "rs-wallpaper-image";
const WALLPAPER_LAYOUT_KEY = "rs-wallpaper-layout";

const DEFAULT_WALLPAPER_URL = "/assets/wallpaper.jpg";

export const USER_WALLPAPER_PATH = "/assets/user-wallpaper";
export const USER_WALLPAPER_CACHE = "cwsp-user-wallpaper";
export const WALLPAPER_IDB_MARKER = "idb:rs-wallpaper";

const IDB_NAME = "cwsp-wallpaper-v1";
const IDB_STORE = "blobs";
const IDB_KEY = "current";

const LOCAL_STORAGE_SAFE_CHARS = 512_000;

const APP_WALLPAPER_CANVAS_SELECTOR =
    '[data-app-layer="canvas"] canvas[is="ui-canvas"], ' +
    '[data-app-layer="canvas"] canvas.ui-canvas';

/** Layout attrs also reach minimal-shell's standalone backdrop canvas. */
const WALLPAPER_LAYOUT_CANVAS_SELECTOR =
    APP_WALLPAPER_CANVAS_SELECTOR +
    ', canvas[slot="backdrop"][is="ui-canvas"]';

// Защитные ограничения. Если они срабатывают, в консоли будет предупреждение.
// Увеличение значений повышает расход памяти.
const MAX_CANVAS_DIMENSION = 4096;
const MAX_CANVAS_PIXELS = 8_388_608;

// Небольшое округление уменьшает количество пересозданий буфера
// из-за дробных значений visualViewport.
const CANVAS_SIZE_STEP = 32;

const HALF_PI = Math.PI / 2;

// -----------------------------------------------------------------------------
// Public types
// -----------------------------------------------------------------------------

export type CanvasLayerState = {
    root: HTMLElement;
    canvas: HTMLCanvasElement;
    glow: HTMLDivElement;
    disposeOrient?: () => void;
};

export type WallpaperPosition =
    | "start"
    | "center"
    | "end"
    | `${number}%`;

export type WallpaperLayout = {
    scale: number;
    positionX: WallpaperPosition;
    positionY: WallpaperPosition;
    /** Emulates Android's launcher wallpaper zoom (canvas gets `android-scaled`). */
    androidScaled: boolean;
};

type WarmedWallpaper = {
    url: string;
    blob: Blob;
};

type DimensionalImage = {
    naturalWidth?: number;
    naturalHeight?: number;
    width?: number;
    height?: number;
};

type SourceKey = string | Blob;

type VisualCanvasFrame = {
    left: number;
    top: number;

    width: number;
    height: number;

    layoutWidth: number;
    layoutHeight: number;

    pixelsWide: number;
    pixelsHigh: number;
};

// -----------------------------------------------------------------------------
// Shared state
// -----------------------------------------------------------------------------

let liveObjectUrl: string | null = null;
let wallpaperEpoch = 0;
let warmPromise: Promise<WarmedWallpaper | null> | null = null;

let sessionWallpaperLayout: WallpaperLayout | undefined;

// Shared caches used by other canvas integrations.

const blobImageSymbol = Symbol.for("image.canvas.blob");
const delayedSymbol = Symbol.for("image.canvas.delayed");
const schedulerSymbol = Symbol.for("image.canvas.scheduler");
const failedWallpaperSrcSymbol = Symbol.for("image.canvas.failedWallpaperSrc");
const bindCacheSymbol = Symbol.for("image.canvas.bindCache");

const shared = globalThis as typeof globalThis & Record<symbol, unknown>;

export const blobImageMap = (
    shared[blobImageSymbol] ??= new WeakMap()
) as WeakMap<object, Promise<ImageBitmap>>;

export const delayed = (
    shared[delayedSymbol] ??= new Map()
) as Map<number, Function | null>;

export const schedulerRf = (
    shared[schedulerSymbol] ??= makeRAFCycle()
) as ReturnType<typeof makeRAFCycle>;

export const failedWallpaperSrc = (
    shared[failedWallpaperSrcSymbol] ??= new Set()
) as Set<string>;

export const bindCache = (
    shared[bindCacheSymbol] ??= new WeakMap()
) as WeakMap<object, Function>;

// -----------------------------------------------------------------------------
// Basic helpers
// -----------------------------------------------------------------------------

const currentOrientNumber = (): number =>
    orientationNumberMap?.[getCorrectOrientation()] ?? 0;

const getImgWidth = (img: DimensionalImage): number =>
    img.naturalWidth || img.width || 1;

const getImgHeight = (img: DimensionalImage): number =>
    img.naturalHeight || img.height || 1;

const isIdbPointer = (pointer: string): boolean =>
    pointer.startsWith("idb:");

const isInlinePayload = (url: string): boolean =>
    /^(data|blob):/i.test(url);

const isUnusableStoredUrl = (pointer: string): boolean =>
    /^blob:/i.test(pointer) ||
    (
        /^data:/i.test(pointer) &&
        (
            !/^data:image\//i.test(pointer) ||
            pointer.length > LOCAL_STORAGE_SAFE_CHARS
        )
    );

const processHostSkipsBundledWallpaper = (): boolean => {
    try {
        const sku = String(
            document.documentElement?.dataset?.cwspSku || ""
        ).toLowerCase();

        const host = String(
            globalThis.location?.hostname || ""
        ).toLowerCase();

        return (
            sku === "process" ||
            [
                "process.u2re.space",
                "workcenter.u2re.space",
                "ai.u2re.space"
            ].includes(host)
        );
    } catch {
        return false;
    }
};

const readStoragePointer = (): string => {
    try {
        return (
            localStorage.getItem(WALLPAPER_STORAGE_KEY)?.trim() ||
            DEFAULT_WALLPAPER_URL
        );
    } catch {
        return DEFAULT_WALLPAPER_URL;
    }
};

const writeStoragePointer = (value: string): boolean => {
    // Object URL действует только в текущей сессии.
    if (/^blob:/i.test(value)) return false;

    try {
        localStorage.setItem(WALLPAPER_STORAGE_KEY, value);
        return true;
    } catch {
        return false;
    }
};

const revokeLiveObjectUrl = (): void => {
    wallpaperEpoch += 1;

    if (liveObjectUrl) {
        try {
            URL.revokeObjectURL(liveObjectUrl);
        } catch {
            // Ignore.
        }
    }

    liveObjectUrl = null;
    warmPromise = null;
};

const adoptWallpaperBlob = (
    blob: Blob,
    epoch: number
): string | null => {
    if (epoch !== wallpaperEpoch) return null;

    if (!liveObjectUrl) {
        liveObjectUrl = URL.createObjectURL(blob);
    }

    return liveObjectUrl;
};

// -----------------------------------------------------------------------------
// IndexedDB and Cache Storage
// -----------------------------------------------------------------------------

const openWallpaperDb = (): Promise<IDBDatabase> =>
    new Promise((resolve, reject) => {
        if (typeof indexedDB === "undefined") {
            reject(new Error("IndexedDB unavailable"));
            return;
        }

        const request = indexedDB.open(IDB_NAME, 1);

        request.onupgradeneeded = () => {
            const db = request.result;

            if (!db.objectStoreNames.contains(IDB_STORE)) {
                db.createObjectStore(IDB_STORE);
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () =>
            reject(request.error || new Error("IndexedDB open failed"));
    });

const writeWallpaperDb = async (blob?: Blob): Promise<void> => {
    const db = await openWallpaperDb();

    try {
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, "readwrite");
            const store = tx.objectStore(IDB_STORE);

            tx.oncomplete = () => resolve();

            tx.onerror = tx.onabort = () => {
                reject(tx.error || new Error("IndexedDB write failed"));
            };

            if (blob) {
                store.put(blob, IDB_KEY);
            } else {
                store.delete(IDB_KEY);
            }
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
            const request = tx.objectStore(IDB_STORE).get(IDB_KEY);

            request.onsuccess = () => {
                resolve(
                    request.result instanceof Blob
                        ? request.result
                        : null
                );
            };

            request.onerror = tx.onabort = () => {
                reject(
                    request.error ||
                    tx.error ||
                    new Error("IndexedDB read failed")
                );
            };
        });
    } finally {
        db.close();
    }
};

const cacheUserWallpaper = async (blob: Blob): Promise<void> => {
    if (typeof caches === "undefined" || blob.size <= 0) return;

    const cache = await caches.open(USER_WALLPAPER_CACHE);
    const type = blob.type.startsWith("image/")
        ? blob.type
        : "image/jpeg";

    await cache.put(
        new Request(USER_WALLPAPER_PATH),
        new Response(blob, {
            headers: {
                "Content-Type": type
            }
        })
    );
};

const clearCachedUserWallpaper = async (): Promise<void> => {
    if (typeof caches === "undefined") return;

    const cache = await caches.open(USER_WALLPAPER_CACHE);
    await cache.delete(new Request(USER_WALLPAPER_PATH));
};

// -----------------------------------------------------------------------------
// Wallpaper URL resolution
// -----------------------------------------------------------------------------

export const resolveAppWallpaperUrl = async (): Promise<string> => {
    if (liveObjectUrl) return liveObjectUrl;

    const pointer = readStoragePointer();

    if (isIdbPointer(pointer) || isUnusableStoredUrl(pointer)) {
        const epoch = wallpaperEpoch;

        try {
            const blob = await idbGetWallpaper();

            if (epoch !== wallpaperEpoch) {
                return resolveAppWallpaperUrl();
            }

            const url = blob
                ? adoptWallpaperBlob(blob, epoch)
                : null;

            if (url) {
                if (!isIdbPointer(pointer)) {
                    writeStoragePointer(WALLPAPER_IDB_MARKER);
                }

                return url;
            }
        } catch (error) {
            if (epoch !== wallpaperEpoch) {
                return resolveAppWallpaperUrl();
            }

            console.warn(
                "[fest/image] wallpaper IndexedDB restore failed",
                error
            );
        }

        return processHostSkipsBundledWallpaper()
            ? ""
            : DEFAULT_WALLPAPER_URL;
    }

    if (
        pointer === DEFAULT_WALLPAPER_URL &&
        processHostSkipsBundledWallpaper()
    ) {
        return "";
    }

    return pointer;
};

export const getWallpaperStoragePointer = (): string =>
    readStoragePointer();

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

        if (
            pointer === DEFAULT_WALLPAPER_URL &&
            processHostSkipsBundledWallpaper()
        ) {
            return null;
        }

        const response = await fetch(
            pointer,
            {
                cache: "force-cache",
                priority: "high"
            } as RequestInit
        );

        if (!response.ok) return null;

        const blob = await response.blob();

        if (
            epoch !== wallpaperEpoch ||
            !blob.size ||
            (blob.type && !blob.type.startsWith("image/"))
        ) {
            return null;
        }

        return {
            url: pointer,
            blob
        };
    })().catch((error) => {
        console.warn("[fest/image] wallpaper warm-up failed", error);
        return null;
    });

    return warmPromise;
};

const warmedBlobFor = async (src: string): Promise<Blob | null> => {
    if (!warmPromise || !src) return null;

    const warm = await warmPromise;

    if (!warm) return null;

    return (
        warm.url === src ||
        warm.url === src.split("#")[0]
    )
        ? warm.blob
        : null;
};

// -----------------------------------------------------------------------------
// Orientation and wallpaper attributes
// -----------------------------------------------------------------------------

const setOrientAttrs = (
    canvas: HTMLCanvasElement,
    orientation: number
): void => {
    const value = String(orientation);

    if (canvas.getAttribute("data-orient") !== value) {
        canvas.setAttribute("data-orient", value);
    }

    if (canvas.getAttribute("orient") !== value) {
        canvas.setAttribute("orient", value);
    }

    canvas.style.setProperty("--orient", value);
};

export const syncCanvasOrient = (
    canvas: HTMLCanvasElement
): (() => void) => {
    const apply = (): void => {
        const orientation = currentOrientNumber();

        setOrientAttrs(canvas, orientation);

        (
            canvas as HTMLCanvasElement & {
                orient?: number;
            }
        ).orient = orientation;
    };

    apply();

    return whenAnyScreenChanges(apply);
};

export const syncAppWallpaperOrient = (): void => {
    if (typeof document === "undefined") return;

    const orientation = currentOrientNumber();

    document
        .querySelectorAll<HTMLCanvasElement>(
            APP_WALLPAPER_CANVAS_SELECTOR
        )
        .forEach((canvas) => {
            setOrientAttrs(canvas, orientation);
        });
};

const paintWallpaperOnCanvases = (url: string): void => {
    if (typeof document === "undefined") return;

    const orientation = currentOrientNumber();

    document
        .querySelectorAll<HTMLCanvasElement>(
            APP_WALLPAPER_CANVAS_SELECTOR
        )
        .forEach((canvas) => {
            setOrientAttrs(canvas, orientation);

            if (canvas.getAttribute("data-src") !== url) {
                canvas.setAttribute("data-src", url);
            }
        });
};

export const refreshAppWallpaperPaint = (): void => {
    const epoch = wallpaperEpoch;

    void resolveAppWallpaperUrl().then((url) => {
        if (epoch === wallpaperEpoch) {
            paintWallpaperOnCanvases(url);
        }
    });
};

// -----------------------------------------------------------------------------
// Theme
// -----------------------------------------------------------------------------

const syncGlowToTheme = (glow: HTMLElement): void => {
    glow.style.background = "none";
    glow.style.backgroundColor = "transparent";
};

const applyWallpaperTheme = (source: Blob | string): void => {
    void applyThemeFromWallpaper(source, { force: true })
        .then(() => {
            document
                .querySelectorAll<HTMLElement>(".app-canvas__glow")
                .forEach(syncGlowToTheme);
        })
        .catch((error) => {
            console.warn(
                "[fest/image] wallpaper theme failed",
                error
            );
        });
};

const dispatchWallpaperChange = (
    pointer: string,
    url: string
): void => {
    try {
        globalThis.dispatchEvent?.(
            new CustomEvent("cwsp-wallpaper-change", {
                detail: {
                    pointer,
                    url
                }
            })
        );
    } catch {
        // Ignore.
    }
};

// -----------------------------------------------------------------------------
// Set wallpaper
// -----------------------------------------------------------------------------

export const setAppWallpaperFromBlob = async (
    blob: Blob
): Promise<string> => {
    if (!(blob instanceof Blob) || blob.size <= 0) {
        setAppWallpaper(DEFAULT_WALLPAPER_URL);
        return DEFAULT_WALLPAPER_URL;
    }

    revokeLiveObjectUrl();

    const epoch = wallpaperEpoch;
    const url = URL.createObjectURL(blob);

    liveObjectUrl = url;
    warmPromise = Promise.resolve({ url, blob });

    failedWallpaperSrc.delete(url);

    paintWallpaperOnCanvases(url);
    applyWallpaperTheme(blob);

    let pointer = readStoragePointer();

    try {
        await writeWallpaperDb(blob);

        if (epoch === wallpaperEpoch) {
            if (writeStoragePointer(WALLPAPER_IDB_MARKER)) {
                pointer = WALLPAPER_IDB_MARKER;
            }

            void cacheUserWallpaper(blob).catch(() => undefined);
        }
    } catch (error) {
        console.warn(
            "[fest/image] wallpaper IndexedDB persist failed",
            error
        );

        try {
            const dataUrl = await new Promise<string>(
                (resolve, reject) => {
                    const reader = new FileReader();

                    reader.onload = () => {
                        resolve(String(reader.result || ""));
                    };

                    reader.onerror = () => {
                        reject(
                            reader.error ||
                            new Error("FileReader failed")
                        );
                    };

                    reader.readAsDataURL(blob);
                }
            );

            if (
                epoch === wallpaperEpoch &&
                dataUrl &&
                !isUnusableStoredUrl(dataUrl)
            ) {
                if (writeStoragePointer(dataUrl)) {
                    pointer = dataUrl;
                }
            }
        } catch {
            // Обои останутся доступными в текущей сессии.
        }
    }

    if (epoch === wallpaperEpoch) {
        dispatchWallpaperChange(pointer, url);
    }

    return liveObjectUrl ?? resolveAppWallpaperUrl();
};

export const setAppWallpaper = (wallpaperUrl: string): void => {
    const value =
        String(wallpaperUrl || "").trim() ||
        DEFAULT_WALLPAPER_URL;

    if (
        isInlinePayload(value) ||
        value.length > LOCAL_STORAGE_SAFE_CHARS
    ) {
        void (async () => {
            try {
                const response = await fetch(value);

                if (!response.ok) {
                    throw new Error(
                        `Wallpaper HTTP ${response.status}`
                    );
                }

                await setAppWallpaperFromBlob(
                    await response.blob()
                );
            } catch (error) {
                console.warn(
                    "[fest/image] inline wallpaper persist failed",
                    error
                );

                const fallback = /^blob:/i.test(value)
                    ? DEFAULT_WALLPAPER_URL
                    : value;

                failedWallpaperSrc.delete(fallback);
                paintWallpaperOnCanvases(fallback);
                applyWallpaperTheme(fallback);
            }
        })();

        return;
    }

    revokeLiveObjectUrl();

    void writeWallpaperDb().catch(() => undefined);
    void clearCachedUserWallpaper().catch(() => undefined);

    if (!writeStoragePointer(value)) {
        console.warn(
            "[fest/image] wallpaper pointer persist failed"
        );
    }

    const url =
        value === DEFAULT_WALLPAPER_URL &&
            processHostSkipsBundledWallpaper()
            ? ""
            : value;

    if (url) {
        failedWallpaperSrc.delete(url);
    }

    paintWallpaperOnCanvases(url);

    if (url) {
        applyWallpaperTheme(url);
    }

    dispatchWallpaperChange(value, url);
};

// -----------------------------------------------------------------------------
// Wallpaper layout
// -----------------------------------------------------------------------------

const normalizeWallpaperScale = (raw: unknown): number => {
    const value =
        typeof raw === "number"
            ? raw
            : typeof raw === "string"
                ? Number(
                    raw.trim().toLowerCase().replace(/x$/, "")
                )
                : NaN;

    return Number.isFinite(value) && value > 0
        ? value
        : 1;
};

const normalizeWallpaperPosition = (
    raw: unknown
): WallpaperPosition => {
    const value =
        typeof raw === "string"
            ? raw.trim().toLowerCase()
            : "";

    if (
        value === "start" ||
        value === "center" ||
        value === "end"
    ) {
        return value;
    }

    if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)%$/.test(value)) {
        const percent = Number(value.slice(0, -1));

        if (Number.isFinite(percent)) {
            return `${Math.max(0, Math.min(100, percent))}%`;
        }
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

const normalizeWallpaperLayout = (
    layout?: Partial<WallpaperLayout> | null
): WallpaperLayout => ({
    scale: normalizeWallpaperScale(layout?.scale),
    positionX: normalizeWallpaperPosition(layout?.positionX),
    positionY: normalizeWallpaperPosition(layout?.positionY),
    androidScaled: Boolean(layout?.androidScaled)
});

export const getAppWallpaperLayout = (): WallpaperLayout => {
    if (sessionWallpaperLayout) {
        return { ...sessionWallpaperLayout };
    }

    try {
        return normalizeWallpaperLayout(
            JSON.parse(
                localStorage.getItem(WALLPAPER_LAYOUT_KEY) ?? "null"
            )
        );
    } catch {
        return normalizeWallpaperLayout();
    }
};

const wallpaperLayoutAttrs = (layout: WallpaperLayout) => ({
    scale: String(layout.scale),
    "position-x": layout.positionX,
    "position-y": layout.positionY
});

const initialWallpaperLayout = getAppWallpaperLayout();
let defaultWallpaperLayoutAttrs =
    wallpaperLayoutAttrs(initialWallpaperLayout);
let defaultWallpaperAndroidScaled =
    initialWallpaperLayout.androidScaled;

const applyWallpaperLayout = (
    canvas: HTMLCanvasElement,
    layout: WallpaperLayout
): void => {
    for (
        const [name, value] of Object.entries(
            wallpaperLayoutAttrs(layout)
        )
    ) {
        if (canvas.getAttribute(name) !== value) {
            canvas.setAttribute(name, value);
        }
    }
    if (layout.androidScaled) {
        if (!canvas.hasAttribute("android-scaled")) {
            canvas.setAttribute("android-scaled", "");
        }
    } else if (canvas.hasAttribute("android-scaled")) {
        canvas.removeAttribute("android-scaled");
    }
};

export const syncWallpaperLayoutAttrs = (): void => {
    const layout = getAppWallpaperLayout();

    defaultWallpaperLayoutAttrs = wallpaperLayoutAttrs(layout);
    defaultWallpaperAndroidScaled = layout.androidScaled;

    if (typeof document === "undefined") return;

    document
        .querySelectorAll<HTMLCanvasElement>(
            WALLPAPER_LAYOUT_CANVAS_SELECTOR
        )
        .forEach((canvas) => {
            applyWallpaperLayout(canvas, layout);
        });
};

export const setAppWallpaperLayout = (
    patch: Partial<WallpaperLayout>
): void => {
    const layout = normalizeWallpaperLayout({
        ...getAppWallpaperLayout(),
        ...patch
    });

    sessionWallpaperLayout = layout;

    try {
        localStorage.setItem(
            WALLPAPER_LAYOUT_KEY,
            JSON.stringify(layout)
        );
    } catch {
        // Настройки останутся доступными в текущей сессии.
    }

    syncWallpaperLayoutAttrs();
};

// -----------------------------------------------------------------------------
// Public canvas helpers
// -----------------------------------------------------------------------------

export const callByFrame = (
    pointerId: number,
    callback: Function | null
): void => {
    delayed.set(pointerId, callback);
};

export const cover = (
    ctx: CanvasRenderingContext2D,
    img: DimensionalImage,
    scale = 1,
    port: number,
    orient = 0
): void => {
    const { width, height } = ctx.canvas;

    ctx.translate(
        Math.round(width / 2),
        Math.round(height / 2)
    );

    ctx.rotate(
        Math.round((-orient || 0) + (1 - port)) * HALF_PI
    );

    ctx.translate(
        Math.round(-(getImgWidth(img) / 2) * scale),
        Math.round(-(getImgHeight(img) / 2) * scale)
    );
};

/**
 * Декодирует источник без уменьшения.
 *
 * В предыдущей реализации большие Blob заранее уменьшались через
 * resizeWidth. После этого исходную детализацию уже нельзя было вернуть
 * увеличением canvas.
 */
export const createImageBitmapCache = (
    source: ImageBitmapSource
): Promise<ImageBitmap> => {
    const cached = blobImageMap.get(source);

    if (cached) return cached;

    const pending = createImageBitmap(source).catch((error) => {
        blobImageMap.delete(source);
        throw error;
    });

    blobImageMap.set(source, pending);

    return pending;
};

const bindCached = (
    callback: Function,
    target: object
): Function => {
    const cached = bindCache.get(target);

    if (typeof cached === "function") {
        return cached;
    }

    const bound = callback.bind(target);

    bindCache.set(target, bound);

    return bound;
};

const rafYield = (win: Window): Promise<unknown> =>
    Promise.race([
        yieldToMain(),
        new Promise<number>((resolve) => {
            win.requestAnimationFrame(resolve);
        })
    ]);

const create2dContext = (
    canvas: HTMLCanvasElement
): CanvasRenderingContext2D | null => {
    // Обычный 2D-контекст намеренно без float16 и desynchronized:
    // это снижает требования к памяти и упрощает диагностику.
    try {
        return canvas.getContext("2d", {
            alpha: true,
            colorSpace: "srgb",
            colorType: "float16",
            toneMapping: { mode: "extended" }});
    } catch (error) {
        console.warn("[ui-canvas] 2D context creation failed", error);
        return null;
    }
};

const roundCanvasDimension = (value: number): number =>
    Math.max(
        1,
        Math.ceil(value / CANVAS_SIZE_STEP) * CANVAS_SIZE_STEP
    );

const calculateBufferSize = (
    width: number,
    height: number,
    viewportScale: number,
    dpr: number
): {
    width: number;
    height: number;
    limited: boolean;
} => {
    const wantedWidth = roundCanvasDimension(
        Math.min(width, screen.width) * viewportScale * dpr
    );

    const wantedHeight = roundCanvasDimension(
        Math.min(height, screen.height) * viewportScale * dpr
    );

    const factor = Math.min(
        1,
        MAX_CANVAS_DIMENSION / wantedWidth,
        MAX_CANVAS_DIMENSION / wantedHeight,
        Math.sqrt(
            MAX_CANVAS_PIXELS /
            (wantedWidth * wantedHeight)
        )
    );

    return {
        width: Math.max(1, Math.floor(wantedWidth * factor)),
        height: Math.max(1, Math.floor(wantedHeight * factor)),
        limited: factor < 1
    };
};

// -----------------------------------------------------------------------------
// UICanvas
// -----------------------------------------------------------------------------

let UICanvas: any = null;

if (typeof HTMLCanvasElement !== "undefined") {
    UICanvas = class UICanvas extends HTMLCanvasElement {
        static observedAttributes = [
            "data-src",
            "data-orient",
            "orient",
            "scale",
            "position-x",
            "position-y",
            "data-visual-viewport"
        ];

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

        #wasBufferLimited = false;

        get #orient(): number {
            const raw =
                this.getAttribute("data-orient") ??
                this.getAttribute("orient");

            const value =
                raw == null
                    ? NaN
                    : Number.parseInt(raw, 10);

            return Number.isFinite(value)
                ? value
                : currentOrientNumber();
        }

        #usesVisualViewport(): boolean {
            return this.hasAttribute("data-visual-viewport");
        }

        #stopTracking(): void {
            this.#stopVisualViewport?.();
            this.#stopSizeObserver?.();
        }

        #trackVisualViewport(win: Window): void {
            if (this.#stopVisualViewport) return;

            const viewport = win.visualViewport;
            const style = this.style;

            /*
             * Сохраняем только те inline-свойства, которыми управляет
             * этот режим. Остальные стили и переменные не затрагиваем.
             */
            const properties = [
                "position",

                "top",
                "right",
                "bottom",
                "left",

                "inset-inline-start",
                "inset-inline-end",
                "inset-block-start",
                "inset-block-end",

                "width",
                "height",
                "inline-size",
                "block-size",

                "min-width",
                "min-height",
                "max-width",
                "max-height",

                "min-inline-size",
                "min-block-size",
                "max-inline-size",
                "max-block-size",

                "margin-top",
                "margin-right",
                "margin-bottom",
                "margin-left",

                "padding-top",
                "padding-right",
                "padding-bottom",
                "padding-left",

                "border-top-width",
                "border-right-width",
                "border-bottom-width",
                "border-left-width",

                "box-sizing",
                "writing-mode",
                "direction",
                "aspect-ratio",
                "object-fit",
                "object-position",
                "transform",
                "transform-origin"
            ];

            const previous = properties.map((name) => ({
                name,
                value: style.getPropertyValue(name),
                priority: style.getPropertyPriority(name)
            }));

            for (const name of properties) {
                style.removeProperty(name);
            }

            const set = (name: string, value: string): void => {
                style.setProperty(name, value, "important");
            };

            /*
             * Физические и логические координаты приводим к одному
             * направлению, чтобы внешние inline-size/inset-inline
             * не конфликтовали с width/left.
             */
            set("writing-mode", "horizontal-tb");
            set("direction", "ltr");

            set("position", "fixed");

            set("top", "0px");
            set("left", "0px");
            set("right", "auto");
            set("bottom", "auto");

            set("inset-inline-start", "0px");
            set("inset-inline-end", "auto");
            set("inset-block-start", "0px");
            set("inset-block-end", "auto");

            set("margin-top", "0px");
            set("margin-right", "0px");
            set("margin-bottom", "0px");
            set("margin-left", "0px");

            set("padding-top", "0px");
            set("padding-right", "0px");
            set("padding-bottom", "0px");
            set("padding-left", "0px");

            set("border-top-width", "0px");
            set("border-right-width", "0px");
            set("border-bottom-width", "0px");
            set("border-left-width", "0px");

            set("box-sizing", "border-box");

            set("min-width", "0px");
            set("min-height", "0px");
            set("max-width", "none");
            set("max-height", "none");

            set("min-inline-size", "0px");
            set("min-block-size", "0px");
            set("max-inline-size", "none");
            set("max-block-size", "none");

            set("aspect-ratio", "auto");
            set("object-fit", "fill");
            set("object-position", "center");
            set("transform-origin", "0 0");

            let raf: number | null = null;

            const update = (): void => {
                raf = null;

                if (!this.isConnected) return;

                /*
                 * Если VisualViewport API недоступен, используем
                 * обычный viewport как fallback.
                 */
                const width = viewport?.width ?? win.innerWidth;
                const height = viewport?.height ?? win.innerHeight;
                const left = viewport?.offsetLeft ?? 0;
                const top = viewport?.offsetTop ?? 0;
                const scale = viewport?.scale ?? 1;

                const root = this.ownerDocument.documentElement;

                const layoutWidth =
                    root.clientWidth || win.innerWidth;

                const layoutHeight =
                    root.clientHeight || win.innerHeight;

                const dpr = win.devicePixelRatio || 1;

                if (
                    ![
                        width,
                        height,
                        scale,
                        dpr,
                        layoutWidth,
                        layoutHeight
                    ].every(
                        (value) =>
                            Number.isFinite(value) &&
                            value > 0
                    ) ||
                    !Number.isFinite(left) ||
                    !Number.isFinite(top)
                ) {
                    return;
                }

                const buffer = calculateBufferSize(
                    width,
                    height,
                    scale,
                    dpr
                );

                if (buffer.limited && !this.#wasBufferLimited) {
                    console.warn(
                        "[ui-canvas] Canvas resolution limited to",
                        `${buffer.width}×${buffer.height}`,
                        {
                            visualViewport: {
                                width,
                                height,
                                scale
                            },
                            dpr,
                            maxDimension: MAX_CANVAS_DIMENSION,
                            maxPixels: MAX_CANVAS_PIXELS
                        }
                    );
                }

                this.#wasBufferLimited = buffer.limited;

                /*
                 * width/height атрибуты — именно пиксели буфера.
                 *
                 * Они меняются только если расчётный размер буфера
                 * изменился. Сам scroll/pan размер обычно не меняет.
                 */
                if (this.width !== buffer.width) {
                    this.width = buffer.width;
                }

                if (this.height !== buffer.height) {
                    this.height = buffer.height;
                }

                this.#visualFrame = {
                    left,
                    top,
                    width,
                    height,
                    layoutWidth,
                    layoutHeight,
                    pixelsWide: buffer.width,
                    pixelsHigh: buffer.height
                };

                /*
                 * Базовый CSS-бокс численно равен размерам буфера.
                 * Transform вписывает его в visual viewport.
                 */
                const cssWidth = `${buffer.width}px`;
                const cssHeight = `${buffer.height}px`;

                set("width", cssWidth);
                set("height", cssHeight);
                set("inline-size", cssWidth);
                set("block-size", cssHeight);

                const scaleX = width / buffer.width;
                const scaleY = height / buffer.height;

                set(
                    "transform",
                    `translate(${left}px, ${top}px) scale(${scaleX}, ${scaleY})`
                );

                this.$renderPass();
            };

            const schedule = (): void => {
                if (raf === null) {
                    raf = win.requestAnimationFrame(update);
                }
            };

            viewport?.addEventListener("resize", schedule);
            viewport?.addEventListener("scroll", schedule);

            win.addEventListener("resize", schedule);
            win.addEventListener("scroll", schedule, {
                passive: true
            });

            this.#stopVisualViewport = (): void => {
                viewport?.removeEventListener("resize", schedule);
                viewport?.removeEventListener("scroll", schedule);

                win.removeEventListener("resize", schedule);
                win.removeEventListener("scroll", schedule);

                if (raf !== null) {
                    win.cancelAnimationFrame(raf);
                    raf = null;
                }

                for (const name of properties) {
                    style.removeProperty(name);
                }

                for (const item of previous) {
                    if (item.value) {
                        style.setProperty(
                            item.name,
                            item.value,
                            item.priority
                        );
                    }
                }

                this.#visualFrame = null;
                this.#stopVisualViewport = undefined;
                this.#wasBufferLimited = false;
            };

            update();
        }

        #trackElementSize(win: Window): void {
            if (this.#stopSizeObserver) return;

            const measure = (): void => {
                if (!this.isConnected) return;

                const rect = this.getBoundingClientRect();
                const dpr = win.devicePixelRatio || 1;

                if (
                    !Number.isFinite(rect.width) ||
                    !Number.isFinite(rect.height) ||
                    rect.width <= 0 ||
                    rect.height <= 0
                ) {
                    return;
                }

                const buffer = calculateBufferSize(
                    rect.width,
                    rect.height,
                    1,
                    dpr
                );

                this.#size = [
                    buffer.width,
                    buffer.height
                ];

                setOrientAttrs(this, currentOrientNumber());
                this.#render();
            };

            let observer: ResizeObserver | undefined;

            try {
                observer = new ResizeObserver(() => {
                    measure();
                });

                observer.observe(this);
            } catch (error) {
                console.warn(
                    "[ui-canvas] ResizeObserver unavailable",
                    error
                );
            }

            win.addEventListener("resize", measure);

            const raf = win.requestAnimationFrame(measure);

            this.#stopSizeObserver = (): void => {
                observer?.disconnect();
                win.removeEventListener("resize", measure);
                win.cancelAnimationFrame(raf);

                this.#stopSizeObserver = undefined;
            };

            measure();
        }

        #startTracking(): void {
            const win = this.ownerDocument.defaultView;

            if (!win || !this.isConnected) return;

            this.#stopTracking();

            if (this.#usesVisualViewport()) {
                this.#trackVisualViewport(win);
            } else {
                this.#trackElementSize(win);
            }
        }

        attributeChangedCallback(
            name: string,
            oldValue: string | null,
            newValue: string | null
        ): void {
            if (oldValue === newValue) return;

            if (name === "data-src") {
                if (this.isConnected && this.#initialized) {
                    void this.#preload(newValue);
                }

                return;
            }

            if (name === "data-visual-viewport") {
                if (this.isConnected && this.#initialized) {
                    this.#startTracking();
                    this.#render();
                }

                return;
            }

            this.#render();
        }

        #initialize(): void {
            const win = this.ownerDocument.defaultView;

            if (!win || !this.isConnected) return;

            if (!this.#initialized) {
                this.inert = true;

                this.classList.add(
                    "u-canvas",
                    "u2-canvas",
                    "ui-canvas"
                );

                Object.assign(this.style, {
                    filter: "none",
                    backdropFilter: "none",
                    mixBlendMode: "normal",
                    backgroundBlendMode: "normal",
                    isolation: "isolate"
                });

                this.style.setProperty(
                    "background-color",
                    "transparent",
                    "important"
                );

                this.style.setProperty(
                    "opacity",
                    "1",
                    "important"
                );

                this.style.setProperty(
                    "image-rendering",
                    "auto",
                    "important"
                );

                this.ctx = create2dContext(this);

                this.addEventListener("contextlost", () => {
                    console.warn(
                        "[ui-canvas] 2D context lost"
                    );
                });

                this.addEventListener("contextrestored", () => {
                    console.warn(
                        "[ui-canvas] 2D context restored"
                    );

                    this.#render();
                });

                this.#initialized = true;
            }

            setOrientAttrs(this, currentOrientNumber());

            this.#startTracking();

            if (this.hasAttribute("data-src")) {
                void this.#preload(
                    this.getAttribute("data-src")
                );
            }

            this.#render();
        }

        connectedCallback(): void {
            this.#initialize();
        }

        adoptedCallback(): void {
            this.#stopTracking();
            this.#initialize();
        }

        disconnectedCallback(): void {
            this.#stopTracking();
        }

        async $useImageAsSource(
            source: ImageBitmapSource,
            ready: SourceKey | null = null
        ): Promise<ImageBitmapSource> {
            const key = ready || this.#loading;

            if (key !== this.#loading) {
                return source;
            }

            const request = this.#request;

            try {
                const bitmap =
                    typeof ImageBitmap === "function" &&
                        source instanceof ImageBitmap
                        ? source
                        : await createImageBitmapCache(source);

                if (
                    request === this.#request &&
                    key === this.#loading
                ) {
                    this.image = bitmap;
                    this.#ready = key;
                    this.#render();
                }
            } catch (error) {
                console.warn(
                    "[ui-canvas] wallpaper decode failed",
                    error
                );
            }

            return source;
        }

        $renderPass(whatIsReady?: SourceKey): void {
            const ctx = this.ctx;
            const img = this.image;

            if (
                !ctx ||
                !img ||
                (
                    whatIsReady != null &&
                    whatIsReady !== this.#ready &&
                    whatIsReady !== this.#loading
                )
            ) {
                return;
            }

            const frame = this.#visualFrame;

            /*
             * В visual viewport режиме размер буфера уже настроен
             * в #trackVisualViewport().
             */
            if (!frame) {
                const targetWidth = Math.max(
                    1,
                    Math.floor(this.#size[0])
                );

                const targetHeight = Math.max(
                    1,
                    Math.floor(this.#size[1])
                );

                if (this.width !== targetWidth) {
                    this.width = targetWidth;
                }

                if (this.height !== targetHeight) {
                    this.height = targetHeight;
                }

                this.style.aspectRatio =
                    `${this.width} / ${this.height}`;
            }

            const layoutWidth =
                frame?.layoutWidth ?? this.width;

            const layoutHeight =
                frame?.layoutHeight ?? this.height;

            const imgWidth = getImgWidth(img);
            const imgHeight = getImgHeight(img);

            const port = imgWidth <= imgHeight ? 1 : 0;

            const turns = Math.round(
                1 - port - this.#orient
            );

            const swapsAxes =
                Math.abs(turns % 2) === 1;

            const rotatedWidth =
                swapsAxes ? imgHeight : imgWidth;

            const rotatedHeight =
                swapsAxes ? imgWidth : imgHeight;

            const coverScale = Math.max(
                layoutWidth / Math.max(rotatedWidth, 1),
                layoutHeight / Math.max(rotatedHeight, 1)
            );

            const attr = (
                name: keyof typeof defaultWallpaperLayoutAttrs
            ): string =>
                this.getAttribute(name) ??
                defaultWallpaperLayoutAttrs[name];

            const imageScale =
                coverScale *
                normalizeWallpaperScale(attr("scale")) *
                (this.hasAttribute("android-scaled") || defaultWallpaperAndroidScaled ? 1.1 : 1);

            const drawWidth = imgWidth * imageScale;
            const drawHeight = imgHeight * imageScale;

            if (
                !Number.isFinite(drawWidth) ||
                !Number.isFinite(drawHeight) ||
                drawWidth <= 0 ||
                drawHeight <= 0
            ) {
                return;
            }

            const boundsWidth =
                swapsAxes ? drawHeight : drawWidth;

            const boundsHeight =
                swapsAxes ? drawWidth : drawHeight;

            const imageLeft =
                (layoutWidth - boundsWidth) *
                wallpaperPositionRatio(attr("position-x"));

            const imageTop =
                (layoutHeight - boundsHeight) *
                wallpaperPositionRatio(attr("position-y"));

            ctx.save();

            try {
                // Очистка выполняется в координатах буфера.
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.clearRect(0, 0, this.width, this.height);

                if (frame) {
                    /*
                     * Отображаем окно layout viewport в буфер:
                     *
                     * layout CSS coordinates -> buffer pixels.
                     *
                     * CSS transform отдельно размещает canvas
                     * поверх visual viewport.
                     */
                    const sx = this.width / frame.width;
                    const sy = this.height / frame.height;

                    ctx.setTransform(
                        sx,
                        0,
                        0,
                        sy,
                        -frame.left * sx,
                        -frame.top * sy
                    );
                }

                ctx.translate(
                    imageLeft + boundsWidth / 2,
                    imageTop + boundsHeight / 2
                );

                ctx.rotate(turns * HALF_PI);

                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = "high";

                ctx.drawImage(
                    img,
                    -drawWidth / 2,
                    -drawHeight / 2,
                    drawWidth,
                    drawHeight
                );
            } catch (error) {
                console.warn(
                    "[ui-canvas] wallpaper render failed",
                    error
                );
            } finally {
                ctx.restore();
            }
        }

        async #preload(src: string | null): Promise<void> {
            const key = src || "";

            if (!key) {
                this.#request += 1;

                this.#loading = "";
                this.#ready = "";
                this.#pending = null;
                this.image = null;

                if (this.ctx) {
                    this.ctx.save();

                    try {
                        this.ctx.setTransform(1, 0, 0, 1, 0, 0);

                        this.ctx.clearRect(
                            0,
                            0,
                            this.width,
                            this.height
                        );
                    } finally {
                        this.ctx.restore();
                    }
                }

                return;
            }

            if (
                key === this.#loading &&
                (
                    key === this.#pending ||
                    (key === this.#ready && this.image)
                )
            ) {
                return;
            }

            const request = ++this.#request;

            this.#loading = key;
            this.#pending = null;

            if (failedWallpaperSrc.has(key)) {
                console.warn(
                    "[ui-canvas] wallpaper source previously failed",
                    key
                );
                return;
            }

            if (
                /^data:/i.test(key) &&
                !/^data:image\//i.test(key)
            ) {
                failedWallpaperSrc.add(key);

                console.warn(
                    "[ui-canvas] invalid wallpaper data URL"
                );

                return;
            }

            this.#pending = key;

            try {
                let blob = await warmedBlobFor(key);

                if (request !== this.#request) return;

                if (!blob) {
                    const response = await fetch(
                        key,
                        {
                            cache: "force-cache",
                            priority: "high"
                        } as RequestInit
                    );

                    if (request !== this.#request) return;

                    if (!response.ok) {
                        throw new Error(
                            `Wallpaper HTTP ${response.status}`
                        );
                    }

                    blob = await response.blob();
                }

                if (request !== this.#request) return;

                if (
                    !blob.size ||
                    (
                        blob.type &&
                        !blob.type.startsWith("image/")
                    )
                ) {
                    throw new Error(
                        "Invalid wallpaper image"
                    );
                }

                await this.$useImageAsSource(blob, key);
            } catch (error) {
                if (request === this.#request) {
                    failedWallpaperSrc.add(key);

                    console.warn(
                        "[ui-canvas] wallpaper load failed",
                        key,
                        error
                    );
                }
            } finally {
                if (request === this.#request) {
                    this.#pending = null;
                }
            }
        }

        #render(): void {
            const win = this.ownerDocument.defaultView;

            if (
                !win ||
                !this.ctx ||
                !this.image ||
                this.#renderQueued ||
                !this.isConnected
            ) {
                return;
            }

            this.#renderQueued = true;

            const render = (): void => {
                this.#renderQueued = false;

                if (this.isConnected) {
                    bindCached(this.$renderPass, this)();
                }
            };

            void rafYield(win).then(render, render);
        }
    };
} else {
    UICanvas = class UICanvas {
        ctx: CanvasRenderingContext2D | null = null;
        image: ImageBitmap | null = null;

        $renderPass(_whatIsReady?: SourceKey): void {
            // SSR fallback.
        }

        $useImageAsSource<T>(
            source: T,
            _ready?: SourceKey | null
        ): T {
            return source;
        }
    };
}

// -----------------------------------------------------------------------------
// App canvas layer
// -----------------------------------------------------------------------------

export const initializeAppCanvasLayer = (
    container: HTMLElement,
    {
        visualViewport = true
    }: {
        visualViewport?: boolean;
    } = {}
): CanvasLayerState => {
    const root = container;
    const doc = root.ownerDocument;

    root.replaceChildren();
    root.dataset.appLayer = "canvas";

    /*
     * Сам root не должен обрезать canvas.
     *
     * Важно: предки root также не должны создавать неожиданный
     * containing block для position: fixed.
     */
    Object.assign(root.style, {
        position: "fixed",
        inset: "0px",
        overflow: "visible",
        pointerEvents: "none",
        background: "none",
        backgroundColor: "transparent"
    });

    // Убираем старые логические inset, если root использовался раньше.
    root.style.removeProperty("inset-inline");
    root.style.removeProperty("inset-block");
    root.style.removeProperty("inset-inline-start");
    root.style.removeProperty("inset-inline-end");
    root.style.removeProperty("inset-block-start");
    root.style.removeProperty("inset-block-end");

    root.style.top = "0px";
    root.style.right = "0px";
    root.style.bottom = "0px";
    root.style.left = "0px";

    const glow = doc.createElement("div");

    glow.className = "app-canvas__glow";

    Object.assign(glow.style, {
        position: "fixed",
        inset: "0px",
        pointerEvents: "none",
        opacity: "0"
    });

    syncGlowToTheme(glow);

    const canvas = doc.createElement(
        "canvas",
        { is: "ui-canvas" }
    );

    canvas.className = "app-canvas__image ui-canvas";
    canvas.setAttribute("is", "ui-canvas");

    if (visualViewport) {
        canvas.setAttribute("data-visual-viewport", "");
    }

    Object.assign(canvas.style, {
        position: "fixed",
        inset: "0px",
        pointerEvents: "none",

        inlineSize: "min(100cqi, 100dvi)",
        blockSize: "min(100cqb, 100dvb)",

        maxInlineSize: "min(100cqi, 100dvi)",
        maxBlockSize: "min(100cqb, 100dvb)",

        opacity: "1",
        mixBlendMode: "normal",
        filter: "none",
        backdropFilter: "none"
    });

    canvas.style.setProperty(
        "background-color",
        "transparent",
        "important"
    );

    canvas.style.setProperty(
        "opacity",
        "1",
        "important"
    );

    if (processHostSkipsBundledWallpaper()) {
        failedWallpaperSrc.add(DEFAULT_WALLPAPER_URL);
    }

    const pointer = readStoragePointer();

    const coldUrl = isIdbPointer(pointer)
        ? USER_WALLPAPER_PATH
        : isInlinePayload(pointer)
            ? ""
            : pointer;

    const epoch = wallpaperEpoch;
    const warming = warmAppWallpaper();

    applyWallpaperLayout(
        canvas,
        getAppWallpaperLayout()
    );

    const disposeOrient = syncCanvasOrient(canvas);

    if (
        coldUrl &&
        !failedWallpaperSrc.has(coldUrl)
    ) {
        canvas.setAttribute("data-src", coldUrl);
    }

    root.append(canvas);
    restoreWallpaperThemeCache();

    void (async () => {
        const wallpaper = await resolveAppWallpaperUrl();

        if (
            epoch !== wallpaperEpoch ||
            !root.contains(canvas) ||
            !wallpaper ||
            failedWallpaperSrc.has(wallpaper)
        ) {
            return;
        }

        if (canvas.getAttribute("data-src") !== wallpaper) {
            canvas.setAttribute("data-src", wallpaper);
        }

        const warm = wallpaper.startsWith("blob:")
            ? await warming
            : null;

        const source = wallpaper.startsWith("blob:")
            ? (
                warm?.url === wallpaper
                    ? warm.blob
                    : await idbGetWallpaper().catch(() => null)
            ) || wallpaper
            : wallpaper;

        const extract = (): void => {
            if (
                epoch !== wallpaperEpoch ||
                !canvas.isConnected
            ) {
                return;
            }

            void applyThemeFromWallpaper(source)
                .then(() => {
                    syncGlowToTheme(glow);
                })
                .catch((error) => {
                    console.warn(
                        "[fest/image] wallpaper theme restore failed",
                        error
                    );
                });
        };

        const win = doc.defaultView;

        if (
            typeof win?.requestIdleCallback === "function"
        ) {
            win.requestIdleCallback(extract, {
                timeout: 1200
            });
        } else {
            globalThis.setTimeout(extract, 320);
        }
    })();

    return {
        root,
        canvas,
        glow,
        disposeOrient
    };
};

// -----------------------------------------------------------------------------
// Registration and exports
// -----------------------------------------------------------------------------

export { UICanvas };
export default UICanvas;

const registerUiCanvas = (): void => {
    const registry = globalThis.customElements;

    if (
        !registry ||
        typeof registry.define !== "function"
    ) {
        return;
    }

    try {
        if (registry.get("ui-canvas")) return;

        registry.define(
            "ui-canvas",
            UICanvas as CustomElementConstructor,
            { extends: "canvas" }
        );
    } catch (error) {
        console.warn(
            "[ui-canvas] customized built-in registration failed",
            error
        );
    }
};

registerUiCanvas();