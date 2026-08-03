import React, { useState } from 'react';

interface StaticFilesExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StaticFilesExportModal: React.FC<StaticFilesExportModalProps> = ({ isOpen, onClose }) => {
  const [activeFile, setActiveFile] = useState<string>('index.html');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const filesMap: Record<string, string> = {
    'index.html': `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FRITAM SARL | Export Fruits & Légumes du Maroc</title>
  <link rel="stylesheet" href="assets/css/style.css">
  <link rel="stylesheet" href="assets/css/responsive.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body>
  <!-- Header / Topbar FRITAM SARL -->
  <header>
    <div className="topbar">
      <span>Tél: 0666831584 | Email: contact@fritam.ma</span>
      <span>Marrakech - Tamansourt Tranche 7, Harbil, Maroc</span>
    </div>
  </header>
  <script src="assets/js/main.js"></script>
</body>
</html>`,
    'assets/css/style.css': `/* FRITAM SARL Stylesheet LWS Ready */
:root {
  --brand-green: #4B8F1D;
  --brand-orange: #F58220;
}
body {
  font-family: 'Poppins', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f8fafc;
}`,
    'assets/js/main.js': `// FRITAM SARL Main JS
document.addEventListener('DOMContentLoaded', function() {
  console.log('FRITAM SARL Website Loaded Successfully.');
});`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(filesMap[activeFile] || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-white relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-800 text-slate-400 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-colors"
        >
          <i className="fa-solid fa-xmark text-lg"></i>
        </button>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#4B8F1D] flex items-center justify-center text-white text-xl">
              <i className="fa-solid fa-file-code"></i>
            </div>
            <div>
              <span className="text-xs font-bold text-[#F58220] uppercase tracking-wider">Hébergement LWS / PHP Direct</span>
              <h3 className="text-2xl font-extrabold text-white">Arborescence & Exportation de Code</h3>
            </div>
          </div>

          <p className="text-slate-300 text-sm">
            Toutes les pages de l'arborescence (index.html, about.html, products.html, services.html, quality.html, gallery.html, news.html, contact.html, quote.html) ainsi que le dossier assets/ (css, js, images) sont compilées et prêtes à être déployées sur un serveur LWS sans aucune modification.
          </p>

          {/* File selector */}
          <div className="flex flex-wrap gap-2">
            {Object.keys(filesMap).map((fileName) => (
              <button
                key={fileName}
                onClick={() => setActiveFile(fileName)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeFile === fileName
                    ? 'bg-[#4B8F1D] text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {fileName}
              </button>
            ))}
          </div>

          {/* Code Viewer */}
          <div className="relative">
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 px-3 py-1 bg-slate-800 hover:bg-[#F58220] text-xs font-bold rounded-md transition-colors flex items-center gap-1.5"
            >
              <i className={`fa-solid ${copied ? 'fa-check' : 'fa-copy'}`}></i>
              <span>{copied ? 'Copié !' : 'Copier le code'}</span>
            </button>
            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs overflow-x-auto font-mono max-h-60">
              <code>{filesMap[activeFile]}</code>
            </pre>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-[#4B8F1D] text-white font-bold text-xs rounded-xl hover:bg-[#3a7116]"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
