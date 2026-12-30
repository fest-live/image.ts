import { oklch } from "culori";

//
const sortColors = (list, criteria = "l")=>list.sort((a, b)=>(Math.sign(oklch({mode: 'rgb', r: a[0], g: a[1], b: a[2]})?.[criteria] - oklch({mode: 'rgb', r: b[0], g: b[1], b: b[2]})?.[criteria])||0));
const euclideanDistance = (color1, color2) => Math.hypot(color1[0] - color2[0], color1[1] - color2[1], color1[2] - color2[2]);

//
const makeClusters = (data: [number, number, number][], centroids: [number, number, number][])=>{
    let clusters  = Array.from({ length: centroids.length }, () => ({
        points: [] as [number, number, number][],
        mean: null as ([number, number, number]|null)
    }));

    //
    data.forEach((point: [number, number, number]) => {
        let minDistance = 10000;
        let minDistanceClusterIndex = 0;
        centroids.forEach((centroid, index) => {
            const distance = euclideanDistance(point, centroid);
            if (typeof minDistance === 'undefined' || minDistance > distance) {
                minDistance = distance;
                minDistanceClusterIndex = index;
            }
        });
        clusters[minDistanceClusterIndex].points.push(point);
    });

    //
    return clusters;
}

//
const computeMean = (points: [number, number, number][])=>{
    return points?.length > 0 ? (points
        .reduce((acc, point) => [point[0]+acc[0], point[1]+acc[1], point[2]+acc[2]], [0, 0, 0])
        .map(val => val / points.length) as [number, number, number]) : [0, 0, 0];
}

// General means per K-clusters
const kMeans = (data, k) => {
    let centroids: [number, number, number][] = sortColors(initializeCentroids(data, k));

    //
    const maxIterations = 10;
    for (let iteration = 0; iteration < maxIterations; iteration++) {
        let clusters = makeClusters(data, centroids);
        const newCentroids = clusters.map((cluster) => (cluster.points.length > 0 ? computeMean(cluster.points) : null));

        //
        if (newCentroids.every((newCentroid, index) =>
            newCentroid &&
            euclideanDistance(newCentroid as [number, number, number], centroids[index]) < 0.001
        )) { break; }

        centroids = newCentroids as [number, number, number][];
    }

    //
    return centroids;
}

// k-means++ initialization for better centroid selection
const initializeCentroids = (data: [number, number, number][], k): [number, number, number][] => {
    const centroids: [number, number, number][] = [data[Math.floor(Math.random() * data.length)]];

    //
    while (centroids.length < k) {
        const distances = data.map(point => Math.min(...centroids.map(centroid => euclideanDistance(point, centroid))));
        const totalDistance = distances.reduce((sum, d) => sum + d, 0);
        const probabilities = distances.map(d => d / totalDistance);

        //
        let cumulativeProbability = 0;
        const randomValue = Math.random();
        for (let i = 0; i < probabilities.length; i++) {
            cumulativeProbability += probabilities[i];
            if (randomValue < cumulativeProbability) {
                centroids.push(data[i]);
                break;
            }
        }
    }

    //
    return centroids;
};

/** Blur radius at full scale — scaled down with the downsample factor. */
const PRE_BLUR_RADIUS = 16;
/** KMeans only needs a coarse sample of the photo. */
const DOWNSCALE = 0.125;

/**
 * Decode the wallpaper and return a blurred, downsampled pixel list for KMeans.
 *
 * PERF: the old path blurred the FULL-SIZE image (`blur(16px)` on a 4000×3000
 * photo = 12 M pixels) and THEN downsampled it to 1/8 — 63/64 of the blur
 * work was thrown away. Downsampling first and blurring at the reduced scale
 * does ~64× less work for the same visual result.
 *
 * PERF: the decoded `ImageBitmap` is closed in `finally`. It used to be left
 * alive, so every wallpaper change leaked a full-size GPU allocation.
 */
const getClusterImageData = async (imgURL)=>{
    const blob = (imgURL instanceof Blob || imgURL instanceof File)
        ? imgURL
        : (await fetch(imgURL)?.then?.((r)=>r?.blob?.()));
    const bitmap = await createImageBitmap(blob);

    try {
        const width  = Math.max(1, Math.round(bitmap.width  * DOWNSCALE));
        const height = Math.max(1, Math.round(bitmap.height * DOWNSCALE));

        const offset = typeof OffscreenCanvas === "function"
            ? new OffscreenCanvas(width, height)
            : Object.assign(document.createElement("canvas"), { width, height });

        const ctx: any = offset.getContext("2d", {
            alpha: true,
            colorSpace: "srgb",
            colorType: "float16",
            toneMapping: { mode: "extended" }
        });
        if (ctx) {
            // The blur radius scales with the downsample factor: 16px at full
            // scale is 2px here, which is the same relative softness.
            ctx.filter = `blur(${Math.max(1, Math.round(PRE_BLUR_RADIUS * DOWNSCALE))}px)`;
            ctx.drawImage(bitmap, 0, 0, width, height);
        }

        const img = ctx?.getImageData?.(0, 0, width, height, {
            pixelFormat: "rgba-float16",
            colorType: "float16",
            colorSpace: "srgb"
        });

        const data = img?.data;
        if (!data) return [];

        const allCount = (width * height) || 0;
        const dv: number = (data instanceof Float32Array || data instanceof Float16Array) ? 1 : (1 / 255);
        const fp32: any[] = [];
        for (let s=0;s<allCount;s++) {
            // TODO: more smart method for color selection
            const i4 = s * 4;

            // @ts-ignore
            fp32.push((data instanceof Float32Array || data instanceof Float16Array) ? [
                (data?.[i4+0]||0),
                (data?.[i4+1]||0),
                (data?.[i4+2]||0)
            ] : [
                (data?.[i4+0]||0) * dv,
                (data?.[i4+1]||0) * dv,
                (data?.[i4+2]||0) * dv
            ]);
        }

        return fp32;
    } finally {
        // INVARIANT: the decoded bitmap must be released — it holds a
        // full-size GPU allocation until it is closed or garbage collected.
        bitmap.close?.();
    }
}

// STEP-2 - get K-means by required counts
export const getDominantColors = async (imgURL: any)=>{
    const data = await getClusterImageData(imgURL);
    return sortColors(kMeans(data, 4), "h");
}
