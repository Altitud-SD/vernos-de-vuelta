import React, { useState } from 'react';
import { Gift, Copy, Check, X } from 'lucide-react';

export interface GiftRegistryData {
  title?: string;
  description?: string;
  bankAlias?: string;
  cbu?: string;
  accountHolder?: string;
  bankName?: string;
}

export interface GiftRegistryProps {
  data: GiftRegistryData;
  triggerButtonClassName?: string;
  modalOverlayClassName?: string;
  modalContentClassName?: string;
  copyButtonClassName?: string;
}

export const GiftRegistryModal: React.FC<GiftRegistryProps> = ({
  data,
  triggerButtonClassName = 'flex items-center justify-center gap-2 px-6 py-3 bg-neutral-900 text-white rounded-full font-medium shadow-sm hover:bg-neutral-800 transition-colors w-full',
  modalOverlayClassName = 'fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4',
  modalContentClassName = 'bg-white text-neutral-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl relative space-y-5 animate-in fade-in zoom-in-95 duration-200',
  copyButtonClassName = 'p-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-xl transition-colors flex items-center justify-center shrink-0',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const {
    title = 'Mesa de Regalos',
    description = 'El mejor regalo es tu presencia. Si deseas hacernos un obsequio, puedes colaborar con nuestra luna de miel / evento:',
    bankAlias,
    cbu,
    accountHolder,
    bankName,
  } = data;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={triggerButtonClassName}
      >
        <Gift className="w-5 h-5" />
        <span>{title}</span>
      </button>

      {isOpen && (
        <div className={modalOverlayClassName} onClick={() => setIsOpen(false)}>
          <div
            className={modalContentClassName}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2 pt-2">
              <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center mx-auto text-neutral-700">
                <Gift className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-neutral-900">
                {title}
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="space-y-3 bg-neutral-50 p-4 rounded-2xl border border-neutral-100 text-sm">
              {accountHolder && (
                <div>
                  <span className="text-[10px] uppercase font-semibold text-neutral-400 tracking-wider block">
                    Titular
                  </span>
                  <p className="font-medium text-neutral-800">{accountHolder}</p>
                </div>
              )}

              {bankName && (
                <div>
                  <span className="text-[10px] uppercase font-semibold text-neutral-400 tracking-wider block">
                    Banco / Entidad
                  </span>
                  <p className="font-medium text-neutral-800">{bankName}</p>
                </div>
              )}

              {bankAlias && (
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-neutral-200/60">
                  <div className="overflow-hidden">
                    <span className="text-[10px] uppercase font-semibold text-neutral-400 tracking-wider block">
                      Alias
                    </span>
                    <p className="font-mono font-bold text-neutral-900 truncate">
                      {bankAlias}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(bankAlias, 'alias')}
                    className={copyButtonClassName}
                    title="Copiar Alias"
                  >
                    {copiedField === 'alias' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}

              {cbu && (
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-neutral-200/60">
                  <div className="overflow-hidden">
                    <span className="text-[10px] uppercase font-semibold text-neutral-400 tracking-wider block">
                      CBU / CVU
                    </span>
                    <p className="font-mono text-xs font-semibold text-neutral-800 truncate">
                      {cbu}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(cbu, 'cbu')}
                    className={copyButtonClassName}
                    title="Copiar CBU"
                  >
                    {copiedField === 'cbu' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GiftRegistryModal;