export interface CompressionResult{
    blob: Blob;
    originalSizeKB: number;
    compressedSizeKB: number;
    reductionPercent: number;
    width: number;
    height: number;
}

const MAX_DIMENSION = 1280;
const TARGET_MAX_BYTES = 300 * 1024;

export async function compressSiteImage(file: File){
    
}