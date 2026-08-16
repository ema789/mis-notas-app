import { useState, type FC } from 'react';
import { useAuth } from '@/context/AuthContext/useAuth';
import { FileText } from 'lucide-react';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';

export const AuthContainer: FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, register } = useAuth();

  const handleLoginSubmit = async (email: string) => {
    setError('');
    setIsSubmitting(true);
    try {
      const success = await login(email);
      if (!success) {
        setError('No se encontró un usuario con ese correo electrónico');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error al iniciar sesión');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (data: any) => {
    setError('');
    setIsSubmitting(true);
    try {
      await register(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error al registrar el usuario');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-8 shadow-2xl">
        {/* Encabezado */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-indigo-600 p-3 rounded-2xl mb-3 shadow-lg shadow-indigo-500/30">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Ensolvers Notes</h2>
          <p className="text-slate-400 text-sm mt-1">
            {isLogin ? 'Log in to manage your notes' : 'Create an account to get started'}
          </p>
        </div>

        {/* Notificación de Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-xs rounded-xl p-3 mb-4 text-center">
            {error}
          </div>
        )}

        {/* Conmutador de Formulario */}
        {isLogin ? (
          <LoginForm onSubmit={handleLoginSubmit} isSubmitting={isSubmitting} />
        ) : (
          <RegisterForm onSubmit={handleRegisterSubmit} isSubmitting={isSubmitting} />
        )}

        {/* Footer con el enlace para alternar */}
        <div className="text-center mt-6 pt-4 border-t border-slate-800">
          <p className="text-xs text-slate-400">
            {isLogin ? 'Haven t you registered yet?' : 'Do you already have an account?'}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-indigo-400 font-semibold ml-2 hover:underline focus:outline-none"
            >
              {isLogin ? 'Sign up here' : 'Log In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};