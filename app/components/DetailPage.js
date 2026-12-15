// BOARD 01~04 공통 상세 페이지. 기존 BOARD 04 디자인과 3열 개발 범위 표를 유지합니다.
function DetailHero({ item }) {
  return (
      <section className="bg-[#fff7f3] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:px-12">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d88986]">
              {item.type}
            </p>

            <p className="mt-4 text-sm font-bold text-[#ad8f8b]">
              {item.num}
            </p>

            <h1 className="mt-5 break-words text-4xl font-extrabold text-[#3f3432] md:text-6xl">
              {item.title}
            </h1>

            {item.sub && (
              <p className="mt-4 text-xl font-bold text-[#d88986]">
                {item.sub}
              </p>
            )}

            <p className="mt-7 max-w-2xl leading-8 text-[#746360]">
              {item.overview}
            </p>
            {item.type === "Full stack 플랫폼" && (
              <a href="/#contact" className="mt-6 inline-flex border border-[#d88986] px-5 py-3 text-sm font-bold text-[#d88986] transition hover:bg-[#d88986] hover:text-white">
                고객지원 문의 →
              </a>
            )}
          </div>

          <div className="flex min-w-0 min-h-[350px] items-center justify-center bg-white p-8 shadow-lg">
            <img
              src={item.image}
              alt={item.title}
              className="max-h-[550px] w-full object-contain"
            />
          </div>
        </div>
      </section>
  );
}

function Features({ item }) {
  return (
    <div className="min-w-0 lg:col-span-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d88986]">
              Key Features
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#3f3432]">
              주요 특징
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {(item.features || []).map((feature, index) => (
                <div key={`feature-${index}`} className="rounded-xl bg-[#fbf3ef] p-5">
                  <span className="text-sm font-bold text-[#d88986]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 font-bold">{feature}</p>
                </div>
              ))}
            </div>
    </div>
  );
}

