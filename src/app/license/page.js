'use client'

import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

const licenses = [
  { img: '/images/license_img02_s.jpg', full: '/images/license_img02.jpg', title: '방역업 신고증' },
  { img: '/images/license_img03_s.gif', full: '/images/license_img03.gif', title: '방역 허가증' },
  { img: '/images/license_img04_s.gif', full: '/images/license_img04.gif', title: '사업자등록증(의료관리단위)' },
  { img: '/images/license_img07_s.gif', full: '/images/license_img07.gif', title: '바로경비발생사 허가증' },
  { img: '/images/license_img10_s.gif', full: '/images/license_img10.gif', title: '파견업 허가증' },
  { img: '/images/license_img09_s.gif', full: '/images/license_img09.gif', title: '파견사(체계방역청소관리)' },
  { img: '/images/license_img11_s.jpg', full: '/images/license_img11.jpg', title: '파견사(의단관리회)' },
  { img: '/images/license_img12_s.jpg', full: '/images/license_img12.jpg', title: '파견사(방역.방역.방역.청소방역)' },
  { img: '/images/license_img13_s.jpg', full: '/images/license_img13.jpg', title: '체계방역청소 경제로 하는 법' },
  { img: '/images/license_img14_s.jpg', full: '/images/license_img14.jpg', title: '청소등록증과 신고서' },
  { img: '/images/license_img15_s.jpg', full: '/images/license_img15.jpg', title: '파견체계사 신고서' },
]

export default function LicensePage() {
  const openPopup = (url) => {
    window.open(url, 'new', 'resizable=no,width=480,height=700')
  }

  return (
    <SubLayout section="license">
      <h3><img src="/images/tit_license01.gif" alt="농약감정 및 인정감정" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 라이선스 &gt; <span className="red b">농약감정 및 인정감정</span>
      </p>
      <div style={{overflow: 'hidden'}}>
        {licenses.map((lic, i) => (
          <dl key={i} className={`license_dl${i % 3 === 0 ? ' ml0' : ''} mt40`}>
            <dt>{lic.title}</dt>
            <dd>
              <a href="#" onClick={(e) => { e.preventDefault(); openPopup(lic.full) }}>
                <img src={lic.img} alt={lic.title} title={lic.title} />
              </a>
            </dd>
          </dl>
        ))}
      </div>
    </SubLayout>
  )
}
