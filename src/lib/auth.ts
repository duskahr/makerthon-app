const ONBOARDED_KEY = "chaenggyeo_onboarded";
const NICKNAME_KEY = "chaenggyeo_nickname";

export type MockProvider = "kakao" | "apple" | "google";

const PROVIDER_NICKNAME: Record<MockProvider, string> = {
  kakao: "카카오로 온 준비러",
  apple: "Apple로 온 준비러",
  google: "Google로 온 준비러",
};

/** 실제 OAuth 연동 없이 소셜 로그인 버튼 클릭을 흉내내는 Mock 로그인. */
export function mockLogin(provider: MockProvider) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ONBOARDED_KEY, "1");
  window.localStorage.setItem(NICKNAME_KEY, PROVIDER_NICKNAME[provider]);
}

export function skipLogin() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ONBOARDED_KEY, "1");
}

export function hasOnboarded(): boolean {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(ONBOARDED_KEY) === "1";
}

export function getNickname(): string {
  if (typeof window === "undefined") return "익명의 준비러";
  return window.localStorage.getItem(NICKNAME_KEY) ?? "익명의 준비러";
}
