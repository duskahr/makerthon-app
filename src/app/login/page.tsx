"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { mockLogin, skipLogin, type MockProvider } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  function handleLogin(provider: MockProvider) {
    mockLogin(provider);
    router.replace("/");
  }

  function handleSkip() {
    skipLogin();
    router.replace("/");
  }

  return (
    <div className="flex min-h-screen flex-col justify-between px-6 py-12">
      <div />

      <div className="flex flex-col items-center text-center">
        <Image src="/logo_text.png" alt="챙겨" width={140} height={140} priority className="mb-8" />
        <p className="mb-1 text-sm text-gray-400">뭘 챙겨야 할 지 모를 때</p>
        <p className="text-2xl font-bold text-gray-800">
          지금 이거, <span className="text-brand">챙겨!</span>
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={() => handleLogin("kakao")}
          className="flex items-center justify-center gap-2 rounded-full bg-[#FEE500] py-3.5 text-sm font-bold text-gray-900 transition-transform duration-300 hover:scale-105"
        >
          <span aria-hidden>💬</span> 카카오로 계속하기
        </button>
        <button
          onClick={() => handleLogin("apple")}
          className="flex items-center justify-center gap-2 rounded-full bg-gray-900 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:scale-105"
        >
          <span aria-hidden>🍎</span> Apple로 계속하기
        </button>
        <button
          onClick={() => handleLogin("google")}
          className="flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-700 transition-transform duration-300 hover:scale-105"
        >
          <span aria-hidden className="font-black text-[#4285F4]">G</span> Google로 계속하기
        </button>

        <button
          onClick={handleSkip}
          className="mt-4 text-center text-xs font-medium text-gray-400 underline underline-offset-2"
        >
          건너뛰기
        </button>
      </div>
    </div>
  );
}