function Board04Scope({ item }) {
  return (
              <div className="mt-8 overflow-hidden rounded-xl border border-[#eadbd7]">
                <table className="w-full table-fixed border-collapse text-left text-xs leading-6 text-[#5b4a47] sm:text-sm md:text-base">
                  <colgroup>
                    <col className="w-[28%] md:w-1/3" />
                    <col className="w-[38%] md:w-1/3" />
                    <col className="w-[34%] md:w-1/3" />
                  </colgroup>
                  <thead className="bg-[#fbf3ef] text-[#3f3432]">
                    <tr>
                      {["구분", "구성 내용", "비고"].map((heading, index) => (
                        <th
                          key={heading}
                          scope="col"
                          className={`break-words px-2 py-4 font-extrabold sm:px-5 ${index < 2 ? "border-r border-[#eadbd7]" : ""}`}
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(item.specs || []).map(([label, value, note]) => (
                      <tr key={label} className="border-t border-[#eadbd7] align-top">
                        <th scope="row" className="break-words border-r border-[#eadbd7] px-2 py-4 font-bold text-[#5b4a47] sm:px-5 md:py-6">
                          {label}
                        </th>
                        <td className="break-words border-r border-[#eadbd7] px-2 py-4 sm:px-5 md:py-6">{value}</td>
                        <td className="break-words px-2 py-4 sm:px-5 md:py-6">{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
  );
}

// 기존 BOARD 01~03 기술 사양의 모든 항목과 값은 catalog.js에서 유지합니다.
function SpecTable({ title, rows }) {
  return (
    <section className="min-w-0">
      <h3 className="text-sm font-extrabold uppercase tracking-[0.05em] text-[#5b4a47]">
        {title}
      </h3>
      <div className="mt-3 overflow-hidden rounded-xl border border-[#eadbd7]">
        <table aria-label={title} className="w-full table-fixed border-collapse text-left text-xs leading-6 text-[#5b4a47] sm:text-sm md:text-base">
          <colgroup>
            <col className="w-[40%]" />
            <col className="w-[60%]" />
          </colgroup>
          <thead className="bg-[#fbf3ef] text-[#3f3432]">
            <tr>
              <th scope="col" className="border-r border-[#eadbd7] px-3 py-3 font-extrabold sm:px-5">항목</th>
              <th scope="col" className="px-3 py-3 font-extrabold sm:px-5">사양</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value], index) => (
              <tr key={`${label}-${index}`} className="border-t border-[#eadbd7] align-top">
                <th scope="row" className="border-r border-[#eadbd7] px-3 py-3 font-bold [overflow-wrap:anywhere] sm:px-5">
                  {label}
                </th>
                <td className="px-3 py-3 [overflow-wrap:anywhere] sm:px-5">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function TechnicalSpecifications({ item }) {
  const groups = [
    { title: "General Information", rows: item.generalInfo || [] },
    { title: "General Environment Condition", rows: item.environment || [] },
    ...(item.specGroups || []),
  ];
  return (
    <>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
        {groups.filter((group) => group.rows.length > 0).map((group) => (
          <SpecTable key={group.title} title={group.title} rows={group.rows} />
        ))}
      </div>
      <div className="mt-8 border-t border-[#eadbd7] bg-white pt-5">
            <p className="text-[9px] leading-5 text-[#786966] md:text-xs">
              ※ 기술 사양은 사전 예고 없이 변경될 수 있습니다. 본 페이지에 기재된 기능 및 기술적 특징은 게시 시점을 기준으로 하며, 법적 구속력이나 성능 보증을 의미하지 않습니다. 모든 사양은 별도의 예고 없이 변경될 수 있으며, 관련 사항은 비엠피테크로 문의해 주시기 바랍니다.
            </p>
            <p className="mt-2 text-[8px] leading-4 text-[#9a8884] md:text-[11px]">
              Technical specifications are subject to change without prior notice. The functions and technical features described on this page are valid at the time of publication. They are neither legally binding nor guaranteed. All specifications are subject to change without prior notice. For any related inquiries, please contact BMP TECH.
            </p>
      </div>
    </>
  );
}

function TestMedia({ media, board04 = false }) {
  if (!media?.length) return null;
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d88986]">
          {board04 ? "TEST VIDEO" : "TEST MEDIA"}
        </p>
        <h2 className="mt-3 text-3xl font-extrabold text-[#3f3432]">
          {board04 ? "동작 테스트 영상" : "동작 테스트 사진 및 영상"}
        </h2>
        <div className={`mt-10 grid grid-cols-1 gap-6 ${media.length > 1 ? "md:grid-cols-2" : ""}`}>
          {media.map((entry, index) => (
            <article
              key={`${entry.title}-${index}`}
              className={`min-w-0 overflow-hidden rounded-xl border border-[#eadbd7] bg-white shadow-lg ${media.length === 1 ? "w-full max-w-[680px]" : ""}`}
            >
              {!entry.src ? (
                <div className="flex aspect-video w-full items-center justify-center bg-[#fbf3ef] px-4 text-center">
                  <span className="text-sm font-semibold text-[#ad8f8b]">사진 / 동영상 첨부 공간</span>
                </div>
              ) : entry.kind === "image" ? (
                <img
                  src={entry.src}
                  alt={entry.title}
                  className="aspect-video w-full bg-[#fbf3ef] object-contain"
                />
              ) : (
                <video
                  src={entry.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full bg-black object-contain"
                >
                  브라우저에서 동영상 재생을 지원하지 않습니다.
                </video>
              )}
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#3f3432]">{entry.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#746360]">{entry.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Applications({ item }) {
  if (!item.applications?.length) return null;
  return (
      <section className="bg-[#fbf3ef] py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d88986]">
            Applications
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#3f3432]">
            적용 분야
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {(item.applications || []).map((application, index) => (
  	   <div key={`application-${index}`} className="bg-white p-6 text-lg font-bold shadow-sm">
    	   {application}
  	   </div>
	   ))}
          
          </div>
        </div>
      </section>
  );
}

function GeneralDetailPage({ item }) {
  const hasTechnicalSpecs = Boolean(item.specGroups?.length);
  const isBoard04 = item.num === "BOARD 04";
  const hasSpecs = hasTechnicalSpecs || isBoard04;

  return (
    <>
      <DetailHero item={item} />
      {(item.features?.length > 0 || hasSpecs) && (
        <section className="py-16 md:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-8 lg:grid-cols-2 lg:px-12">
            {item.features?.length > 0 && <Features item={item} />}
            {hasSpecs && (
              <div className="min-w-0 lg:col-span-2">
                <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d88986]">
                  {isBoard04 ? "B2B Development Scope" : "Technical Specifications"}
                </p>
                <h2 className="mt-3 text-3xl font-extrabold text-[#3f3432]">
                  {isBoard04 ? "B2B 개발 범위 요약 표" : "기술 사양"}
                </h2>
                {isBoard04 ? <Board04Scope item={item} /> : <TechnicalSpecifications item={item} />}
              </div>
            )}
          </div>
        </section>
      )}

      {/* BOARD 01~03은 기술 사양 바로 아래에 미디어 영역을 추가합니다. */}
      {!isBoard04 && <TestMedia media={item.media} />}
      <Applications item={item} />
      {/* BOARD 04는 기존 영상 위치, 파일명 및 구성을 그대로 유지합니다. */}
      {isBoard04 && <TestMedia media={item.media} board04 />}

      {hasTechnicalSpecs && (
          <footer className="flex flex-col justify-between gap-3 border-t border-[#eadbd7] bg-[#fbf3ef] px-6 py-5 text-xs text-[#8d7773] md:flex-row md:px-9">
            <span>© BMP TECH. All rights reserved.</span>
            <span>BMP TECH · RF Control & Embedded Hardware Solution</span>
          </footer>
      )}
    </>
  );
}

export default function DetailPage({ item, backHref = "/#products" }) {
  return (
    <main className="min-h-screen bg-white text-[#5b4a47]">
      <header className="sticky top-0 z-50 border-b border-[#eadbd7] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 md:px-8 lg:h-24 lg:px-12">
          <a href="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="BMP TECH Logo" className="h-12 w-auto md:h-16" />
            <span className="font-bold">BMP TECH</span>
          </a>

          <a
            href={backHref}
            className="border border-[#d88986] px-4 py-2.5 text-xs font-bold text-[#d88986] transition hover:bg-[#d88986] hover:text-white md:px-5 md:py-3 md:text-sm"
          >
            목록으로 돌아가기
          </a>
        </div>
      </header>

      <GeneralDetailPage item={item} />
    </main>
  );
}
