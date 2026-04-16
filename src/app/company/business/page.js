import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '사업장 | ㈜대덕휴비즈' }

export default function BusinessPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company09.gif" alt="사업장" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">사업장</span>
      </p>
      <p>
        <img src="/images/company09_tit01.gif" alt="다단계정부" />
      </p>
      <p>
        <a href="http://www.law.go.kr" target="_blank" rel="noopener noreferrer">
          www.law.go.kr
        </a>
      </p>
      <p style={{paddingTop: '20px'}}>
        <img src="/images/company09_tit02.gif" alt="도매처" />
      </p>
    </SubLayout>
  )
}
