import { useState, type FC, type FormEvent } from 'react';
import { Mail, Lock, User, Phone, UserPlus } from 'lucide-react';
import { Input } from '@/components/common/Input/Input';

interface RegisterFormProps {
  onSubmit: (data: {
    name: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<void>;
  isSubmitting?: boolean;
}

export const RegisterForm: FC<RegisterFormProps> = ({ onSubmit, isSubmitting }) => {
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      lastName,
      email,
      password,
      phone: phone || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Name *"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Juan"
          leftIcon={<User className="w-4 h-4" />}
        />

        <Input
          label="Lastname *"
          type="text"
          required
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Pérez"
          leftIcon={<User className="w-4 h-4" />}
        />
      </div>

      <Input
        label="phone"
        type="text"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+54 11 1234 5678"
        leftIcon={<Phone className="w-4 h-4" />}
      />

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
        label="Password *"
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
        leftIcon={<Lock className="w-4 h-4" />}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 mt-6 disabled:opacity-50"
      >
        <UserPlus className="w-4 h-4" />
        <span>{isSubmitting ? 'Creating account...' : 'Create Account'}</span>
      </button>
    </form>
  );
};