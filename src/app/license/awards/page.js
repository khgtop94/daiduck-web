'use client'

import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

const awards = [
  { img: '/images/cite_img02_s.gif', full: '/images/cite_img02.gif', title: '환경부장관 표창장' },
  { img: '/images/cite_img09_s.gif', full: '/images/cite_img09.gif', title: '환경부장관 표창장' },
  { img: '/images/cite_img08_s.gif', full: '/images/cite_img08.gif', title: '영등포구청장그린마크에 표창장' },
  { img: '/images/cite_img11_s.gif', full: '/images/cite_img11.gif', title: '소비자보호중앙회의 표창장' },
  { img: '/images/cite_img04_s.gif', full: '/images/cite_img04.gif', title: '국무총리 표창장' },
  { img: '/images/cite_img03_s.gif', full: '/images/cite_img03.gif', title: '노동경제원 표창장' },
  { img: '/images/cite_img05_s.gif', full: '/images/cite_img05.gif', title: '네이버북 표창장' },
  { img: '/images/cite_img13_s.gif', full: '/images/cite_img13.gif', title: '경찰청장처 표창장' },
  { img: '/images/cite_img14_s.gif', full: '/images/cite_img14.gif', title: '노동경제원단체 표창장' },
  { img: '/images/cite_img16_s.gif', full: '/images/cite_img16.gif', title: '고용특별경제청소방역청의 표창장' },
  { img: '/images/cite_img17_s.gif', full: '/images/cite_img17.gif', title: '고용특별청소의 표창장' },
  { img: '/images/cite_img18_s.gif', full: '/images/cite_img18.gif', title: '한국건물청소관리의회 표창장' },
  { img: '/images/cite_img19_s.jpg', full: '/images/cite_img19.jpg', title: '한국청소남성관리의 표창장' },
  { img: '/images/cite_img19_s.gif', full: '/images/cite_img19.gif', title: '한국건물청소남성관리의 표창장' },
  { img: '/images/cite_img20_s.gif', full: '/images/cite_img20_2.gif', title: "Korcham Honor's Member", w: 700, h: 547 },
  { img: '/images/cite_img21_s.jpg', full: '/images/cite_img21.jpg', title: '경찰청장 표창장' },
  { img: '/images/cite_img22_s.jpg', full: '/images/cite_img22.jpg', title: '사이구이이경찰서 표창장' },
  { img: '/images/cite_img23_s.jpg', full: '/images/cite_img23.jpg', title: '매메아시아 표창장' },
  { img: '/images/cite_img24_s.jpg', full: '/images/cite_img24.jpg', title: '한국매점관리의회 스카우트처' },
  { img: '/images/cite_img25_s.jpg', full: '/images/cite_img25.jpg', title: '조정기술관리의 관리상' },
]

export default function AwardsPage() {
  const openPopup = (url, w = 480, h = 700) => {
    window.open(url, 'new', `resizable=no,width=${w},height=${h}`)
  }

  return (
    <SubLayout section="license">
      <h3><img src="/images/tit_license02.gif" alt="표창 및 전시" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 라이선스 &gt; <span className="red b">표창 및 전시</span>
      </p>
      <div style={{overflow: 'hidden'}}>
        {awards.map((item, i) => (
          <dl key={i} className={`license_dl${i % 3 === 0 ? ' ml0' : ''} mt40`}>
            <dt>{item.title}</dt>
            <dd>
              <a href="#" onClick={(e) => { e.preventDefault(); openPopup(item.full, item.w, item.h) }}>
                <img src={item.img} alt={item.title} title={item.title} />
              </a>
            </dd>
          </dl>
        ))}
      </div>
    </SubLayout>
  )
}
