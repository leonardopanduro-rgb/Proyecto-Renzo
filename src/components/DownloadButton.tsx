import React, { useState } from 'react';
import { Download } from 'lucide-react';

interface DownloadButtonProps {
  file: string;
  label?: string;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({
  file,
  label = 'Descargar Plantilla',
}) => {
  const [error, setError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (event: React.MouseEvent) => {
    event.preventDefault();

    if (!file) {
      setError('Archivo no disponible aún');
      setTimeout(() => setError(null), 3000);
      return;
    }

    setIsDownloading(true);
    setError(null);

    try {
      const response = await fetch(file, { method: 'HEAD' });
      if (!response.ok) {
        throw new Error(`Archivo no disponible (${response.status})`);
      }

      const link = document.createElement('a');
      link.href = file;
      link.download = file.split('/').pop() || 'plantilla.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setError('No pudimos descargar el archivo. Inténtalo nuevamente.');
      setTimeout(() => setError(null), 3000);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative w-full md:w-auto">
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="w-full md:w-auto flex items-center justify-center px-8 py-4 bg-primary-500 hover:bg-primary-600 disabled:bg-primary-700 disabled:cursor-wait text-white font-semibold rounded-xl transition-all hover:scale-105 active:scale-95 disabled:hover:scale-100 shadow-lg shadow-primary-500/30"
      >
        <Download className="w-5 h-5 mr-2" />
        {isDownloading ? 'Preparando descarga…' : label}
      </button>

      {error && (
        <div
          role="status"
          aria-live="polite"
          className="absolute top-full left-0 right-0 mt-2 text-center text-sm bg-red-500/10 text-red-400 px-3 py-2 rounded-lg border border-red-500/20"
          style={{ animation: 'fadeInUp 0.3s ease-out' }}
        >
          {error}
        </div>
      )}
    </div>
  );
};

export default DownloadButton;
