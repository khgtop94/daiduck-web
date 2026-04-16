'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import styles from './home.module.css'

/* ── 서비스 아이콘 ── */
const IconPestControl = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2a4 4 0 0 1 4 4M8 6a4 4 0 0 1 4-4"/>
    <circle cx="12" cy="10" r="4"/>
    <path d="M4 10h4M16 10h4M6 16l2-2M18 16l-2-2M8 20l2-4M16 20l-2-4"/>
  </svg>
)
const IconCleaning = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3 21l9-9M12.5 5.5l6 6L13 17l-1-5-4.5-.5z"/>
    <path d="M15 2l7 7M2 19c0 1.1.9 2 2 2s2-.9 2-2-.9-3-2-3-2 1.9-2 3z"/>
  </svg>
)
const IconSecurity = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2L3 7v6c0 5 3.8 9.7 9 11 5.2-1.3 9-6 9-11V7L12 2z"/>
    <polyline points="9,12 11,14 15,10"/>
  </svg>
)
const IconFacility = () => (
  <svg viewBox="0 0 24 24">
    <rect x="3" y="9" width="18" height="13" rx="1"/>
    <path d="M8 9V6a4 4 0 0 1 8 0v3"/>
    <line x1="12" y1="13" x2="12" y2="17"/>
    <line x1="10" y1="15" x2="14" y2="15"/>
  </svg>
)

const services = [
  {
    Icon: IconPestControl,
    title: '방역·소독',
    desc: '해충 방제·살균·소독·실내 공기질 관리. 관련 자격을 갖춘 전문 방역사가 현장 맞춤 방역 프로그램을 운영합니다.',
    href: '/service',
    tag: 'Pest Control',
  },
  {
    Icon: IconCleaning,
    title: '청소용역',
    desc: '빌딩·아파트 일상 청소부터 외벽·특수 청소까지. 검증된 장비와 친환경 자재로 쾌적한 환경을 유지합니다.',
    href: '/service',
    tag: 'Cleaning',
  },
  {
    Icon: IconSecurity,
    title: '경비용역',
    desc: '건물 경비·주차 관리·출입 통제 시스템 운영. 24시간 교대 근무 체계로 시설 보안 공백을 방지합니다.',
    href: '/service',
    tag: 'Security',
  },
  {
    Icon: IconFacility,
    title: '시설관리·영선',
    desc: '전기·배관·소방·공조 설비 유지보수. 통합 시설관리 시스템으로 건물 자산 가치를 체계적으로 관리합니다.',
    href: '/service',
    tag: 'Facility',
  },
]

const stats = [
  { num: '30', suffix: '년+', label: '검증된 업력' },
  { num: '150', suffix: '+', label: '전국 관리 현장' },
  { num: '1,800', suffix: '명+', label: '소속 전문인력' },
  { num: '98', suffix: '%', label: '재계약률' },
]

/* 운영 강점 */
const strengths = [
  {
    num: '01',
    title: '분야별 전문 자격·면허 보유',
    desc: '방역업·경비업·청소용역 등 각 서비스 영역에서 요구되는 정식 면허와 자격을 모두 갖추고 있습니다. 법적 요건을 충족한 적법한 운영 체계를 유지합니다.',
  },
  {
    num: '02',
    title: '통합 관리·정산 시스템',
    desc: '자체 운영 관리 플랫폼을 통해 현장 배치·근태·정산을 일원화합니다. 발주처는 별도 관리 부담 없이 서비스 품질만 확인하면 됩니다.',
  },
  {
    num: '03',
    title: '전국 현장 대응 네트워크',
    desc: '수도권을 비롯한 전국 주요 거점에 운영 인력을 보유합니다. 긴급 투입·교체·추가 배치 요청에 빠르게 대응할 수 있는 체계를 갖추고 있습니다.',
  },
]

/* 신뢰 지표 */
const trustItems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    label: '허가 및 면허',
    items: ['경비업 허가', '방역업 신고', '건물위생관리업 등록', '청소용역업 등록'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-4 0v2M12 12v3M10 14h4"/>
      </svg>
    ),
    label: '운영 연혁',
    items: ['1995년 법인 설립', '2005년 경비업 사업 확대', '2015년 통합 시설관리 체계 구축', '현재 전국 150+ 현장 운영 중'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    label: '운영 사업장',
    items: ['공공기관 청사·관사', '대형 오피스빌딩', '아파트·주거단지', '물류센터·제조시설'],
  },
]

