"use client";

type Props = {
  email: string;
  setEmail: (value: string) => void;
  onShare: () => void;
};

export default function SharePanel({ email, setEmail, onShare }: Props) {
  return (
    <div className="flex flex-col gap-3 border-b border-blue-200 bg-blue-50 p-5 sm:flex-row">
      <div className="min-w-0 flex-1">
        <label className="mb-2 block text-sm font-semibold text-gray-900">
          Share document with
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@email.com"
          className="w-full rounded-lg border-2 border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#185ABD] focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <button
        type="button"
        onClick={onShare}
        disabled={!email.trim()}
        className="self-end rounded-lg bg-[#185ABD] px-5 py-3 text-sm font-bold text-white hover:bg-[#123B7A] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send Invite
      </button>
    </div>
  );
}
