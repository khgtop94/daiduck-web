import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '경영윤리침 | ㈜대덕휴비즈' }

export default function EthicsPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company11.gif" alt="경영윤리침" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">경영윤리침</span>
      </p>
      <p><img src="/images/img_company11.gif" alt="경영윤리침" /></p>
      <p><img src="/images/img_company12.gif" alt="경영방침표" /></p>
    </SubLayout>
  )
}
