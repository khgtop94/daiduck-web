import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '회사연혁 | ㈜대덕휴비즈' }

export default function HistoryPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company03.gif" alt="회사연혁" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">회사연혁</span>
      </p>
      <p><img src="/images/company03_img20.jpg" alt="회사연혁" /></p>
    </SubLayout>
  )
}
