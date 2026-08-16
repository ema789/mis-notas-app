import React from 'react';
import { useAuth } from '@/context/AuthContext/useAuth';
import { User, Mail, Phone, Calendar, LogOut, ShieldCheck } from 'lucide-react';

export const Profile: React.FC = () => {
  const { currentUser, logout } = useAuth();

  if (!currentUser) return null;

  return (
    <div className="max-w-xl mx-auto py-8 px-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Encabezado */}
        <div className="bg-slate-800/60 px-6 py-4 border-b border-slate-800 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          <h2 className="text-xl font-bold text-white">My Profile</h2>
        </div>

        {/* Cuerpo */}
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-4 bg-slate-800/40 p-4 rounded-xl border border-slate-800">
            <div className="bg-indigo-600/20 border border-indigo-500/30 p-3 rounded-full text-indigo-400">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {currentUser.name} {currentUser.lastName}
              </h3>
              
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 bg-slate-800/30 p-3 rounded-xl border border-slate-800/60">
              <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Email</p>
                <p className="text-sm font-semibold text-slate-200">{currentUser.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-800/30 p-3 rounded-xl border border-slate-800/60">
              <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Phone</p>
                <p className="text-sm font-semibold text-slate-200">
                  {currentUser.phone || 'No registrado'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-800/30 p-3 rounded-xl border border-slate-800/60">
              <Calendar className="w-4 h-4 text-indigo-400 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-medium">Member since</p>
                <p className="text-sm font-semibold text-slate-200">
                  {new Date(currentUser.createdAt).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={logout}
              className="w-full bg-red-600/10 hover:bg-red-600/20 border border-red-500/30 text-red-400 py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
                Log Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};