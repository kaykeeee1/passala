import { ChangeEvent, useEffect, useState } from 'react';
import { Camera, FileText, ImagePlus } from 'lucide-react';
import { createWorker, Worker } from 'tesseract.js';

export function ScannerPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [ocrText, setOcrText] = useState('');
  const [status, setStatus] = useState('Aguardando upload de imagem');
  const [isProcessing, setIsProcessing] = useState(false);
  const [worker, setWorker] = useState<Worker | null>(null);
  const [workerReady, setWorkerReady] = useState(false);

  useEffect(() => {
    let workerInstance: Worker | null = null;

    const initWorker = async () => {
      workerInstance = await createWorker('eng', undefined, {
        logger: (m: { status: string; progress?: number }) => {
          if (m.status === 'recognizing text') {
            setStatus(`OCR: ${Math.round((m.progress ?? 0) * 100)}%`);
          }
        },
      });

      await workerInstance.load();
      await workerInstance.reinitialize('eng');
      setWorker(workerInstance);
      setWorkerReady(true);
      setStatus('OCR pronto. Faça upload de uma imagem.');
    };

    initWorker();

    return () => {
      if (workerInstance) {
        workerInstance.terminate();
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedFile]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (file) {
      setSelectedFile(file);
      setOcrText('');
      setStatus('Imagem carregada. Clique em Ler OCR.');
    }
  };

  const handleRunOcr = async () => {
    if (!workerReady || !worker || !selectedFile) {
      return;
    }

    setIsProcessing(true);
    setStatus('Iniciando leitura OCR...');
    setOcrText('');

    try {
      const result = await worker.recognize(selectedFile);
      setOcrText(result.data.text.trim() || 'Nenhum texto foi detectado.');
      setStatus('Leitura concluída.');
    } catch (error) {
      console.error(error);
      setOcrText('Erro ao processar a imagem. Tente outra imagem.');
      setStatus('Falha na leitura OCR.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Scanner</p>
            <h1 className="text-lg font-bold text-gray-900">Leitor de documentos</h1>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-orange-50 px-3 py-2 text-sm font-semibold text-orange-700">
            <Camera size={18} /> OCR
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-4 py-4 lg:px-6 xl:px-8">
        <section className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm">
          <div className="flex flex-col gap-3">
            <label className="block text-[11px] font-semibold text-gray-500">Upload de imagem</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none file:mr-4 file:rounded-full file:border-0 file:bg-orange-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-orange-600"
            />
            <p className="text-[11px] text-gray-500">Escolha uma foto de documento ou etiqueta para extrair texto.</p>
          </div>
        </section>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-gray-900">Preview da imagem</p>
                <p className="text-[11px] text-gray-500">Veja a imagem antes de iniciar a leitura OCR.</p>
              </div>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-[11px] font-semibold text-orange-700">{status}</span>
            </div>

            <div className="mt-4 min-h-[220px] rounded-3xl border border-dashed border-gray-200 bg-gray-50 p-4 text-center text-sm text-gray-500">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview do upload"
                  className="mx-auto max-h-80 rounded-3xl object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-3">
                  <ImagePlus size={36} className="text-orange-300" />
                  <p>Preview não disponível</p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleRunOcr}
              disabled={!selectedFile || !workerReady || isProcessing}
              className="mt-4 w-full rounded-3xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-orange-200 transition-colors"
            >
              {isProcessing ? 'Lendo imagem...' : 'Ler OCR'}
            </button>
          </section>

          <section className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-gray-900">Texto extraído</p>
                <p className="text-[11px] text-gray-500">O resultado do OCR aparecerá aqui.</p>
              </div>
              <FileText size={18} className="text-orange-500" />
            </div>

            <div className="mt-4 min-h-[220px] rounded-3xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700 whitespace-pre-wrap">
              {ocrText || 'Nenhum texto extraído ainda.'}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
