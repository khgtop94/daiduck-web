import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '사회봉사활동 | ㈜대덕휴비즈' }

export default function SocialPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company10.gif" alt="사회봉사활동" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">사회봉사활동</span>
      </p>
      <p><img src="/images/img_company10_01.gif" alt="사회봉사활동" /></p>
    </SubLayout>
  )
}
