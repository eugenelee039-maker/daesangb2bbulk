import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Beaker,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Coffee,
  Factory,
  FlaskConical,
  Handshake,
  Mail,
  SearchCheck,
  Send,
  ShieldCheck
} from "lucide-react";
import InquiryForm from "@/components/inquiry-form";

const references = {
  named: ["빙그레", "코카콜라", "남양유업"],
  anonymized: ["국내 주요 음료 제조사", "국내 주요 유가공 제조사", "국내 주요 커피믹스 제조사"]
};

const products = [
  {
    title: "커피농축액 / 커피추출액",
    description: "RTD, 컵커피, 라떼류, 베이스 음료 제조에 적용 가능한 커피 액상 소재",
    applications: "컵커피, 냉장커피, 라떼, 커피음료, 베이스 음료",
    cta: "액상 커피소재 문의",
    points: ["농도(Brix) 대응형 제안", "냉장/냉동 보관형 운영", "산지/배전 방향 협의 가능"]
  },
  {
    title: "SD 인스턴트커피",
    description: "믹스커피, 스틱커피, 파우더 음료, 프리믹스용 인스턴트 커피 솔루션",
    applications: "믹스커피, 파우더 음료, 자동판매기용, 프리믹스",
    cta: "인스턴트커피 제안 요청",
    points: ["로즈버드 S/D Standard", "로즈버드 S/D Strong", "상온 보관 및 제조 편의성"]
  },
  {
    title: "식물성크림분말",
    description: "커피믹스와 음료용에 적합한 식물성 크림 솔루션",
    applications: "믹스커피, 라떼 파우더, 음료 파우더, 디저트 베이스",
    cta: "식물성크림분말 문의",
    points: ["부드러운 바디감", "믹스 적용성 강화", "음료 파우더 중심 소재"]
  },
  {
    title: "유크림분말",
    description: "유지방감과 풍미를 고려한 크림분말 제안형 소재",
    applications: "프리믹스, 유가공 응용, 디저트, 시즈닝/분말 응용",
    cta: "유크림분말 상담 요청",
    points: ["공개 스펙 단정 대신 상담형 제안", "요구 조건별 적용 방향 협의", "제품 적용 테스트 상담 가능"]
  },
  {
    title: "벌크형잼",
    description: "음료, 디저트, 베이커리용으로 활용 가능한 대용량 잼/멀티잼 솔루션",
    applications: "에이드, 스무디, 라떼, 디저트 토핑, 베이커리 필링",
    cta: "벌크형잼 제안 요청",
    points: ["토핑/필링/음료 응용", "과육감/점도 협의", "대용량 B2B 공급 운영"]
  }
];

const industries = [
  { title: "컵커피 / RTD 커피 제조", desc: "컵커피 및 RTD용 액상 커피 소재 제안", icon: Coffee },
  { title: "믹스커피 / 스틱커피 제조", desc: "인스턴트커피 및 크림분말 제안", icon: Factory },
  { title: "유가공 / 음료 제조", desc: "음료 베이스와 분말 소재의 조합 제안", icon: Beaker },
  { title: "카페 프랜차이즈", desc: "메뉴 확장형 B2B 원료 포트폴리오 제안", icon: Building2 },
  { title: "디저트 / 베이커리", desc: "벌크형 잼 및 크림 응용 소재 제안", icon: FlaskConical },
  { title: "OEM / ODM 제조", desc: "요구 스펙 기반 맞춤 제형 상담", icon: Handshake }
];

const process = [
  { title: "문의 접수", icon: Send },
  { title: "제품/용도 확인", icon: SearchCheck },
  { title: "스펙 및 적용 방향 협의", icon: ClipboardCheck },
  { title: "샘플 또는 제안 진행", icon: FlaskConical },
  { title: "양산/공급 협의", icon: CheckCircle2 }
];

