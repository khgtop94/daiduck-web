import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '협력업체 현황 | ㈜대덕휴비즈' }

export default function PartnersPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company07.gif" alt="협력업체 현황" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">협력업체 현황</span>
      </p>
      <p><img src="/images/img_company07_01.gif" alt="협력업체 현황 소개" /></p>
    </SubLayout>
  )
}
