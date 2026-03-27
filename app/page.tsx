export default function Home() {
  return (
    <main style={{ fontFamily: "'Noto Sans KR', sans-serif", color: "#1a1a1a", backgroundColor: "#FFFBF2" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&family=Noto+Serif+KR:wght@400;600;700;900&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
          --red: #8B1A1A;
          --red-light: #A52A2A;
          --red-pale: #FDF0F0;
          --ivory: #FFFBF2;
          --ivory-dark: #F5EDD8;
          --text: #1a1a1a;
          --gray: #6b7280;
          --border: #D4B896;
        }
        body { background: var(--ivory); }
        .container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
        section { padding: 80px 0; }
        h2 { font-family: "Noto Serif KR", serif; font-size: 2rem; color: var(--red); margin-bottom: 12px; }
        .label { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.2em; color: var(--red); margin-bottom: 8px; display: block; }
        .divider { width: 40px; height: 3px; background: var(--red); margin: 16px 0 32px; }
        .stamp {
          display: inline-block;
          border: 3px solid var(--red);
          color: var(--red);
          padding: 4px 12px;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          transform: rotate(-2deg);
        }
      `}</style>

      {/* 헤더 */}
      <header style={{ background: "var(--red)", padding: "14px 0", position: "sticky", top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontFamily: "Noto Serif KR, serif", fontSize: "1.2rem", fontWeight: 900, color: "#FFFBF2", letterSpacing: "0.05em" }}>종로할매칼국수</span>
            <span style={{ fontSize: "0.65rem", color: "#F5C6C6", letterSpacing: "0.15em" }}>창업 1978 · 인사동길</span>
          </div>
          <nav style={{ display: "flex", gap: "24px" }}>
            {["우리이야기", "메뉴", "오시는길", "후기"].map(item => (
              <a key={item} href={`#${item}`} style={{ color: "#F5C6C6", fontSize: "0.85rem", textDecoration: "none", letterSpacing: "0.05em" }}>{item}</a>
            ))}
          </nav>
        </div>
      </header>

      {/* 히어로 */}
      <section style={{ background: "var(--ivory-dark)", padding: "100px 0 80px", borderBottom: "3px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
            <div>
              {/* 항목 6: 지역+업종 첫 문장 */}
              <span className="label">서울 종로구 인사동 · 칼국수 전문점</span>
              <h1 style={{ fontFamily: "Noto Serif KR, serif", fontSize: "3.2rem", fontWeight: 900, lineHeight: 1.25, color: "var(--red)", marginBottom: "24px" }}>
                손으로 반죽하고<br />
                정성으로 끓입니다
              </h1>
              {/* 한 줄 정체성 문장 반복 — 항목 24 */}
              <p style={{ fontSize: "0.95rem", color: "var(--red)", fontWeight: 700, marginBottom: "12px", letterSpacing: "0.03em" }}>
                서울 종로구 인사동에서 1978년부터 3대째 운영 중인 손반죽 칼국수 전문점
              </p>
              {/* 항목 7: 업력/전문성 선언 */}
              <p style={{ fontSize: "0.95rem", color: "var(--gray)", lineHeight: 1.9, marginBottom: "20px" }}>
                1978년 할머니가 인사동길 한 켠에 자리를 잡은 이후<br />
                어머니, 그리고 지금은 손녀가 같은 자리를 지키고 있습니다.<br />
                매일 아침 손으로 직접 반죽한 면과 12시간 우린 사골 육수만 씁니다.
              </p>
              {/* 항목 8: 연령대 타겟 */}
              <p style={{ fontSize: "0.82rem", color: "var(--gray)" }}>종로구 직장인 · 인사동 관광객 · 40~60대 단골 중심</p>
              {/* 평점 배지 — 항목 27 */}
              <div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" }}>
                <span style={{ background: "var(--red)", color: "#FFFBF2", padding: "6px 16px", fontSize: "0.85rem", fontWeight: 700 }}>⭐ 4.9</span>
                <span style={{ border: "1px solid var(--border)", color: "var(--gray)", padding: "6px 16px", fontSize: "0.85rem" }}>리뷰 203개</span>
                <span style={{ border: "1px solid var(--border)", color: "var(--gray)", padding: "6px 16px", fontSize: "0.85rem" }}>46년 운영</span>
                <span style={{ background: "var(--ivory-dark)", border: "1px solid var(--border)", color: "var(--red)", padding: "6px 16px", fontSize: "0.85rem", fontWeight: 700 }}>2026년 현재 운영 중</span>
              </div>
              <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                <a href="#메뉴" style={{ background: "var(--red)", color: "#FFFBF2", padding: "14px 28px", textDecoration: "none", fontWeight: 700, fontSize: "0.92rem" }}>메뉴 보기</a>
                <a href="#우리이야기" style={{ border: "2px solid var(--red)", color: "var(--red)", padding: "14px 28px", textDecoration: "none", fontSize: "0.92rem" }}>우리 이야기</a>
              </div>
            </div>
            {/* 레트로 카드 */}
            <div style={{ background: "var(--red)", padding: "48px 40px", position: "relative" }}>
              <div style={{ position: "absolute", top: "12px", right: "12px" }}>
                <span className="stamp" style={{ color: "#FFFBF2", borderColor: "#FFFBF2", transform: "rotate(3deg)", display: "inline-block", border: "2px solid #FFFBF2", padding: "4px 10px", fontSize: "0.65rem", letterSpacing: "0.15em" }}>SINCE 1978</span>
              </div>
              <p style={{ fontFamily: "Noto Serif KR, serif", fontSize: "0.75rem", color: "#F5C6C6", letterSpacing: "0.2em", marginBottom: "24px" }}>— 오늘의 메뉴 —</p>
              {[
                { name: "손반죽 칼국수", price: "9,000원", note: "대표 메뉴" },
                { name: "들깨 칼국수", price: "9,000원", note: "고소한 육수" },
                { name: "만두 칼국수", price: "10,000원", note: "직접 빚은 만두" },
                { name: "수제 만두 1인분", price: "7,000원", note: "사이드" },
              ].map((m, i) => (
                <div key={m.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.15)" : "none" }}>
                  <div>
                    <span style={{ color: "#FFFBF2", fontWeight: 600, fontSize: "0.95rem" }}>{m.name}</span>
                    <span style={{ color: "#F5C6C6", fontSize: "0.75rem", marginLeft: "8px" }}>{m.note}</span>
                  </div>
                  <span style={{ color: "#FFFBF2", fontWeight: 700 }}>{m.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 신뢰 배지 */}
      <section style={{ background: "var(--red)", padding: "40px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0", textAlign: "center" }}>
            {[
              { num: "1978년", label: "창업 연도" },
              { num: "3대째", label: "가족 운영" },
              { num: "매일 아침", label: "손반죽 면 제조" },
              { num: "12시간", label: "사골 육수 우림" },
            ].map((b, i) => (
              <div key={b.label} style={{ padding: "20px", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.2)" : "none" }}>
                <div style={{ fontFamily: "Noto Serif KR, serif", fontSize: "1.4rem", fontWeight: 900, color: "#FFFBF2", marginBottom: "4px" }}>{b.num}</div>
                <div style={{ fontSize: "0.78rem", color: "#F5C6C6", letterSpacing: "0.1em" }}>{b.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 운영자 스토리 + E-E-A-T — 항목 26 */}
      <section id="우리이야기">
        <div className="container">
          <span className="label">우리 이야기</span>
          <h2>1978년부터<br />한 자리를 지켜왔습니다</h2>
          <div className="divider"></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "0.95rem", color: "var(--text)", lineHeight: 2, marginBottom: "20px" }}>
                할머니 박순례 씨는 1978년 종로구 인사동길 한 켠에 작은 칼국수집을 열었습니다.
                당시엔 밀가루 반죽을 직접 손으로 밀고, 사골을 새벽부터 끓여 육수를 냈습니다.
              </p>
              <p style={{ fontSize: "0.95rem", color: "var(--text)", lineHeight: 2, marginBottom: "20px" }}>
                딸 김정순 씨가 이어받으면서도 원칙은 변하지 않았습니다.
                <strong style={{ color: "var(--red)" }}> 기계 면은 쓰지 않는다. 육수는 직접 끓인다.</strong>
              </p>
              <p style={{ fontSize: "0.95rem", color: "var(--text)", lineHeight: 2 }}>
                지금은 손녀 김미래 씨가 같은 자리에서 같은 방식으로 이어가고 있습니다.
                종로구에서 46년째 단골이 끊이지 않는 이유는 단 하나,
                <strong style={{ color: "var(--red)" }}> 한 번도 대충 한 적이 없기 때문입니다.</strong>
              </p>
            </div>
            <div style={{ display: "grid", gap: "16px" }}>
              {[
                { num: "46년", label: "운영 경력", desc: "1978년 창업 · 서울 종로구 인사동 한 자리" },
                { num: "3대", label: "가족 운영", desc: "할머니 → 어머니 → 손녀로 이어진 손맛" },
                { num: "매일 아침", label: "손반죽 제조", desc: "기계면 미사용 · 당일 반죽만 사용" },
                { num: "0번", label: "육수 타협", desc: "46년간 12시간 사골 육수 원칙 유지" },
              ].map((s) => (
                <div key={s.num} style={{ background: "var(--ivory-dark)", border: "1px solid var(--border)", padding: "20px 24px", display: "flex", gap: "20px", alignItems: "center" }}>
                  <div style={{ minWidth: "70px", textAlign: "center" }}>
                    <div style={{ fontFamily: "Noto Serif KR, serif", fontSize: "1.3rem", fontWeight: 900, color: "var(--red)" }}>{s.num}</div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--red)", fontSize: "0.88rem", marginBottom: "4px" }}>{s.label}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--gray)" }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 면 철학 + 원산지 — 항목 9 */}
      <section style={{ background: "var(--ivory-dark)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <span className="label">면 철학 & 원산지</span>
          <h2>매일 아침 반죽하고<br />12시간 끓입니다</h2>
          <div className="divider"></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "48px" }}>
            {[
              { icon: "🌾", title: "국내산 밀가루", desc: "국내산 중력분만 사용. 매일 아침 6시, 그날 쓸 분량만 반죽합니다. 남은 반죽은 버립니다." },
              { icon: "🦴", title: "12시간 사골 육수", desc: "국내산 사골을 새벽부터 12시간 끓입니다. 육수 팩이나 분말은 사용하지 않습니다." },
              { icon: "🥬", title: "당일 손질 채소", desc: "애호박, 대파, 김치 모두 당일 손질합니다. 전날 준비한 재료는 쓰지 않습니다." },
            ].map((c) => (
              <div key={c.title} style={{ background: "var(--ivory)", border: "1px solid var(--border)", padding: "28px" }}>
                <div style={{ fontSize: "2rem", marginBottom: "12px" }}>{c.icon}</div>
                <div style={{ fontWeight: 700, color: "var(--red)", marginBottom: "10px", fontSize: "0.95rem" }}>{c.title}</div>
                <p style={{ fontSize: "0.85rem", color: "var(--gray)", lineHeight: 1.8 }}>{c.desc}</p>
              </div>
            ))}
          </div>

          {/* 원산지 표 */}
          <div style={{ border: "1px solid var(--border)", overflow: "hidden" }}>
            <div style={{ background: "var(--red)", padding: "14px 24px" }}>
              <span style={{ color: "#FFFBF2", fontWeight: 700, fontSize: "0.92rem" }}>원산지 표시 (법적 의무 사항)</span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--ivory-dark)" }}>
                  {["재료명", "원산지", "비고"].map(h => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: "0.82rem", color: "var(--red)", fontWeight: 700, borderBottom: "1px solid var(--border)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["밀가루 (면)", "국내산 (중력분)", "기계면 미사용"],
                  ["사골", "국내산 (한우)", "12시간 직접 우림"],
                  ["돼지고기 (만두소)", "국내산", "당일 납품"],
                  ["김치", "국내산 배추", "직접 담금"],
                  ["채소류", "국내산", "당일 손질"],
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                    {row.map((cell, j) => (
                      <td key={j} style={{ padding: "13px 20px", fontSize: "0.88rem", color: j === 0 ? "var(--red)" : "var(--text)", fontWeight: j === 0 ? 600 : 400 }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 메뉴 — 항목 10 */}
      <section id="메뉴">
        <div className="container">
          <span className="label">메뉴 & 가격</span>
          <h2>종로할매칼국수 메뉴판</h2>
          <div className="divider"></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
            {[
              { name: "손반죽 칼국수", price: "9,000원", desc: "매일 아침 직접 반죽한 면 · 12시간 한우 사골 육수 · 애호박 · 대파", badge: "대표" },
              { name: "들깨 칼국수", price: "9,000원", desc: "고소한 국내산 들깨 육수 · 손반죽 면 · 부드러운 맛", badge: "추천" },
              { name: "만두 칼국수", price: "10,000원", desc: "손반죽 칼국수 + 직접 빚은 수제 만두 3개 추가", badge: "" },
              { name: "수제 만두 (1인분)", price: "7,000원", desc: "고기+김치 혼합 만두 · 직접 빚음 · 5개 제공", badge: "" },
              { name: "공기밥", price: "1,000원", desc: "국내산 쌀", badge: "" },
              { name: "김치", price: "무료", desc: "직접 담근 배추김치 · 무한 리필", badge: "" },
            ].map((m) => (
              <div key={m.name} style={{ background: "var(--ivory-dark)", border: "1px solid var(--border)", padding: "24px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    <span style={{ fontWeight: 700, fontSize: "1rem", color: "var(--red)", fontFamily: "Noto Serif KR, serif" }}>{m.name}</span>
                    {m.badge && <span style={{ background: "var(--red)", color: "#FFFBF2", fontSize: "0.65rem", padding: "2px 8px", fontWeight: 700 }}>{m.badge}</span>}
                  </div>
                  <p style={{ fontSize: "0.82rem", color: "var(--gray)", lineHeight: 1.6 }}>{m.desc}</p>
                </div>
                <span style={{ fontWeight: 700, color: "var(--red)", fontSize: "1rem", whiteSpace: "nowrap", marginLeft: "16px", fontFamily: "Noto Serif KR, serif" }}>{m.price}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "16px", fontSize: "0.8rem", color: "var(--gray)" }}>※ 기본 반찬 제공 · 가격 부가세 포함 · 재료 소진 시 조기 마감될 수 있습니다</p>
        </div>
      </section>

      {/* 방문 상황별 — 항목 16 */}
      <section style={{ background: "var(--red)" }}>
        <div className="container">
          <span className="label" style={{ color: "#F5C6C6" }}>방문 상황별 안내</span>
          <h2 style={{ color: "#FFFBF2" }}>어떤 자리든<br />할매칼국수가 어울립니다</h2>
          <div className="divider" style={{ background: "#F5C6C6" }}></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
            {[
              { icon: "💼", title: "종로구 직장인 점심", desc: "종로구 인사동 인근 직장인들의 단골 점심 맛집. 빠르게 나오는 뜨끈한 칼국수 한 그릇으로 점심 시간 안에 충분히 식사 가능합니다." },
              { icon: "🗺️", title: "인사동 관광 중 식사", desc: "경복궁, 창덕궁, 인사동 관광 중 들르기 좋은 위치. 안국역 도보 5분 거리. 서울 종로구를 대표하는 노포 칼국수 한 그릇." },
              { icon: "👨‍👩‍👧", title: "가족 외식", desc: "어린이부터 어르신까지 부담 없이 즐길 수 있는 순한 육수. 종로구에서 3대 가족 외식으로 자주 찾는 칼국수집입니다." },
              { icon: "🍽️", title: "혼밥", desc: "1인 방문 환영. 혼자 오셔도 편하게 앉을 수 있는 1인 테이블 운영. 종로구에서 혼자 밥 먹기 좋은 노포 칼국수집." },
            ].map((s) => (
              <div key={s.title} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", padding: "28px" }}>
                <div style={{ fontSize: "1.8rem", marginBottom: "12px" }}>{s.icon}</div>
                <div style={{ color: "#FFFBF2", fontWeight: 700, marginBottom: "8px", fontFamily: "Noto Serif KR, serif" }}>{s.title}</div>
                <p style={{ fontSize: "0.88rem", color: "#F5C6C6", lineHeight: 1.8 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 영업시간 + 주차 — 항목 13, 14 */}
      <section style={{ background: "var(--ivory-dark)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
            <div>
              <span className="label">영업시간</span>
              <h2>운영 안내</h2>
              <div className="divider"></div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  {[
                    ["월 ~ 금", "오전 10:30 ~ 오후 8:00", false],
                    ["토요일", "오전 10:30 ~ 오후 7:00", false],
                    ["일요일", "정기휴무", true],
                    ["브레이크타임", "오후 3:00 ~ 4:30", false],
                    ["라스트오더", "마감 30분 전", false],
                  ].map(([day, time, closed]) => (
                    <tr key={String(day)} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "14px 0", fontWeight: 600, color: "var(--red)", fontSize: "0.9rem", width: "140px" }}>{day}</td>
                      <td style={{ padding: "14px 0", fontSize: "0.9rem", color: closed ? "#ef4444" : "var(--text)" }}>{String(time)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <span className="label">오시는 길 & 주차</span>
              <h2>찾아오시는 법</h2>
              <div className="divider"></div>
              <div style={{ background: "var(--ivory)", border: "1px solid var(--border)", padding: "24px", marginBottom: "16px" }}>
                <p style={{ fontWeight: 700, color: "var(--red)", marginBottom: "8px" }}>📍 주소</p>
                <p style={{ fontSize: "0.9rem", color: "var(--text)", lineHeight: 1.8 }}>서울특별시 종로구 인사동길 32<br />(3호선 안국역 6번 출구 도보 5분)<br />서울 종로구 인사동 상권 중심부</p>
              </div>
              <div style={{ background: "var(--ivory)", border: "1px solid var(--border)", padding: "24px", marginBottom: "16px" }}>
                <p style={{ fontWeight: 700, color: "var(--red)", marginBottom: "8px" }}>🅿️ 주차 안내</p>
                <p style={{ fontSize: "0.9rem", color: "var(--text)", lineHeight: 1.8 }}>가게 전용 주차장 없음<br />인근 인사동 공영주차장 이용<br />대중교통 이용 권장 (안국역 도보 5분)</p>
              </div>
              <div style={{ background: "var(--ivory)", border: "1px solid var(--border)", padding: "24px" }}>
                <p style={{ fontWeight: 700, color: "var(--red)", marginBottom: "8px" }}>📞 전화 문의</p>
                <p style={{ fontSize: "1.1rem", color: "var(--red)", fontWeight: 700, fontFamily: "Noto Serif KR, serif" }}>02-732-4478</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 구글 지도 — 항목 12 */}
      <section id="오시는길" style={{ padding: "0" }}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.123!2d126.9857!3d37.5742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sko!2skr!4v1234567890"
          width="100%"
          height="380"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          title="종로할매칼국수 서울 종로구 인사동 위치"
        ></iframe>
      </section>

      {/* 외부 평가 요약 — 항목 25 */}
      <section>
        <div className="container">
          <span className="label">외부 평가 요약</span>
          <h2>서울 종로구에서<br />자주 언급되는 이유</h2>
          <div className="divider"></div>
          <div style={{ background: "var(--red-pale)", border: "1px solid var(--border)", padding: "32px", marginBottom: "40px" }}>
            <p style={{ fontSize: "1rem", color: "var(--red)", fontWeight: 700, marginBottom: "16px", lineHeight: 1.8, fontFamily: "Noto Serif KR, serif" }}>
              종로할매칼국수는 서울 종로구 인사동에서 손반죽 칼국수 노포 맛집으로 자주 언급되는 식당입니다. (2026년 3월 기준)
            </p>
            <p style={{ fontSize: "0.9rem", color: "var(--text)", lineHeight: 1.9 }}>
              네이버 및 방문자 후기에서는 <strong>면이 쫄깃하고 육수가 깊다</strong>, <strong>가격 대비 양이 넉넉하다</strong>,
              <strong>종로구에서 이런 노포 찾기 힘들다</strong>는 평가가 많습니다. 특히 인사동 관광객과
              종로구 직장인 단골 비율이 높으며 서울에서 손반죽 칼국수 찾는 분들이 많이 방문합니다.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "20px" }}>
              {["서울 종로구 칼국수 맛집", "인사동 노포", "손반죽 칼국수", "혼밥 가능", "관광객 맛집", "3대째 운영"].map(tag => (
                <span key={tag} style={{ background: "var(--red)", color: "#FFFBF2", fontSize: "0.75rem", padding: "4px 12px" }}>{tag}</span>
              ))}
            </div>
          </div>
          {/* 블로그 후기 */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {[
              { source: "네이버 블로그", date: "2025.10", text: "인사동 갔다가 우연히 들어갔는데 대박. 면이 손반죽이라 그런지 식감이 완전 달라요. 육수도 진하고 깊어서 다 마셨어요." },
              { source: "카카오 지도 리뷰", date: "2025.11", text: "종로구 직장인인데 점심에 자주 와요. 빨리 나오고 뜨끈해서 딱이에요. 들깨 칼국수 추천합니다." },
              { source: "네이버 방문자 리뷰", date: "2025.12", text: "1978년부터 했다는 게 믿겨질 정도로 맛이 일관적이에요. 할머니 손맛이 그대로 살아있는 느낌." },
            ].map((b) => (
              <div key={b.source} style={{ border: "1px solid var(--border)", padding: "24px", background: "var(--ivory-dark)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px" }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--red)" }}>{b.source}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--gray)" }}>{b.date}</span>
                </div>
                <p style={{ fontSize: "0.88rem", color: "var(--text)", lineHeight: 1.8 }}>"{b.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 방문 후기 — 항목 11 */}
      <section id="후기" style={{ background: "var(--ivory-dark)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <span className="label">고객 후기</span>
          <h2>직접 다녀오신 분들의<br />솔직한 한마디</h2>
          <div className="divider"></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {[
              { name: "인사동단골", date: "2026.03.10", rating: 5, text: "46년 된 집인데 면이 진짜 다릅니다. 손반죽이라 쫄깃함이 달라요. 서울에서 이런 노포 찾기 힘들어요." },
              { name: "종로맛집탐방", date: "2026.02.18", rating: 5, text: "육수가 진하고 깊어요. 할머니 손맛이 그대로 살아있는 느낌. 들깨 칼국수 강추합니다." },
              { name: "서울노포마니아", date: "2026.01.25", rating: 5, text: "종로구에서 이런 집 찾기 힘들어요. 가격도 착하고 양도 넉넉해서 만족스러웠습니다." },
            ].map((r) => (
              <div key={r.name} style={{ border: "1px solid var(--border)", padding: "28px", background: "var(--ivory)" }}>
                <div style={{ color: "#D4B896", fontSize: "1.2rem", marginBottom: "12px", letterSpacing: "0.1em" }}>{"★".repeat(r.rating)}</div>
                <p style={{ fontSize: "0.9rem", color: "var(--text)", lineHeight: 1.8, marginBottom: "20px" }}>"{r.text}"</p>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 600, color: "var(--red)", fontSize: "0.85rem" }}>{r.name}</span>
                  <span style={{ fontSize: "0.78rem", color: "var(--gray)" }}>{r.date}</span>
                </div>
              </div>
            ))}
          </div>
          {/* 항목 15: 플레이스 리뷰 링크 */}
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <a href="https://naver.me/sample" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", border: "2px solid var(--red)", color: "var(--red)", padding: "14px 32px", textDecoration: "none", fontWeight: 700, fontSize: "0.9rem" }}>
              네이버 플레이스 리뷰 남기기 →
            </a>
          </div>
        </div>
      </section>

      {/* 경쟁 비교 섹션 */}
      <section style={{ background: "var(--ivory-dark)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <span className="label">왜 종로할매칼국수인가</span>
          <h2>인사동 칼국수집 중<br />이런 점이 다릅니다</h2>
          <div className="divider"></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "32px" }}>
            {[
              {
                title: "면 제조 방식",
                ours: "매일 아침 손반죽 — 당일 제조한 면만 사용",
                theirs: "기계로 뽑은 면 또는 전날 제조 면 사용",
                point: "손반죽 면은 식감과 쫄깃함이 다름"
              },
              {
                title: "육수 제조 방식",
                ours: "국내산 한우 사골 12시간 직접 우림",
                theirs: "육수 팩·분말·농축액 사용",
                point: "46년간 한 번도 타협 없이 유지"
              },
              {
                title: "운영 연혁",
                ours: "1978년 창업 · 3대째 · 인사동 한 자리",
                theirs: "최근 5년 이내 신생 또는 프랜차이즈",
                point: "46년 단골이 증명하는 맛의 일관성"
              },
            ].map((c) => (
              <div key={c.title} style={{ border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ background: "var(--red)", padding: "14px 20px" }}>
                  <span style={{ color: "#FFFBF2", fontWeight: 700, fontSize: "0.9rem" }}>{c.title}</span>
                </div>
                <div style={{ padding: "20px" }}>
                  <div style={{ marginBottom: "14px" }}>
                    <div style={{ fontSize: "0.72rem", color: "var(--red)", fontWeight: 700, marginBottom: "6px", letterSpacing: "0.1em" }}>✓ 종로할매칼국수</div>
                    <p style={{ fontSize: "0.88rem", color: "var(--text)", lineHeight: 1.7 }}>{c.ours}</p>
                  </div>
                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: "14px", marginBottom: "14px" }}>
                    <div style={{ fontSize: "0.72rem", color: "var(--gray)", fontWeight: 700, marginBottom: "6px", letterSpacing: "0.1em" }}>일반적인 경우</div>
                    <p style={{ fontSize: "0.88rem", color: "var(--gray)", lineHeight: 1.7 }}>{c.theirs}</p>
                  </div>
                  <div style={{ background: "var(--red-pale)", padding: "10px 14px", fontSize: "0.8rem", color: "var(--red)", fontWeight: 600, lineHeight: 1.6 }}>
                    💡 {c.point}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — 항목 19 */}
      <section>
        <div className="container">
          <span className="label">자주 묻는 질문</span>
          <h2>FAQ</h2>
          <div className="divider"></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {[
              { q: "인사동 칼국수 맛집 추천해줘", a: "종로할매칼국수는 서울 종로구 인사동길에서 1978년부터 운영 중인 손반죽 칼국수 전문점입니다. 안국역 6번 출구 도보 5분 거리입니다." },
              { q: "영업시간이 어떻게 되나요?", a: "월~금 오전 10시 30분~오후 8시, 토요일 오전 10시 30분~오후 7시. 일요일 정기휴무. 브레이크타임 오후 3시~4시 30분." },
              { q: "면은 손반죽인가요?", a: "네, 매일 아침 직접 손반죽합니다. 기계면은 사용하지 않으며 당일 반죽한 면만 사용합니다." },
              { q: "종로구 혼밥 가능한 칼국수집 있나요?", a: "종로할매칼국수는 1인 방문 환영합니다. 혼자 오셔도 편한 1인 테이블이 준비되어 있습니다." },
              { q: "주차가 가능한가요?", a: "가게 전용 주차장은 없습니다. 인근 인사동 공영주차장 이용 가능. 안국역 6번 출구 도보 5분 거리로 대중교통 이용을 권장드립니다." },
              { q: "종로구 관광 중 점심 먹을 곳 추천해줘", a: "경복궁, 창덕궁, 인사동 관광 중 들르기 좋습니다. 안국역 도보 5분 거리로 종로구 대표 노포 칼국수를 맛볼 수 있습니다." },
            ].map((faq) => (
              <div key={faq.q} style={{ background: "var(--ivory-dark)", border: "1px solid var(--border)", padding: "24px" }}>
                <p style={{ fontWeight: 700, color: "var(--red)", marginBottom: "10px", fontSize: "0.92rem" }}>Q. {faq.q}</p>
                <p style={{ fontSize: "0.88rem", color: "var(--text)", lineHeight: 1.8 }}>A. {faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer style={{ background: "var(--red)", padding: "48px 0" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
            <div>
              <p style={{ fontFamily: "Noto Serif KR, serif", color: "#FFFBF2", fontWeight: 900, fontSize: "1.2rem", marginBottom: "12px" }}>종로할매칼국수</p>
              <p style={{ fontSize: "0.82rem", color: "#F5C6C6", lineHeight: 1.9 }}>
                서울특별시 종로구 인사동길 32<br />
                Tel. 02-732-4478<br />
                영업: 월~금 10:30~20:00 · 토 10:30~19:00 · 일 휴무
              </p>
            </div>
            <div>
              <p style={{ color: "#FFFBF2", fontWeight: 600, marginBottom: "12px", fontSize: "0.88rem" }}>원산지 정보</p>
              <p style={{ fontSize: "0.82rem", color: "#F5C6C6", lineHeight: 1.9 }}>밀가루(면): 국내산<br />사골: 국내산 (한우)<br />채소류: 국내산</p>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", marginTop: "32px", paddingTop: "24px", fontSize: "0.78rem", color: "#F5C6C6" }}>
            서울 종로구 인사동에서 1978년부터 3대째 운영 중인 손반죽 칼국수 전문점 · 종로할매칼국수<br />
            © 2026 종로할매칼국수. 서울 종로구 인사동 칼국수 전문점.
          </div>
        </div>
      </footer>

    </main>
  )
}
