
const team = [
  {
    id: "01",
    role: "시스템 엔지니어링",
    position: "대표이사",
    description:
      "의료기기 개발 20년 경력을 기반으로 제품 기획, 시스템 설계, 연구개발 및 양산 전 과정을 총괄합니다.",
  },
  {
    id: "02",
    role: "RF 회로 및 제어 프로그램",
    position: "책임연구원",
    description:
      "고주파 회로와 정밀 제어 프로그램을 설계하며 인허가 및 품질 검증(V&V)을 담당합니다.",
  },
  {
    id: "03",
    role: "제품 제조 및 양산 관리",
    position: "주임연구원",
    description:
      "제조공정 최적화, 생산 품질 관리, 양산 문서화 및 제품 양산 이관을 담당합니다.",
  },
  {
    id: "04",
    role: "디지털 회로 및 펌웨어",
    position: "연구원",
    description:
      "MCU 기반 디지털 회로 설계, 임베디드 펌웨어 및 센서 인터페이스 개발을 수행합니다.",
  },
];

const engineering = [
  {
    id: "01",
    title: "Planning & Architecture",
    subtitle: "기획 및 시스템 설계",
    description: "요구사항 분석, 시스템 아키텍처 및 개발 계획 수립",
  },
  {
    id: "02",
    title: "Hardware Development",
    subtitle: "하드웨어 개발",
    description: "RF·전력·디지털 회로, PCB Artwork 및 기구 설계 협업",
  },
  {
    id: "03",
    title: "Firmware & Software",
    subtitle: "펌웨어 및 소프트웨어",
    description: "MCU 펌웨어, 제어 알고리즘 및 GUI 연동",
  },
  {
    id: "04",
    title: "Prototype & Verification",
    subtitle: "시제품 및 성능 검증",
    description: "시제품 제작, 시험 지그, 기능 및 안전성 검증",
  },
  {
    id: "05",
    title: "Compliance & Validation",
    subtitle: "인허가 및 검증 대응",
    description: "기술문서, 시험 대응, 품질 검증 및 소프트웨어 밸리데이션",
  },
  {
    id: "06",
    title: "Manufacturing Transfer",
    subtitle: "양산 이관",
    description: "제조공정 구축, 생산 문서화 및 양산 품질 관리",
  },
];

const capabilities = [
  {
    id: "01",
    title: "RF & Power Electronics",
    subtitle: "고주파 RF 및 전력 전자 설계",
    description:
      "고주파 에너지 생성과 전달, 전력 변환, 출력 안정화를 위한 회로 및 PCB 설계 기술",
    points: [
      "의료·미용 RF Generator 회로 개발",
      "고주파 드라이버 및 전력 회로 최적화",
      "출력 제어 및 전류 모니터링 설계",
    ],
  },
  {
    id: "02",
    title: "Precision Control & Safety",
    subtitle: "정밀 제어 및 안전 피드백",
    description:
      "피부 온도와 임피던스, 핸드피스 움직임 등의 센서 정보를 활용하는 실시간 제어 기술",
    points: [
      "IR 온도·모션·임피던스 센서 연동",
      "실시간 상태 감시 및 출력 제어",
      "Fail-Safe 및 AI 자율 제어 기술 개발",
    ],
  },
  {
    id: "03",
    title: "Security & Embedded Systems",
    subtitle: "보안 인증 및 임베디드 시스템",
    description:
      "MCU 기반 임베디드 제어와 소모품 정품 인증을 위한 하드웨어·소프트웨어 통합 기술",
    points: [
      "SHA-256 기반 보안 IC 적용 기술",
      "카트리지 정품 인증 시스템 설계",
      "Master-Slave 제어 및 통신 구조",
    ],
  },
  {
    id: "04",
    title: "EMI / EMC & Validation",
    subtitle: "노이즈 관리 및 시험 대응",
    description:
      "의료기기 전기적 안전성과 전자파 적합성을 고려한 회로 설계 및 검증 대응 역량",
    points: [
      "하드웨어 아이솔레이션 및 접지 설계",
      "EMI/EMC 사전 검토 및 시험 대응",
      "전기적 안전성 및 IEC 60601 관련 검증 대응",
    ],
  },
];

