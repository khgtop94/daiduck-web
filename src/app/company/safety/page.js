import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '안전관리 | ㈜대덕휴비즈' }

export default function SafetyPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company08.gif" alt="안전 관리" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">안전관리</span>
      </p>
      <p><img src="/images/img_company08_03.gif" alt="안전관리 방침" /></p>
    </SubLayout>
  )
}
