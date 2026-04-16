import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '익명게시판 | ㈜대덕휴비즈' }

export default function AnonPage() {
  return (
    <SubLayout section="community">
      <h3><img src="/images/tit_community07.gif" alt="익명게시판" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 커뮤니티 &gt; <span className="red b">익명게시판</span>
      </p>
      <table className="table_cus" cellPadding="0" cellSpacing="0">
        <thead>
          <tr>
            <th style={{width: '50px'}}>번호</th>
            <th>제목</th>
            <th style={{width: '100px'}}>날짜</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="3" style={{textAlign: 'center', padding: '30px 0'}}>
              등록된 게시글이 없습니다.
            </td>
          </tr>
        </tbody>
      </table>
    </SubLayout>
  )
}