const businessAreas = [
  {
    id: "01",
    english: "Medical & Aesthetic Devices",
    title: "의료·미용 고주파 기기 개발",
    description:
      "CET 방식을 비롯한 의료·미용 고주파 기기를 연구개발하며 정밀한 RF 출력 제어와 안전 피드백 기술을 결합한 플랫폼을 구축합니다.",
    details: [
      "CET 기반 고주파 시스템",
      "RF Generator 및 핸드피스 개발",
      "센서 기반 출력 제어",
    ],
  },
  {
    id: "02",
    english: "RF PCB Design Services",
    title: "고주파 RF PCB 설계 솔루션",
    description:
      "고객사의 요구사항에 맞춘 회로 설계부터 PCB Artwork, 시제품 검증, EMC 사전 검토 및 양산 이관까지 맞춤형 엔지니어링 서비스를 제공합니다.",
    details: [
      "RF·전력·디지털 회로 설계",
      "PCB Artwork 및 제작",
      "시제품 검증 및 제품화 지원",
    ],
  },
];

function SectionHeading({ english, title, description }) {
  return (
    <div className="mb-10 md:mb-14">
      <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#d88986]">
        {english}
      </p>
      <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#3f3432] md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-4xl text-sm leading-8 text-[#746360] md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#5b4a47]">

      {/* 상단 메뉴 */}
      <header className="sticky top-0 z-50 border-b border-[#eadbd7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between gap-4 px-5 md:px-8 lg:h-24 lg:px-12">
          <a href="/" className="flex shrink-0 items-center gap-3">
            <img
              src="/logo.png"
              alt="BMP TECH Logo"
              className="h-12 w-auto md:h-16"
            />
            <span className="text-sm font-bold md:text-base">
              BMP TECH
            </span>
          </a>

          <a
            href="/"
            className="shrink-0 border border-[#d88986] px-4 py-2.5 text-xs font-bold text-[#d88986] transition hover:bg-[#d88986] hover:text-white md:px-5 md:py-3 md:text-sm"
          >
            홈으로 돌아가기
          </a>
        </div>
      </header>

      {/* 1. 회사개요 / Hero */}
      <section
        id="overview"
        className="scroll-mt-24 bg-[#fff7f3] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#d88986]">
            COMPANY OVERVIEW
          </p>

          <h1 className="mt-5 text-4xl font-extrabold text-[#3f3432] md:text-6xl">
            회사개요
          </h1>

          <p className="mt-8 max-w-5xl text-2xl font-extrabold leading-relaxed text-[#9b6a65] md:text-4xl">
            차세대 의료·미용 하드웨어의
            <br className="hidden sm:block" />
            {" "}표준을 설계하다
          </p>

          <p className="mt-8 max-w-5.5xl text-base leading-8 text-[#6d5b57] md:text-lg">
            비엠피테크는 전력 전자 설계와 임베디드 시스템
            아키텍처에 대한 깊은 전문성을 바탕으로,
            혁신적인 고주파 RF 의료 및 미용 기기를 개발하는
            하드웨어 스타트업입니다.
            정밀한 제어 기술과 안전성을 고려한 독자적인 플랫폼을 통해
            의료·미용 기술의 새로운 가능성을 제시합니다.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {[
              "RF Engineering",
              "Embedded Systems",
              "Full-Stack Development",
              "Medical & Aesthetic",
            ].map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-[#e5c8c2] bg-white px-4 py-2 text-xs font-bold text-[#9b6a65] md:text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-5 border-t border-[#eadbd7] pt-6 text-sm font-bold text-[#8d6864]">
          </div>
        </div>
      </section>

      {/* 2. CEO 인사말 */}
      <section id="ceo" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <SectionHeading
            english="CEO MESSAGE"
            title="CEO 인사말"
          />

          <div className="grid gap-10 lg:grid-cols-[30%_1fr] lg:gap-16">
            <div className="border-l-4 border-[#d88986] pl-6">
              <p className="text-xl font-extrabold leading-relaxed text-[#9b6a65] md:text-2xl">
                기술의 정밀함으로
                <br />
                안전과 신뢰를
                <br />
                설계합니다.
              </p>

              <div className="mt-10">
                <p className="text-sm text-[#8d7773]">
                  주식회사 비엠피테크
                </p>
                <p className="mt-2 text-lg font-bold text-[#3f3432]">
                  대표이사 김영식
                </p>
              </div>
            </div>

            <div className="space-y-6 text-base leading-9 text-[#6d5b57] md:text-lg md:leading-10">
              <p className="font-bold text-[#3f3432]">
                안녕하십니까, 비엠피테크 대표입니다.
              </p>

              <p>
                의료 및 미용 기기 산업은 그 어느 분야보다도
                고도의 정밀성과 사용자의 안전성이 최우선으로
                요구되는 영역입니다.
                비엠피테크는 수년간 축적해 온 전력 전자 및
                고주파 RF 보드 설계 기술을 바탕으로,
                단순한 기기 제조를 넘어 하드웨어와 소프트웨어가
                융합된 차세대 의료 플랫폼을 구축하고 있습니다.
              </p>

              <p>
                환자와 사용자 모두가 신뢰할 수 있도록
                실시간 피드백 제어, 하드웨어 레벨의 노이즈 저감,
                보안 인증 기술을 연구개발에 적용하고 있습니다.
                앞으로도 끊임없는 연구개발을 통해
                더욱 안전하고 혁신적인 솔루션을 제공하는
                기업으로 성장하겠습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 미션 및 비전 */}
      <section
        id="mission"
        className="scroll-mt-24 bg-[#fbf3ef] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <SectionHeading
            english="MISSION & VISION"
            title="미션 및 비전"
            description="차별화된 하드웨어 기술과 지속적인 연구개발을 통해 의료·미용 기술의 미래를 준비합니다."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <article className="bg-white p-8 shadow-sm md:p-10">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#d88986]">
                Our Mission
              </p>
              <h3 className="mt-6 text-2xl font-extrabold text-[#3f3432]">
                기술을 통한 안전과 효율
              </h3>
              <p className="mt-5 text-base leading-8 text-[#6d5b57]">
                전문적인 하드웨어 설계 기술을 바탕으로
                안전성과 효율성을 중시하는 의료·미용
                고주파 플랫폼을 제공합니다.
              </p>
            </article>

            <article className="bg-white p-8 shadow-sm md:p-10">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#d88986]">
                Our Vision
              </p>
              <h3 className="mt-6 text-2xl font-extrabold text-[#3f3432]">
                글로벌 의료기술 기업
              </h3>
              <p className="mt-5 text-base leading-8 text-[#6d5b57]">
                지속적인 기술 혁신과 지식재산권 확보를 통해
                글로벌 시장 경쟁력을 강화하고,
                2028년 IPO 추진·청구 및
                2029년 상장을 목표로 성장합니다.
              </p>
              <p className="mt-5 text-xs leading-6 text-[#9a8884]">
                ※ 상장 일정은 사업계획서상 목표이며 향후 변경될 수 있습니다.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. 핵심 역량 */}
      <section
        id="capability"
        className="scroll-mt-24 py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <SectionHeading
            english="CORE COMPETENCIES"
            title="핵심 역량"
            description="의료기기 개발 경험을 갖춘 전문 인력과 하드웨어·소프트웨어 통합 기술을 바탕으로 제품 기획부터 양산 이관까지 전 과정을 체계적으로 수행합니다."
          />

          {/* 조직 및 직원 현황 */}
          <div className="mb-24">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#eadbd7] pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d88986]">
                  R&D Organization
                </p>
                <h3 className="mt-3 text-2xl font-extrabold text-[#3f3432] md:text-3xl">
                  조직 및 전문 인력
                </h3>
              </div>
              <p className="text-sm text-[#8d7773]">
                핵심 연구개발 인력 · 4명
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <article
                  key={member.id}
                  className="rounded-2xl border border-[#eadbd7] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <p className="text-xs font-extrabold text-[#d88986]">
                    {member.id}
                  </p>
                  <p className="mt-6 text-xs font-bold text-[#b08e89]">
                    {member.position}
                  </p>
                  <h4 className="mt-2 min-h-[56px] text-lg font-extrabold leading-7 text-[#3f3432]">
                    {member.role}
                  </h4>
                  <p className="mt-4 text-sm leading-7 text-[#746360]">
                    {member.description}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-4 text-xs leading-6 text-[#9a8884]">
              ※ 조직 및 인력 현황은 2026년 11월 작성된 사업계획서 기준입니다.
            </p>
          </div>

          {/* Full-Stack 엔지니어링 */}
          <div className="mb-24">
            <div className="mb-8 border-b border-[#eadbd7] pb-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d88986]">
                Full-Stack Platform Engineering
              </p>
              <h3 className="mt-3 text-2xl font-extrabold text-[#3f3432] md:text-3xl">
                Full-Stack 플랫폼 엔지니어링
              </h3>
              <p className="mt-4 max-w-4xl text-sm leading-8 text-[#746360] md:text-base">
                제품 기획, 시스템 설계, 회로 및 PCB,
                임베디드 펌웨어, 시제품 검증과 인허가 대응까지
                통합적으로 관리합니다.
                기구 디자인과 GUI 등 전문 영역은 외부 협력사와
                협업하여 개발 완성도를 높입니다.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {engineering.map((step) => (
                <article
                  key={step.id}
                  className="rounded-xl bg-[#fbf3ef] p-6 md:p-7"
                >
                  <p className="text-sm font-extrabold text-[#d88986]">
                    STEP {step.id}
                  </p>
                  <h4 className="mt-5 text-lg font-extrabold text-[#3f3432]">
                    {step.subtitle}
                  </h4>
                  <p className="mt-2 text-xs font-semibold text-[#9b7772]">
                    {step.title}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-[#746360]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
        </div>
           
          {/* 주요 기술 역량 */}
          <div>
            <div className="mb-8 border-b border-[#eadbd7] pb-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d88986]">
                Technology Expertise
              </p>
              <h3 className="mt-3 text-2xl font-extrabold text-[#3f3432] md:text-3xl">
                주요 보유 기술
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {capabilities.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#eadbd7] bg-white p-7 shadow-sm md:p-9"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#d88986]">
                        {item.title}
                      </p>
                      <h4 className="mt-3 text-xl font-extrabold leading-8 text-[#3f3432]">
                        {item.subtitle}
                      </h4>
                    </div>
                    <span className="text-2xl font-extrabold text-[#eadbd7]">
                      {item.id}
                    </span>
                  </div>

                  <p className="mt-6 text-sm leading-8 text-[#746360]">
                    {item.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-[#eadbd7] pt-6">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-7 text-[#6d5b57]"
                      >
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d88986]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

     
      {/* 문의 연결 */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-5 md:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#d88986]">
              CONTACT BMP TECH
            </p>
            <h2 className="mt-4 text-2xl font-extrabold text-[#3f3432] md:text-3xl">
              기술 협력 및 프로젝트 문의
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#746360]">
              RF 회로 개발부터 제품화까지 비엠피테크와 함께하세요.
            </p>
          </div>

          <a
            href="/#contact"
            className="inline-flex shrink-0 bg-[#d88986] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#c87976]"
          >
            프로젝트 문의하기 →
          </a>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="border-t border-[#eadbd7] bg-[#fff7f3]">
        <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-8 lg:px-12">
          <p className="font-bold text-[#3f3432]">
            (주)비엠피테크 · BMP TECH
          </p>
          <p className="mt-3 text-xs leading-6 text-[#8d7773]">
            RF Control & Embedded Hardware Solution
          </p>
          <p className="mt-5 text-xs text-[#9a8884]">
            © BMP TECH. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}
