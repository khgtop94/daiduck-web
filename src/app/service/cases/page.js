import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '시공사례 | ㈜대덕휴비즈' }

export default function CasesPage() {
  const caseImages = [
    { src: '/images/img_service02_01.gif', alt: '시공사례 01' },
    { src: '/images/img_service02_02.gif', alt: '시공사례 02' },
    { src: '/images/img_service02_03.gif', alt: '시공사례 03' },
    { src: '/images/img_service02_04.gif', alt: '시공사례 04' },
    { src: '/images/img_service02_05.gif', alt: '시공사례 05' },
    { src: '/images/img_service02_06.gif', alt: '시공사례 06' },
    { src: '/images/img_service02_07.gif', alt: '시공사례 07' },
    { src: '/images/img_service02_08.gif', alt: '시공사례 08' },
    { src: '/images/img_service02_09.gif', alt: '시공사례 09' },
    { src: '/images/img_service02_10.gif', alt: '시공사례 10' },
    { src: '/images/img_service02_11.gif', alt: '시공사례 11' },
    { src: '/images/img_service02_12.gif', alt: '시공사례 12' },
    { src: '/images/img_service02_13.gif', alt: '시공사례 13' },
    { src: '/images/img_service02_14.gif', alt: '시공사례 14' },
    { src: '/images/img_service02_015.png', alt: '시공사례 15' },
  ]

  return (
    <SubLayout section="service">
      <h3><img src="/images/tit_service02.gif" alt="시공사례" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 서비스 &gt; <span className="red b">시공사례</span>
      </p>
      {caseImages.map((img, i) => (
        <p key={i}><img src={img.src} alt={img.alt} /></p>
      ))}
    </SubLayout>
  )
}
