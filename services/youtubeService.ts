
import { SourceInfo } from '../types';

// This is a mock service. In a real application, this would use a backend
// service with the YouTube Data API to fetch real video information securely.
export const getYouTubeVideoInfo = async (url: string): Promise<SourceInfo> => {
    const videoId = extractVideoId(url);
    if (!videoId) {
        throw new Error("URL de YouTube inválida o no soportada.");
    }
    
    // Simulate API call delay
    await new Promise(res => setTimeout(res, 500));

    // Mock data. A real implementation would fetch this.
    return {
        id: videoId,
        url: `https://www.youtube.com/watch?v=${videoId}`,
        // Using a placeholder title that can be improved by a backend.
        title: `Video de YouTube con ID: ${videoId}`,
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        // Duration is mocked.
        duration: "10:00"
    };
};

const extractVideoId = (url: string): string | null => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
};