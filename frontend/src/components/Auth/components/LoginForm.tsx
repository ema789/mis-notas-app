import { useState, type FC, type FormEvent } from 'react';
import { Mail, Lock, LogIn } from 'lucide-react';
import { Input } from '@/components/common/Input/Input';

interface LoginFormProps {
  onSubmit: (email: string) => Promise<void>;
  isSubmitting?: boolean;
}

export const LoginForm: FC<LoginFormProps> = ({ onSubmit, isSubmitting }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(email);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Email *"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="usuario@ejemplo.com"
        leftIcon={<Mail className="w-4 h-4" />}
      />

      <Input
        label="password *"
        type="password"
        required
        placeholder="••••••••"
        leftIcon={<Lock className="w-4 h-4" />}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 mt-6 disabled:opacity-50"
      >
        <LogIn className="w-4 h-4" />
        <span>{isSubmitting ? 'Logging in...' : 'Login'}</span>
      </button>
    </form>
  );
};