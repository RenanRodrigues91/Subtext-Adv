import { useState, useEffect } from 'react';
import { Copy, FileText, RefreshCw } from 'lucide-react';
import { supabase } from './lib/supabase';
import { numberToText } from './utils/numberToText';

interface ReplacementField {
  fieldName: string;
  placeholder: string;
  value: string;
}

function App() {
  const [originalText, setOriginalText] = useState('');
  const [replacements, setReplacements] = useState<ReplacementField[]>([
    { fieldName: 'Nome Completo', placeholder: '[NOME]', value: '' },
    { fieldName: 'Número do Processo', placeholder: '[PROCESSO]', value: '' },
    { fieldName: 'Ação do Processo', placeholder: '[ACAO]', value: '' },
    { fieldName: 'Processado', placeholder: '[PROCESSADO]', value: '' },
    { fieldName: 'Valor do Processo', placeholder: '[VALOR]', value: '' },
  ]);
  const [processedText, setProcessedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    processText();
  }, [originalText, replacements]);

  const processText = () => {
    let result = originalText;
    replacements.forEach(({ placeholder, value, fieldName }) => {
      if (value.trim()) {
        let replacementValue = value;

        if (fieldName === 'Valor do Processo') {
          const valueInText = numberToText(value);
          if (valueInText) {
            replacementValue = `${value} (${valueInText})`;
          }
        }

        const regex = new RegExp(placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        result = result.replace(regex, replacementValue);
      }
    });
    setProcessedText(result);
  };

  const handleReplacementChange = (index: number, value: string) => {
    const newReplacements = [...replacements];
    newReplacements[index].value = value;
    setReplacements(newReplacements);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(processedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setOriginalText('');
    setReplacements(replacements.map(r => ({ ...r, value: '' })));
    setProcessedText('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-8 py-6">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-white" />
              <h1 className="text-3xl font-bold text-white">Ferramenta de Substituição de Texto</h1>
            </div>
            <p className="text-slate-200 mt-2">Insira o texto base e preencha os campos para substituição automática</p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Texto Original
                  </label>
                  <textarea
                    value={originalText}
                    onChange={(e) => setOriginalText(e.target.value)}
                    placeholder="Cole aqui o texto que contém os marcadores como [NOME], [PROCESSO], etc."
                    className="w-full h-64 px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-slate-400 focus:ring-2 focus:ring-slate-200 focus:outline-none transition-all resize-none font-mono text-sm"
                  />
                </div>

                <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">Campos de Substituição</h3>
                  {replacements.map((replacement, index) => (
                    <div key={index}>
                      <label className="block text-sm font-medium text-slate-600 mb-2">
                        {replacement.fieldName}
                        <span className="text-slate-400 ml-2 font-mono text-xs">{replacement.placeholder}</span>
                      </label>
                      <input
                        type="text"
                        value={replacement.value}
                        onChange={(e) => handleReplacementChange(index, e.target.value)}
                        placeholder={
                          replacement.fieldName === 'Valor do Processo'
                            ? 'Ex: R$ 12.800,78'
                            : `Digite ${replacement.fieldName.toLowerCase()}`
                        }
                        className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg focus:border-slate-400 focus:ring-2 focus:ring-slate-200 focus:outline-none transition-all"
                      />
                      {replacement.fieldName === 'Valor do Processo' && replacement.value && (
                        <p className="mt-2 text-sm text-slate-500 italic">
                          {numberToText(replacement.value) && `(${numberToText(replacement.value)})`}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-semibold text-slate-700">
                    Texto Processado
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Limpar
                    </button>
                    <button
                      onClick={handleCopy}
                      disabled={!processedText}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-700 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                      {copied ? 'Copiado!' : 'Copiar'}
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full h-[600px] px-4 py-3 border-2 border-slate-200 rounded-xl bg-slate-50 overflow-y-auto">
                    <pre className="whitespace-pre-wrap font-mono text-sm text-slate-700 leading-relaxed">
                      {processedText || 'O texto processado aparecerá aqui...'}
                    </pre>
                  </div>
                </div>

                {processedText && (
                  <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                    <p className="text-sm text-green-800">
                      <span className="font-semibold">Pronto!</span> O texto foi processado com sucesso. Use o botão "Copiar" para copiar o resultado.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
