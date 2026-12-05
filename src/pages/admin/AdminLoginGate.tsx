import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface AdminLoginGateProps {
  authLoading: boolean;
  onExitAdmin: () => void;
  onSignIn: (email: string, password: string) => Promise<{ error: string | null }>;
}

export const AdminLoginGate: React.FC<AdminLoginGateProps> = ({
  authLoading,
  onExitAdmin,
  onSignIn,
}) => {
  const [email, setEmail] = useState('sekretariat@gpibnehemia.local');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F3EEE4] text-[#1C1A17] flex items-center justify-center p-6">
        <div className="p-6 rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] text-center">
          <p className="font-display text-[20px] font-semibold">Memeriksa sesi admin...</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const res = await onSignIn(email.trim(), password);
    setBusy(false);
    if (res.error) {
      setError(res.error);
    } else {
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-[#F3EEE4] text-[#1C1A17] flex items-center justify-center p-5">
      <div className="w-full max-w-[440px] rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[12px] tracking-[0.16em] font-semibold text-[#615A50]">
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>PANEL ADMIN NEHEMIA</span>
          </div>
          <button
            type="button"
            onClick={onExitAdmin}
            className="text-[13px] font-semibold text-[#33306B] hover:underline cursor-pointer"
          >
            Kembali ke Situs
          </button>
        </div>

        <h1 className="font-display text-[26px] font-semibold mt-3 leading-tight">
          Masuk Dasbor Pengurus
        </h1>
        <p className="text-[14px] text-[#615A50] mt-1.5">
          Gunakan akun pengurus yang terdaftar di Supabase Auth.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-[13px] font-semibold mb-1.5">
              Email Pengurus
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-[10px] border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-[13px] font-semibold mb-1.5">
              Kata Sandi
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full min-h-[44px] px-3.5 rounded-[10px] border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
            />
          </div>

          {error && (
            <div role="alert" className="p-3 rounded-xl bg-[#F6DADA] text-[#7A1E1E] text-[13px] font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full min-h-[46px] rounded-xl bg-[#1C1A17] text-[#F3EEE4] font-semibold text-[15px] cursor-pointer disabled:opacity-60"
          >
            {busy ? 'Memproses...' : 'Masuk ke Panel Admin'}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-[#E6DDCB] text-[12px] text-[#615A50] space-y-1">
          <p className="font-semibold text-[#1C1A17]">Akun demo lokal (password: nehemia2026):</p>
          <p>• sekretariat@gpibnehemia.local</p>
          <p>• super@gpibnehemia.local</p>
          <p>• editor@gpibnehemia.local</p>
          <p>• pelkat@gpibnehemia.local</p>
        </div>
      </div>
    </div>
  );
};

