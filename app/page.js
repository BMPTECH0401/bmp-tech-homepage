"use client";

import { useState } from "react";
import { FaUser, FaPhoneAlt, FaEnvelope, FaRegEdit } from "react-icons/fa";

import { commercialProducts, pcbBoards } from "./catalog";

const commercialCards = Object.entries(commercialProducts).map(([slug, item]) => ({
  ...item,
  link: `/products/${slug}`,
}));

const boardCards = Object.entries(pcbBoards).map(([slug, item]) => ({
  ...item,
  link: `/boards/${slug}`,
}));

const strengths = [
  "고주파 RF PCB 설계 및 제작 대응",
  "회로·제어·제품화 통합 개발",
  "의료·뷰티 디바이스 개발 기반",
  "시제품부터 양산 검토까지 연계 지원!",
];

function ProductCard({ item }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_45px_rgba(120,80,80,0.12)] transition duration-300 hover:-translate-y-2">
      <div className="h-56 shrink-0 overflow-hidden bg-[#fbf3ef]">
        <img src={item.image} alt={item.title} className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col items-start p-7">
        <div className="text-xs font-bold tracking-[0.18em] text-[#caa6a3]">{item.num}</div>
        <h3 className="mt-3 break-words text-2xl font-bold text-[#333333]">{item.title}</h3>
        {item.sub && <p className="mt-2 font-semibold text-[#d88986]">{item.sub}</p>}
        {item.cardDescription && <p className="mt-4 text-sm leading-7 text-[#6d5b57]">{item.cardDescription}</p>}
        <div className="flex-1" />
        <a href={item.link} className="mt-6 inline-flex border border-[#d88986] px-5 py-3 text-sm font-bold text-[#d88986] transition hover:bg-[#d88986] hover:text-white">
          자세히보기 →
        </a>
      </div>
    </article>
  );
}

