import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '회사개요 및 CI | ㈜대덕휴비즈' }

export default function OverviewPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company02.gif" alt="회사개요 및 CI" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">회사개요 및 CI</span>
      </p>
      <p><img src="/images/company02_tit01.gif" alt="CI" /></p>
      <p><img src="/images/img_company02_01.gif" alt="CI 디자인" /></p>
      <p><img src="/images/company02_tit02.gif" alt="회사소개" /></p>
      <p><img src="/images/img_company02_021.gif" alt="회사소개" /></p>
    </SubLayout>
  )
}
