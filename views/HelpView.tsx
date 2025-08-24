import React from 'react';

const FAQItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => (
    <div className="bg-slate-800 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-sky-400 mb-2">{question}</h3>
        <div className="text-slate-300 leading-relaxed space-y-2">{children}</div>
    </div>
);

export default function HelpView(): React.ReactNode {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-white">Ayuda y Preguntas Frecuentes</h1>
      <div className="space-y-4">
        <FAQItem question="¿Cómo funciona el transcriptor?">
          <p>El proceso es muy simple:</p>
          <ol className="list-decimal list-inside pl-4">
            <li>Ve a la página de inicio.</li>
            <li>Arrastra y suelta un archivo de audio en el área designada, o haz clic para seleccionarlo desde tu dispositivo.</li>
            <li>La aplicación subirá y procesará el archivo automáticamente.</li>
            <li>En unos momentos, serás redirigido a la página con la transcripción completa, lista para editar y exportar.</li>
          </ol>
        </FAQItem>
        <FAQItem question="¿Qué tipos de archivo son compatibles?">
          <p>
            Puedes subir la mayoría de los formatos de audio comunes, como MP3, WAV, M4A, WEBM y OGG. Si tienes problemas con un formato específico, intenta convertirlo a MP3 o WAV para asegurar la compatibilidad.
          </p>
        </FAQItem>
        <FAQItem question="¿Es precisa la transcripción?">
          <p>
            La calidad de la transcripción depende de la claridad del audio. Utilizamos modelos de lenguaje avanzados para lograr la mayor precisión posible. Para obtener mejores resultados, utiliza archivos de audio con voces claras y poco ruido de fondo.
          </p>
           <p>Siempre puedes editar el texto resultante para corregir cualquier error.</p>
        </FAQItem>
        <FAQItem question="¿Mis transcripciones se guardan en algún lugar?">
          <p>Sí, todas tus transcripciones se guardan localmente en tu navegador. Puedes acceder a ellas en cualquier momento desde la pestaña "Historial". Ten en cuenta que si borras los datos de tu navegador, el historial se perderá.</p>
        </FAQItem>
        <FAQItem question="¿En qué formatos puedo exportar el texto?">
          <p>Actualmente, puedes exportar tus transcripciones como archivos de texto plano (.txt) y documentos PDF (.pdf). Estamos trabajando para añadir más formatos en el futuro.</p>
        </FAQItem>
      </div>
    </div>
  );
}