'use client'

import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

const items = [
  { img: '/images/cite_img06_s.gif', full: '/images/cite_img06.gif', title: '품질경영시스템 표창장' },
  { img: '/images/cite_img12_s.gif', full: '/images/cite_img12.gif', title: '한국소비자품질관리회의 표창장' },
  { img: '/images/cite_img15_s.gif', full: '/images/cite_img15.gif', title: '사업자품질경영시스템 표창장' },
]

export default function StatusPage() {
  const openPopup = (url) => {
    window.open(url, 'new', 'resizable=no,width=480,height=700')
  }

  return (
    <SubLayout section="license">
      <h3><img src="/images/tit_license03.gif" alt="자격현황" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 라이선스 &gt; <span className="red b">자격현황</span>
      </p>
      <div style={{overflow: 'hidden'}}>
        {items.map((item, i) => (
          <dl key={i} className={`license_dl${i % 3 === 0 ? ' ml0' : ''} mt40`}>
            <dt>{item.title}</dt>
            <dd>
              <a href="#" onClick={(e) => { e.preventDefault(); openPopup(item.full) }}>
                <img src={item.img} alt={item.title} title={item.title} />
              </a>
            </dd>
          </dl>
        ))}
      </div>
    </SubLayout>
  )
}