export default function Home() {
  return (
    <main className="text-ink">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 to-slate-800 text-white">
        <Image
          alt="대상다이브스 브랜드 이미지"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          height={1080}
          src="https://en.daesangdives.com/SkinImg/brand_bn2.jpg"
          width={1920}
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Image
            alt="대상다이브스 로고"
            className="h-8 w-auto"
            height={36}
            src="https://en.daesangdives.com/SkinImg/logo_wh.png"
            width={180}
          />
          <p className="text-sm font-medium text-brand-100">대상다이브스 소재영업용 B2B 사이트</p>
          <h1 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
            커피와 디저트 소재를 위한 B2B 솔루션
          </h1>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-200 md:text-base">
            커피농축액, 커피추출액, SD인스턴트커피, 식물성크림분말, 유크림분말, 벌크형잼까지
            음료·유가공·믹스커피·디저트 제조사를 위한 소재 포트폴리오를 제안합니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold hover:bg-brand-700" href="#inquiry">
              문의하기
            </a>
            <a
              className="rounded-lg border border-white/60 px-5 py-3 text-sm font-semibold hover:bg-white/10"
              href="#inquiry"
            >
              제품 제안 요청
            </a>
          </div>
          <div className="mt-8 grid gap-2 text-xs text-slate-300 md:flex md:gap-6 md:text-sm">
            <span>• B2B 제조사 상담</span>
            <span>• 샘플/스펙 문의 가능</span>
            <span>• 맞춤형 제안 가능</span>
          </div>
          <div className="mt-10 rounded-xl border border-white/20 bg-white/5 p-4 text-xs text-slate-200">
            이미지/브랜드 레퍼런스:{" "}
            <Link className="underline underline-offset-4" href="https://daesangdives.com" target="_blank">
              daesangdives.com
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16" id="why">
        <h2 className="text-2xl font-bold md:text-3xl">Why Daesang Dives</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          단순 회사소개가 아닌, 제조사 고객 입장에서 필요한 포트폴리오/제안력/협업 대응을 중심으로 구성했습니다.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {[
            "커피/디저트 소재 중심 포트폴리오",
            "제조사용 원료 제안 역량",
            "다양한 적용 산업 대응",
            "카페·음료·유가공·믹스·디저트 확장성",
            "안정적인 기업 이미지와 협업형 영업"
          ].map((item) => (
            <article key={item} className="rounded-xl border border-slate-200 bg-white p-4 shadow-card">
              <ShieldCheck className="h-5 w-5 text-brand-600" />
              <p className="mt-3 text-sm font-medium leading-relaxed">{item}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200">
          <Image
            alt="대상다이브스 공식 브랜드 레퍼런스 이미지"
            className="h-56 w-full object-cover"
            height={420}
            src="https://en.daesangdives.com/web/upload/category/editor/2026/03/17/d936b9afa33c5bee5ca9afcfdbb6852e.jpg"
            width={1280}
          />
        </div>
      </section>

      <section className="bg-slate-100 py-16" id="products">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">Core Product Solutions</h2>
          <p className="mt-3 text-slate-600">각 제품군의 적용성과 제안 방식을 빠르게 검토할 수 있도록 구성했습니다.</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {products.map((product) => (
              <article key={product.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-card">
                <h3 className="text-xl font-semibold">{product.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{product.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {product.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm">
                  <strong>적용 분야:</strong> {product.applications}
                </p>
                <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700" href="#inquiry">
                  {product.cta} <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16" id="industries">
        <h2 className="text-2xl font-bold md:text-3xl">산업별 적용 분야</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <article key={industry.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
                <Icon className="h-6 w-6 text-brand-600" />
                <h3 className="mt-3 font-semibold">{industry.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{industry.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-100 py-16" id="process">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">제품 제안 방식 / 개발 협업 프로세스</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {process.map((step, idx) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-card">
                  <Icon className="mx-auto h-6 w-6 text-brand-600" />
                  <p className="mt-3 text-xs text-slate-500">STEP {idx + 1}</p>
                  <h3 className="mt-1 text-sm font-semibold">{step.title}</h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16" id="references">
        <h2 className="text-2xl font-bold md:text-3xl">레퍼런스 / 주요 고객군</h2>
        <p className="mt-3 text-slate-600">운영 상황에 따라 실명 노출 버전과 비실명 버전을 쉽게 교체할 수 있도록 구성했습니다.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="font-semibold">버전 A: 실명 표기</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {references.named.map((name) => (
                <span key={name} className="rounded-full bg-slate-100 px-3 py-1 text-sm">
                  {name}
                </span>
              ))}
            </div>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="font-semibold">버전 B: 비실명 표기</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {references.anonymized.map((name) => (
                <span key={name} className="rounded-full bg-slate-100 px-3 py-1 text-sm">
                  {name}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="bg-brand-900 py-16 text-white" id="cta">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">제품 제안이 필요하신가요?</h2>
          <p className="mt-3 max-w-2xl text-sm text-white/90 md:text-base">
            커피·크림·잼 소재, 제조사 맞춤 제안을 시작하세요. 구매팀, 연구소, 상품기획, 신규개발 담당자 관점으로 상담합니다.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-900" href="#inquiry">
              문의하기
            </a>
            <a className="rounded-lg border border-white/70 px-5 py-3 text-sm font-semibold" href="mailto:eugene85@daesang.com">
              이메일 보내기
            </a>
            <a className="rounded-lg border border-white/70 px-5 py-3 text-sm font-semibold" href="#inquiry">
              샘플 문의
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16" id="inquiry">
        <InquiryForm />
      </section>

      <footer className="bg-slate-950 py-10 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">대상다이브스</p>
            <p className="mt-1 text-sm">커피와 디저트 소재를 위한 B2B 파트너</p>
            <a className="mt-2 inline-flex items-center gap-2 text-sm text-brand-100 hover:text-white" href="mailto:eugene85@daesang.com">
              <Mail className="h-4 w-4" />
              eugene85@daesang.com
            </a>
          </div>
          <a className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700" href="#inquiry">
            문의하기
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </footer>
    </main>
  );
}
