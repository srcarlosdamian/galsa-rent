import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface AccountConfirmedPageProps {
  onNavigate: (path: string) => void;
}

export const AccountConfirmedPage: React.FC<AccountConfirmedPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[78vh] flex items-center justify-center py-12 px-4 sm:px-6 bg-white">
      <div className="w-full max-w-[440px] text-center animate-in fade-in zoom-in-95 duration-200">
        {/* Ícono de confirmación */}
        <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-7 h-7" strokeWidth={1.8} />
        </div>

        {/* Título */}
        <h1 className="text-2xl sm:text-[28px] font-heading font-extrabold text-slate-900 tracking-tight leading-tight">
          ¡Cuenta confirmada!
        </h1>

        {/* Descripción */}
        <p className="mt-3 text-sm font-sans text-slate-600 leading-relaxed max-w-sm mx-auto">
          Tu correo electrónico fue verificado con éxito. Ya puedes iniciar sesión para reservar vehículos, guardar tus favoritos y firmar tu contrato digital.
        </p>

        {/* CTA principal a Iniciar sesión */}
        <div className="mt-8 space-y-3">
          <button
            type="button"
            onClick={() => onNavigate('/login')}
            className="w-full py-3.5 px-6 rounded-[10px] bg-cta hover:bg-cta-600 active:scale-[0.99] text-white text-sm font-heading font-semibold transition-all cursor-pointer"
          >
            Iniciar sesión
          </button>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/catalogo')}
              className="text-xs font-heading font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Explorar catálogo de autos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