export default function HomePage() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const observerRef               = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add(styles.visible)
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll(`.${styles.fadeUp}`)
      .forEach((el) => observerRef.current.observe(el))
    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <div className={styles.wrap}>

      {/* ── 상단 안내 배너 ── */}
      <div className={styles.switchBanner}>
        <span className={styles.switchBannerLabel}>
          현재: <strong>신)홈페이지</strong>
        </span>
        <Link href="/old" className={styles.switchBtn}>
          구)홈페이지 보기 →
        </Link>
      </div>

      {/* ── 네비게이션 ── */}
      <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.logo}>
            <img src="/logo-hubiz.png" alt="대덕휴비즈" className={styles.logoImg} />
            <div className={styles.logoText}>
              <span className={styles.logoKo}>㈜대덕휴비즈</span>
              <span className={styles.logoSub}>Daiduck Hubiz Co.</span>
            </div>
          </Link>

          <div
            className={styles.navHamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴"
          >
            <span /><span /><span />
          </div>

          <ul className={`${styles.navMenu} ${menuOpen ? styles.navMenuOpen : ''}`}>
            <li><Link href="/company/ceo"  className={styles.navItem} onClick={() => setMenuOpen(false)}>회사소개</Link></li>
            <li><Link href="/service"      className={styles.navItem} onClick={() => setMenuOpen(false)}>서비스</Link></li>
            <li><Link href="/license"      className={styles.navItem} onClick={() => setMenuOpen(false)}>라이선스</Link></li>
            <li><Link href="/community"    className={styles.navItem} onClick={() => setMenuOpen(false)}>커뮤니티</Link></li>
            <li>
              <a href="tel:0255879555" className={`${styles.navItem} ${styles.navCta}`}>
                ☎&nbsp;02-587-9555
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* ── 히어로 ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroBgGrid} />
          <div className={styles.heroBgAccent} />
        </div>
        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <div className={styles.heroEyebrow}>1995년 설립 · 종합 시설관리 전문기업</div>
            <h1 className={styles.heroTitle}>
              안정적인 운영을<br />
              책임지는<br />
              <span className={styles.heroTitleAccent}>검증된 파트너</span>
            </h1>
            <p className={styles.heroDesc}>
              방역·청소·경비·영선관리를 아우르는 통합 아웃소싱.
              <br />
              30년 가까운 현장 경험과 체계적인 관리 시스템으로
              <br />
              귀사의 시설 운영 부담을 줄여드립니다.
            </p>
            <div className={styles.heroBtns}>
              <a href="tel:0255879555" className={styles.btnPrimary}>
                서비스 문의하기
              </a>
              <Link href="/service" className={styles.btnOutline}>
                서비스 전체보기
              </Link>
            </div>
          </div>
          <div className={styles.heroRight}>
            <img
              src="/hero-banner.png"
              alt="㈜대덕휴비즈 통합 시설관리"
              className={styles.heroBannerImg}
            />
          </div>
        </div>
      </section>

      {/* ── 서비스 분야 ── */}
      <section className={styles.services}>
        <div className={styles.servicesInner}>
          <div className={`${styles.servicesHeader} ${styles.fadeUp}`}>
            <div className={styles.sectionEyebrow}>Services</div>
            <h2 className={styles.sectionTitle}>전문 서비스 분야</h2>
            <p className={styles.sectionDesc}>
              분야별 정식 면허와 자격을 갖춘 전문인력이 검증된 관리 체계로 서비스를 제공합니다.
            </p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map(({ Icon, title, desc, href, tag }, i) => (
              <Link
                href={href}
                key={title}
                className={`${styles.serviceCard} ${styles.fadeUp} ${styles[`delay${i + 1}`]}`}
              >
                <div className={styles.serviceCardTop}>
                  <div className={styles.serviceIconWrap}><Icon /></div>
                  <span className={styles.serviceTag}>{tag}</span>
                </div>
                <div className={styles.serviceTitle}>{title}</div>
                <p className={styles.serviceDesc}>{desc}</p>
                <div className={styles.serviceLink}>상세 보기 →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 운영 강점 ── */}
      <section className={styles.strength}>
        <div className={styles.strengthInner}>
          <div className={`${styles.strengthHeader} ${styles.fadeUp}`}>
            <div className={styles.sectionEyebrow}>Why Daiduck</div>
            <h2 className={styles.sectionTitle}>대덕휴비즈를 선택하는 이유</h2>
            <p className={styles.sectionDesc}>
              단순 인력 공급이 아닌, 체계적인 운영 시스템을 갖춘 신뢰할 수 있는 파트너입니다.
            </p>
          </div>
          <div className={styles.strengthGrid}>
            {strengths.map(({ num, title, desc }, i) => (
              <div
                key={num}
                className={`${styles.strengthCard} ${styles.fadeUp} ${styles[`delay${i + 1}`]}`}
              >
                <div className={styles.strengthNum}>{num}</div>
                <h3 className={styles.strengthTitle}>{title}</h3>
                <p className={styles.strengthDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 운영 실적 ── */}
      <section className={styles.stats}>
        <div className={styles.statsInner}>
          {stats.map(({ num, suffix, label }, i) => (
            <div key={label} className={`${styles.statItem} ${styles.fadeUp} ${styles[`delay${i + 1}`]}`}>
              <div className={styles.statNum}>{num}<span className={styles.statSuffix}>{suffix}</span></div>
              <div className={styles.statLabel}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 신뢰 기반 ── */}
      <section className={styles.trust}>
        <div className={styles.trustInner}>
          <div className={`${styles.trustHeader} ${styles.fadeUp}`}>
            <div className={styles.sectionEyebrow}>Credentials</div>
            <h2 className={styles.sectionTitle}>허가·면허 및 운영 현황</h2>
            <p className={styles.sectionDesc}>
              각 사업 분야에서 법적으로 요구되는 허가와 면허를 완비하고, 안정적인 운영 이력을 유지하고 있습니다.
            </p>
          </div>
          <div className={styles.trustGrid}>
            {trustItems.map(({ icon, label, items }, i) => (
              <div
                key={label}
                className={`${styles.trustCard} ${styles.fadeUp} ${styles[`delay${i + 1}`]}`}
              >
                <div className={styles.trustIconWrap}>{icon}</div>
                <div className={styles.trustLabel}>{label}</div>
                <ul className={styles.trustList}>
                  {items.map((item) => (
                    <li key={item} className={styles.trustListItem}>
                      <span className={styles.trustDot} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 문의 ── */}
      <section className={`${styles.contact} ${styles.fadeUp}`}>
        <div className={styles.contactInner}>
          <div className={styles.contactLeft}>
            <div className={styles.contactEyebrow}>Contact Us</div>
            <h2 className={styles.contactTitle}>
              서비스 도입 &amp;<br />견적 문의
            </h2>
            <p className={styles.contactDesc}>
              귀사의 시설 규모와 요구사항에 맞는<br />
              최적의 통합 관리 방안을 제안드립니다.<br />
              부담 없이 연락주시면 담당자가 안내드립니다.
            </p>
          </div>
          <div className={styles.contactRight}>
            <a href="tel:0255879555" className={styles.contactPhoneLink}>
              <span className={styles.contactPhoneIcon}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.76a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.5 16c.01.31.012.62.006.93z"/>
                </svg>
              </span>
              <span className={styles.contactPhoneNum}>02-587-9555</span>
            </a>
            <div className={styles.contactHours}>평일 09:00 – 18:00 · 긴급출동 24시간</div>
            <a href="mailto:daiduck@daiduck.co.kr" className={styles.contactEmailLink}>
              daiduck@daiduck.co.kr
            </a>
            <div className={styles.contactBtns}>
              <a href="tel:0255879555" className={styles.btnPrimary}>
                전화 상담 바로가기
              </a>
              <a href="mailto:daiduck@daiduck.co.kr" className={styles.contactBtnEmail}>
                이메일 문의
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 푸터 ── */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>
              <img src="/logo-hubiz.png" alt="대덕휴비즈" className={styles.footerLogoImg} />
              <span className={styles.footerLogoText}>㈜대덕휴비즈</span>
            </div>
            <div className={styles.footerInfo}>
              서울시 서초구 남부순환로 2433-3(서초동, 거암빌딩 3층)<br />
              사업자등록번호 214-81-79783 · 대표이사 박지영 · 부사장 박은지<br />
              Tel. 02-587-9555 · Fax. 02-587-9556 ·{' '}
              <a href="mailto:daiduck@daiduck.co.kr">daiduck@daiduck.co.kr</a>
            </div>
          </div>
          <div className={styles.footerNav}>
            <div className={styles.footerNavCol}>
              <div className={styles.footerNavHead}>서비스</div>
              <Link href="/service" className={styles.footerNavLink}>방역·소독</Link>
              <Link href="/service" className={styles.footerNavLink}>청소용역</Link>
              <Link href="/service" className={styles.footerNavLink}>경비용역</Link>
              <Link href="/service" className={styles.footerNavLink}>시설관리·영선</Link>
            </div>
            <div className={styles.footerNavCol}>
              <div className={styles.footerNavHead}>회사</div>
              <Link href="/company/ceo"  className={styles.footerNavLink}>CEO 인사말</Link>
              <Link href="/company"      className={styles.footerNavLink}>회사 개요</Link>
              <Link href="/license"      className={styles.footerNavLink}>라이선스</Link>
              <Link href="/community"    className={styles.footerNavLink}>커뮤니티</Link>
            </div>
          </div>
          <div className={styles.footerContact}>
            <div className={styles.footerPhone}>02-587-9555</div>
            <div className={styles.footerContactInfo}>
              평일 09:00 ~ 18:00<br />
              Fax. 02-587-9556
            </div>
          </div>
        </div>
        <div className={styles.footerCopyright}>
          COPYRIGHT © 2024 ㈜대덕휴비즈. ALL RIGHTS RESERVED.
        </div>
      </footer>

    </div>
  )
}
