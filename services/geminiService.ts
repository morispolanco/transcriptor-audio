import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this context, we assume the key is provided.
  console.warn("API key for Google GenAI is not set. Transcription will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            // result contains the data as a URL (data:audio/webm;base64,...)
            // We only need the base64 part
            const base64data = (reader.result as string).split(',')[1];
            resolve(base64data);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

export const transcribeAudio = async (audioBlob: Blob): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve(`(Modo de demostración) Transcripción para el audio grabado.\n\nEl servicio de transcripción real está deshabilitado porque falta la clave API. Este es un texto de ejemplo para mostrar la funcionalidad. En una implementación real, aquí aparecería el contenido transcrito del audio, analizado por el modelo de IA para convertir la voz en texto.\n\nEl modelo de IA también se encargaría de separar el texto en párrafos lógicos para facilitar su lectura, como se muestra en este ejemplo.`);
  }

  try {
    const base64Audio = await blobToBase64(audioBlob);
    
    const audioPart = {
        inlineData: {
            mimeType: audioBlob.type,
            data: base64Audio,
        },
    };

    const textPart = {
        text: "Transcribe el siguiente audio a texto en español. Formatea la transcripción en párrafos bien diferenciados para mejorar la legibilidad. No incluyas marcas de tiempo ni comentarios adicionales, solo el texto transcrito."
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: [audioPart, textPart] },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error transcribing audio with Gemini:", error);
    throw new Error("No se pudo generar la transcripción. Asegúrate de que el audio no esté vacío y vuelve a intentarlo.");
  }
};

export const summarizeText = async (textToSummarize: string): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve(`(Modo de demostración) Este es un resumen de ejemplo.\n\nEl servicio de resumen real está deshabilitado porque falta la clave API. En una implementación real, aquí aparecería un resumen conciso del texto de la transcripción, generado por IA para resaltar los puntos clave.`);
  }

  try {
    const prompt = `Resume el siguiente texto en español. El resumen debe ser conciso, claro y capturar las ideas principales y los puntos clave. Estructura el resumen en uno o más párrafos según sea necesario para una buena legibilidad. No agregues encabezados o títulos, solo el texto del resumen.\n\nTexto a resumir:\n"""\n${textToSummarize}\n"""`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error summarizing text with Gemini:", error);
    throw new Error("No se pudo generar el resumen. Vuelve a intentarlo.");
  }
};