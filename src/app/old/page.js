'use client'

import Link from 'next/link'
import styles from './old.module.css'

export default function OldHomePage() {
  const swapImg = (el, src) => { el.currentTarget.src = src }

  return (
    <div id="wrap" style={{width:'960px', margin:'0 auto', fontFamily:'Dotum, Arial, sans-serif', fontSize:'12px'}}>

      {/* 구/신 전환 배너 */}
      <div className={styles.switchBanner}>
        <span>현재: <strong>구)홈페이지</strong> 보기 모드</span>
        <Link href="/" className={styles.switchBtn}>→ 신)홈페이지로 이동</Link>
      </div>

      {/* 기존 헤더 */}
      <div className="top_menu">
        <p className="site_map" style={{textAlign:'right'}}>
          <img src="/images/top_m_06.gif" alt="사이트맵" />
        </p>
        <h1 style={{float:'left'}}>
          <Link href="/old"><img src="/images/logo.gif" alt="logo" title="대덕휴비즈" /></Link>
        </h1>
        <ul style={{float:'left'}}>
          {[
            { href:'/company/ceo', off:'/images/menu_off_01.gif', on:'/images/menu_on_01.gif', alt:'COMPANY' },
            { href:'/service',     off:'/images/menu_off_02.gif', on:'/images/menu_on_02.gif', alt:'SERVICE' },
            { href:'/license',     off:'/images/menu_off_03.gif', on:'/images/menu_on_03.gif', alt:'LICENSE' },
            { href:'/community',   off:'/images/menu_off_04.gif', on:'/images/menu_on_04.gif', alt:'COMMUNITY' },
          ].map(m => (
            <li key={m.alt} style={{float:'left', paddingTop:'40px', paddingLeft:'76px'}}>
              <Link href={m.href}>
                <img
                  src={m.off} alt={m.alt}
                  onMouseOver={e => swapImg(e, m.on)}
                  onMouseOut={e => swapImg(e, m.off)}
                />
              </Link>
            </li>
          ))}
        </ul>
        <div style={{clear:'both'}} />
      </div>

      {/* 메인 팝업/배너 */}
      <div style={{position:'relative', width:'960px', height:'533px', float:'left', overflow:'hidden'}}>
        <img src="/main_image/main_pop01.png" alt="대덕휴비즈" style={{width:'100%'}} />
      </div>

      {/* 뉴스 & 배너 */}
      <div style={{position:'relative', top:'30px', clear:'both', overflow:'hidden'}}>
        <dl style={{float:'left', width:'305px'}}>
          <dt style={{paddingBottom:'5px', borderBottom:'1px solid #ddd'}}>
            <img src="/images/main_tit_news.gif" alt="NEWS & NOTICE" />
          </dt>
          <dd style={{fontSize:'11px', padding:'3px 0'}}>
            <Link href="/community" style={{color:'#333'}}>공지사항을 확인하세요.</Link>
          </dd>
        </dl>
        <p style={{float:'left', paddingLeft:'35px'}}>
          <Link href="/community/recruit"><img src="/images/main_banner01.gif" alt="채용정보안내" /></Link>
        </p>
        <p style={{float:'left', paddingLeft:'35px'}}>
          <Link href="/community/promotion"><img src="/images/main_banner02.jpg" alt="회사홍보자료" /></Link>
        </p>
      </div>

      {/* 하단 아이콘 배너 */}
      <div style={{
        clear:'both', position:'relative', top:'50px',
        background:'url(/images/main_baaner02_bg.gif) no-repeat left top',
        width:'960px', height:'62px', overflow:'hidden'
      }}>
        <ul style={{overflow:'hidden'}}>
          {[
            { href:'/community',      src:'/images/banner_01.gif', alt:'커뮤니티',  pl:'33px' },
            { href:'/service',        src:'/images/banner_02.gif', alt:'서비스안내', pl:'67px' },
            { href:'/license/status', src:'/images/banner_05.gif', alt:'자격현황',  pl:'50px' },
          ].map(b => (
            <li key={b.alt} style={{float:'left', paddingTop:'10px', paddingLeft:b.pl}}>
              <Link href={b.href}><img src={b.src} alt={b.alt} /></Link>
            </li>
          ))}
          <li style={{float:'left', paddingTop:'10px', paddingLeft:'50px'}}>
            <a href="http://sys.daiduck.co.kr" target="_blank" rel="noopener noreferrer">
              <img src="/images/banner_04.gif" alt="시스템" />
            </a>
          </li>
          <li style={{float:'left', paddingTop:'25px', paddingLeft:'50px'}}>
            <img src="/images/img_tel.gif" alt="대표전화 02)587-9555" />
          </li>
          <li style={{float:'left', paddingTop:'10px', paddingLeft:'40px'}}>
            <a href="http://cafe.naver.com/daiduckhubiz/" target="_blank" rel="noopener noreferrer">
              <img src="/images/ico_naver.gif" alt="네이버카페" />
            </a>
          </li>
        </ul>
      </div>

      {/* 푸터 */}
      <div style={{clear:'both', position:'relative', top:'120px', width:'960px', paddingBottom:'80px'}}>
        <img
          src="/images/footer.gif"
          alt="서울시 서초구 남부순환로 2433-3(서초동, 거암빌딩 3층) 대덕휴비즈 대표전화:02)587-9555 팩스:02)587-9556"
        />
      </div>
    </div>
  )
}
