'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './sub.module.css'

const NAV = [
  { href: '/company/ceo', label: '회사소개' },
  { href: '/service',     label: '서비스'   },
  { href: '/license',     label: '라이선스' },
  { href: '/community',   label: '커뮤니티' },
]

export default function Header() {
  const pathname = usePathname()
  const isActive = (href) => pathname.startsWith(href)

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.logo}>
          <img src="/logo-hubiz.png" alt="대덕휴비즈" className={styles.logoImg} />
          <div className={styles.logoText}>
            <span className={styles.logoKo}>㈜대덕휴비즈</span>
            <span className={styles.logoSub}>Daiduck Hubiz Co.</span>
          </div>
        </Link>

        <ul className={styles.navMenu}>
          {NAV.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`${styles.navItem} ${isActive(href) ? styles.navItemActive : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a href="tel:0255879555" className={`${styles.navItem} ${styles.navCta}`}>
              ☎ 02-587-9555
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
