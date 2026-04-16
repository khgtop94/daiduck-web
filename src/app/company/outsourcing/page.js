import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '아웃소싱 규정 | ㈜대덕휴비즈' }

export default function OutsourcingPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company06.gif" alt="아웃소싱 규정" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">아웃소싱 규정</span>
      </p>
      <div className="ul_company06">
        <p><img src="/images/img_company06_01.gif" alt="아웃소싱 규정" /></p>
        <p><img src="/images/img_company06_02.gif" alt="아웃소싱 규정" /></p>
      </div>
    </SubLayout>
  )
}
