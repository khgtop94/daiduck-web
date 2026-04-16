import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '채용정보 | ㈜대덕휴비즈' }

export default function RecruitPage() {
  return (
    <SubLayout section="community">
      <h3><img src="/images/tit_community02.gif" alt="채용정보" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 커뮤니티 &gt; <span className="red b">채용정보</span>
      </p>
      <table className="table_cus" cellPadding="0" cellSpacing="0">
        <thead>
          <tr>
            <th style={{width: '50px'}}>번호</th>
            <th>제목</th>
            <th style={{width: '100px'}}>작성자</th>
            <th style={{width: '100px'}}>날짜</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="4" style={{textAlign: 'center', padding: '30px 0'}}>
              등록된 채용정보가 없습니다.
            </td>
          </tr>
        </tbody>
      </table>
    </SubLayout>
  )
}
