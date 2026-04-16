import styles from './sub.module.css'

export default function Footer() {
  return (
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
        <div className={styles.footerRight}>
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
  )
}