export default function CompanyHomepage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  const handleSubmit = async (e) => {
  e.preventDefault();

  const f = e.currentTarget;

  const formData = {
    name: f.name.value,
    email: f.email.value,
    phone: f.phone.value,
    message: f.message.value,
  };

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await res.json();

    if (res.ok) {
      alert("문의가 성공적으로 전달되었습니다.");
      f.reset();
    } else {
      alert(result.message || "메일 전송에 실패했습니다.");
    }
  } catch (err) {
    console.error(err);
    alert("메일 전송 중 오류가 발생했습니다.");
  }
};

  return (
    <div className="bg-white text-[#5b4a47]">
      <header className="fixed top-0 z-50 w-full bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 md:px-8 lg:h-24 lg:px-12">
          <a href="#home" onClick={closeMobile} className="flex items-center gap-3">
            <img src="/logo.png" alt="BMP TECH Logo" className="h-12 w-auto md:h-16 lg:h-20" />
            <span className="text-sm font-bold md:text-base">BMP TECH</span>
          </a>
          <nav className="hidden h-24 items-center gap-10 text-base font-bold lg:flex">
            <div className="group relative flex h-24 items-center">
  <a href="/about" className="hover:text-[#d88986]">
    회사소개
  </a>

  <div className="absolute left-0 top-full hidden min-w-[180px] rounded-md bg-white shadow-xl group-hover:block">
    <a
      href="/about"
      className="block px-5 py-3 text-sm hover:bg-[#fbf3ef]"
    >
      회사개요
    </a>

    <a
      href="#rnd"
      className="block px-5 py-3 text-sm hover:bg-[#fbf3ef]"
    >
      R&D 역량
    </a>
  </div>
</div>
            <div className="group relative flex h-24 items-center"><a href="#products" className="hover:text-[#d88986]">제품소개</a><div className="absolute left-0 top-full hidden min-w-[210px] rounded-md bg-white shadow-xl group-hover:block"><a href="#commercial-products" className="block px-5 py-3 text-sm hover:bg-[#fbf3ef]">Full stack 플랫폼</a><a href="#pcb-solutions" className="block px-5 py-3 text-sm hover:bg-[#fbf3ef]">개발 보드 · 플랫폼</a></div></div>
            <a href="#contact" className="hover:text-[#d88986]">고객지원</a>
            <a href="#rnd" className="hover:text-[#d88986]">R&D</a>
          </nav>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-md border border-[#d88986]/50 px-4 py-2 text-sm font-bold text-[#d88986] lg:hidden">MENU</button>
        </div>
        {mobileOpen && <div className="bg-white px-5 py-5 shadow-xl lg:hidden">{[["HOME", "#home"], ["회사소개", "#about"], ["Full stack 플랫폼", "#commercial-products"], ["개발 보드 · 플랫폼", "#pcb-solutions"], ["R&D", "#rnd"], ["고객지원", "#contact"]].map(([name, link]) => <a key={name} href={link} onClick={closeMobile} className="block py-3 text-sm font-bold">{name}</a>)}</div>}
      </header>

      <section id="home" className="relative min-h-screen overflow-hidden bg-[#fff0e9] pt-20 lg:pt-24">
        <img src="/beauty-hero.png" alt="Beauty Tech Main Visual" className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-center" />
        <div className="absolute inset-0 bg-[#fff0e9]/70 md:bg-[linear-gradient(90deg,rgba(255,242,238,0.75)_0%,rgba(255,232,227,0.45)_45%,rgba(255,255,255,0.05)_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-[1500px] items-center px-6 py-12 md:px-8 lg:min-h-[calc(100vh-96px)] lg:px-12">
          <div className="max-w-3xl"><h1 className="font-[var(--font-poppins)] text-5xl font-extrabold leading-tight tracking-tight text-[#9b6a65] md:text-6xl lg:text-7xl xl:text-8xl">Make Beauty,<br />Make Pretty</h1><p className="mt-6 text-xl font-bold text-[#9b6a65] md:text-2xl">고주파 RF PCB 제작 및 개발 전문 기업</p><p className="mt-6 max-w-2xl text-base font-medium leading-8 text-[#6d5b57] md:text-lg md:leading-9">RF PCB 설계, RF 회로 개발, 제품화 지원까지 제품의 성능과 완성도를 높이는 엔지니어링 서비스를 제공합니다.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="\about" className="border border-[#d88986] px-6 py-3 text-center text-sm font-bold text-[#d88986] hover:bg-[#d88986] hover:text-white">ABOUT BMP TECH →</a><a href="#products" className="bg-[#d88986] px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#c87976]">PRODUCT VIEW</a></div></div>
        </div>
      </section>

      <section id="products" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1500px] px-5 md:px-8 lg:px-12">
          <div className="mb-16 text-center"><p className="text-lg font-bold text-[#d88986]">제품소개</p><h2 className="mt-3 text-4xl font-extrabold text-[#5b4a47] md:text-5xl">PRODUCT LINEUP</h2><p className="mx-auto mt-5 max-w-3xl leading-8 text-[#6d5b57]">비엠피테크의 Full stack 플랫폼과 회로 설계·제어·펌웨어를 통합 개발한 임베디드 플랫폼을 소개합니다.</p></div>

          <div id="commercial-products" className="scroll-mt-28">
            <div className="mb-8"><p className="text-sm font-bold tracking-[0.22em] text-[#d88986]">Full stack 플랫폼</p><h3 className="mt-3 text-3xl font-extrabold md:text-4xl">Full stack 플랫폼</h3><p className="mt-3 text-[#6d5b57]">비엠피테크의 통합 시스템 플랫폼입니다.</p></div>
            <div className="grid gap-7 md:grid-cols-2">{commercialCards.map((item) => <ProductCard key={item.num} item={item} />)}</div>
          </div>

          <div id="pcb-solutions" className="mt-24 scroll-mt-28 border-t border-[#eadbd7] pt-20">
            <div className="mb-8"><p className="text-sm font-bold uppercase tracking-[0.22em] text-[#d88986]">Embedded Boards & Platforms</p><h3 className="mt-3 text-3xl font-extrabold md:text-4xl">개발 보드 · 플랫폼</h3><p className="mt-3 text-[#6d5b57]">회로 설계부터 제어·펌웨어 구현까지 통합 개발한 임베디드 보드 및 플랫폼입니다.</p></div>
            <div className="grid gap-7 md:grid-cols-2">{boardCards.map((item) => <ProductCard key={item.num} item={item} />)}</div>
          </div>
        </div>
      </section>

      <section id="rnd" className="bg-[#fbf3ef] py-20 md:py-28"><div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:grid-cols-2 md:px-8 lg:px-12"><div><p className="text-sm font-bold uppercase tracking-[0.22em] text-[#d88986]">R&D Capability</p><h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">RF 회로와 PCB 구조를<br />함께 고려하는 개발</h2></div><div className="grid gap-5">{strengths.map((s, i) => <div key={s} className="border-l-4 border-[#d88986] bg-white p-6"><div className="text-sm font-bold text-[#d88986]">0{i + 1}</div><div className="mt-2 text-xl font-bold">{s}</div></div>)}</div></div></section>

      <section id="contact" className="bg-[#FFF0E4] py-20 md:py-28"><div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:px-8 lg:grid-cols-2 lg:px-12"><div><h2 className="text-4xl font-bold text-[#5B4A47] md:text-5xl">프로젝트 문의 및<br />기술 상담</h2><div className="mt-8 space-y-3 text-[#5B4A47]"><div>이메일 : bmp@bmpretty.com</div><div>전화 : 070-4027-3667</div><div>주소 : 대전광역시 대덕구 신일동로17번길 5 807호</div></div></div><form onSubmit={handleSubmit} className="bg-white p-6 shadow-xl md:p-8"><div className="flex items-center border-b border-gray-300 py-4"><FaUser className="mr-4 text-xl text-[#5B4A47]" /><input name="name" required className="w-full outline-none" placeholder="이름을 입력해주세요." /></div><div className="flex items-center border-b border-gray-300 py-4"><FaPhoneAlt className="mr-4 text-xl text-[#5B4A47]" /><input name="phone" className="w-full outline-none" placeholder="연락처를 입력해주세요." /></div><div className="flex items-center border-b border-gray-300 py-4"><FaEnvelope className="mr-4 text-xl text-[#5B4A47]" /><input name="email" required className="w-full outline-none" placeholder="이메일 주소를 입력해주세요." /></div><div className="mt-6 flex rounded-2xl border border-gray-300 p-5"><FaRegEdit className="mr-4 mt-1 text-2xl text-[#5B4A47]" /><textarea name="message" required rows={7} className="w-full resize-none outline-none" placeholder="문의 내용을 입력해주세요." /></div><button type="submit" className="mt-6 w-full bg-[#d88986] py-4 font-semibold text-white hover:bg-[#c87976]">SEND MESSAGE</button></form></div></section>

      <footer id="footer" className="border-t border-gray-200 bg-white"><div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-14 text-sm leading-7 text-[#555555] md:grid-cols-3 md:px-8 lg:px-12"><div><img src="/logo.png" alt="BMP TECH Logo" className="mb-5 h-14 w-auto" /><div className="text-lg font-bold text-[#333333]">(주)비엠피테크</div><div className="mt-2 text-[#888888]">High Frequency RF Engineering</div></div><div><div className="mb-5 text-base font-bold text-[#5B4A47]">COMPANY</div><div>(본사) 대전광역시 대덕구 신일동로17번길 5 807호</div><div>사업자등록번호 : 242-81-03731</div><div>대표자 : 김영식</div></div><div><div className="mb-5 text-base font-bold text-[#5B4A47]">CUSTOMER CENTER</div><div>전화 : 070-4027-3667</div><div>평일 09:00 ~ 18:00</div><div>이메일 : bmp@bmpretty.com</div></div></div></footer>

    </div>
  );
}
