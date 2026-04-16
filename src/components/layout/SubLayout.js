'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'
import styles from './sub.module.css'

const SECTION_META = {
  company:   { title: '회사소개', label: 'Company'   },
  service:   { title: '서비스',   label: 'Service'    },
  license:   { title: '라이선스', label: 'License'    },
  community: { title: '커뮤니티', label: 'Community'  },
}

const MENUS = {
  company: [
    { href: '/company/ceo',          label: 'CEO 인사말'      },
    { href: '/company/overview',     label: '회사 개요 및 CI' },
    { href: '/company/history',      label: '회사 연혁'       },
    { href: '/company/organization', label: '조직도'          },
    { href: '/company/ethics',       label: '경영윤리헌장'    },
    { href: '/company/outsourcing',  label: '아웃소싱 규정'   },
    { href: '/company/partners',     label: '협력업체 현황'   },
    { href: '/company/safety',       label: '안전관리'        },
    { href: '/company/business',     label: '사업장'          },
    { href: '/company/social',       label: '사회봉사활동'    },
    { href: '/company/location',     label: '찾아오는 길'     },
  ],
  service: [
    { href: '/service',       label: '서비스 안내' },
    { href: '/service/cases', label: '시공 사례'   },
  ],
  license: [
    { href: '/license',               label: '허가·인증 현황' },
    { href: '/license/awards',        label: '표창 및 수상'   },
    { href: '/license/status',        label: '자격 현황'      },
    { href: '/license/certification', label: '주요 인증'      },
  ],
  community: [
    { href: '/community',           label: '공지사항'    },
    { href: '/community/recruit',   label: '채용정보'    },
    { href: '/community/promotion', label: '홍보자료'    },
    { href: '/community/qna',       label: '자유게시판'  },
    { href: '/community/partner',   label: '협력사 정보' },
    { href: '/community/anon',      label: '익명게시판'  },
  ],
}

function LeftMenu({ section, pathname }) {
  const meta  = SECTION_META[section] ?? { title: section, label: section }
  const menus = MENUS[section] ?? []

  return (
    <nav className={styles.leftMenu}>
      <div className={styles.leftMenuTitle}>{meta.title}</div>
      <ul className={styles.leftMenuList}>
        {menus.map(({ href, label }) => {
          const active = pathname === href
          return (
            <li key={href} className={styles.leftMenuItem}>
              <Link
                href={href}
                className={active ? styles.leftMenuLinkActive : styles.leftMenuLink}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default function SubLayout({ section, children }) {
  const pathname = usePathname()
  const meta     = SECTION_META[section] ?? { title: section }

  /* 현재 페이지 메뉴 레이블 추출 (브레드크럼용) */
  const menus   = MENUS[section] ?? []
  const current = menus.find((m) => m.href === pathname)

  return (
    <div>
      <Header />
      <div className={styles.subWrap}>
        <LeftMenu section={section} pathname={pathname} />
        <div className={styles.contents}>
          <div className={styles.pageHeader}>
            <ul className={styles.pageBreadcrumb}>
              <li><Link href="/">홈</Link></li>
              <li><Link href={menus[0]?.href ?? '/'}>{meta.title}</Link></li>
              {current && <li className={styles.current}>{current.label}</li>}
            </ul>
            <h1 className={styles.pageTitle}>
              {current?.label ?? meta.title}
            </h1>
          </div>
          {children}
        </div>
      </div>
      <Footer />
    </div>
  )
}
