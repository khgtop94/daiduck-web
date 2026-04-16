'use client'

import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

const items = [
  { img: '/images/class_img01_s.jpg', full: '/images/class_img01.jpg', title: '방역설비가동의 확인서' },
  { img: '/images/class_img02_s.jpg', full: '/images/class_img02.jpg', title: '방역설비가동의 확인서' },
]

export default function CertificationPage() {
  const openPopup = (url) => {
    window.open(url, 'new', 'resizable=no,width=480,height=700')
  }

  return (
    <SubLayout section="license">
      <h3><img src="/images/tit_license04.gif" alt="의정인" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 라이선스 &gt; <span className="red b">의정인</span>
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
