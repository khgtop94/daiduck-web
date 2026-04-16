import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: 'CEO인사말 | ㈜대덕휴비즈' }

export default function CeoPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company01.gif" alt="CEO인사말" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">CEO인사말</span>
      </p>
      <p><img src="/images/img_company02.gif" alt="CEO인사말" /></p>
    </SubLayout>
  )
}
