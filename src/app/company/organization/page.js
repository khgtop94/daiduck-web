import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '조직도 | ㈜대덕휴비즈' }

export default function OrganizationPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company04.gif" alt="조직도" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">조직도</span>
      </p>
      <p><img src="/images/company04_tit01.gif" alt="(주) 대덕" /></p>
      <p><img src="/images/company04_img01.jpg" alt="조직도" /></p>
    </SubLayout>
  )
}
