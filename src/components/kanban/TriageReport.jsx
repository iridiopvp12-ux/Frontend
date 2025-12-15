import React from 'react';

export const TriageReport = ({ report }) => {
  if (!report) return null;
  let data = {};
  try { data = typeof report === 'string' ? JSON.parse(report) : report; } catch (e) { return null; }

  return (
    <div className="bg-slate-50 border border-l-4 border-l-orange-500 border-slate-200 rounded-lg p-4 space-y-3 shadow-sm mt-4 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300">
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 mb-2">
        <span className="text-xl">🚨</span>
        <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm uppercase tracking-wider">Relatório de Triagem</h4>
      </div>
      <div className="space-y-3 text-sm">
        <div>
            <span className="font-bold text-slate-800 dark:text-slate-200 block flex items-center gap-1.5 mb-0.5">👤 Cliente:</span>
            <p className="text-slate-600 dark:text-slate-400 pl-1">{data.cliente || 'Identificando...'}</p>
        </div>
        <div>
            <span className="font-bold text-slate-800 dark:text-slate-200 block flex items-center gap-1.5 mb-0.5">📂 Tema:</span>
            <p className="text-slate-600 dark:text-slate-400 pl-1 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded inline-block">{data.tema || 'Geral'}</p>
        </div>
        <div>
            <span className="font-bold text-slate-800 dark:text-slate-200 block flex items-center gap-1.5 mb-0.5">📝 Interpretação:</span>
            <p className="text-slate-600 dark:text-slate-400 pl-1 text-sm leading-relaxed">{data.interpretacao}</p>
        </div>
        {data.sugestao && (
            <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded border border-blue-200 dark:border-blue-800">
                <span className="font-bold text-blue-800 dark:text-blue-300 block flex items-center gap-1.5 mb-1 text-xs">⚖ Sugestão:</span>
                <p className="text-blue-900 dark:text-blue-200 text-xs pl-1">{data.sugestao}</p>
            </div>
        )}
      </div>
    </div>
  );
};
