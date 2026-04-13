"use client";

import { FormEvent, useMemo, useState } from "react";

const productOptions = [
  "커피농축액 / 커피추출액",
  "SD 인스턴트커피",
  "식물성크림분말",
  "유크림분말",
  "벌크형잼"
];

type SubmitState = "idle" | "submitting" | "success" | "error";

export default function InquiryForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  const mailToHref = useMemo(() => {
    const subject = encodeURIComponent("[대상다이브스 문의] B2B 소재 제안 요청");
    const body = encodeURIComponent(
      "회사명:\n담당자명:\n이메일:\n연락처:\n관심 제품군:\n적용 제품/용도:\n예상 사용량:\n요청사항:"
    );
    return `mailto:eugene85@daesang.com?subject=${subject}&body=${body}`;
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      company: String(formData.get("company") || ""),
      managerName: String(formData.get("managerName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      productGroup: String(formData.get("productGroup") || ""),
      usage: String(formData.get("usage") || ""),
      estimatedVolume: String(formData.get("estimatedVolume") || ""),
      requestDetail: String(formData.get("requestDetail") || "")
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(data.message || "문의 접수에 실패했습니다.");
      }

      setSubmitState("success");
      setMessage(data.message || "문의가 접수되었습니다. 빠르게 회신드리겠습니다.");
      form.reset();
    } catch (error) {
      setSubmitState("error");
      setMessage(error instanceof Error ? error.message : "오류가 발생했습니다.");
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card md:p-8">
      <h3 className="text-xl font-bold text-ink">상세 문의 폼</h3>
      <p className="mt-2 text-sm text-slate-600">
        필수 정보를 남겨주시면 제품 적용 가능성과 제안 방향을 검토해 회신드립니다.
      </p>

      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <input className="input" name="company" placeholder="회사명*" required />
        <input className="input" name="managerName" placeholder="담당자명*" required />
        <input className="input" name="email" placeholder="이메일*" required type="email" />
        <input className="input" name="phone" placeholder="연락처*" required />

        <select className="input md:col-span-2" name="productGroup" required defaultValue="">
          <option disabled value="">
            관심 제품군 선택*
          </option>
          {productOptions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <input className="input md:col-span-2" name="usage" placeholder="적용 제품/용도*" required />
        <input className="input md:col-span-2" name="estimatedVolume" placeholder="예상 사용량*" required />
        <textarea
          className="input md:col-span-2 min-h-28 resize-y"
          name="requestDetail"
          placeholder="요청사항*"
          required
        />

        <div className="md:col-span-2 flex flex-wrap gap-3 pt-2">
          <button
            className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={submitState === "submitting"}
            type="submit"
          >
            {submitState === "submitting" ? "접수 중..." : "문의하기"}
          </button>
          <a
            className="rounded-lg border border-brand-600 px-5 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
            href={mailToHref}
          >
            이메일 보내기
          </a>
        </div>
      </form>

      {submitState !== "idle" && (
        <p
          className={`mt-4 rounded-lg px-4 py-3 text-sm ${
            submitState === "success"
              ? "bg-emerald-50 text-emerald-700"
              : submitState === "error"
                ? "bg-red-50 text-red-700"
                : "bg-slate-100 text-slate-700"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
