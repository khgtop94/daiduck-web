import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '찾아오는 길 | ㈜대덕휴비즈' }

export default function LocationPage() {
  return (
    <SubLayout section="company">
      <h3><img src="/images/tit_company05.gif" alt="찾아오는 길" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 회사소개 &gt; <span className="red b">찾아오는 길</span>
      </p>
      <p><img src="/images/img_map.gif" alt="약도" /></p>
      <p>
        <img src="/images/img_company05_text01.gif" alt="주소지" />
        &nbsp; 서울시 강남구 역삼동 1449-18 쌍용플래티넘 밸류 3층
      </p>
      <p>
        <img src="/images/img_company05_text02.gif" alt="전화번호" />
        &nbsp; 02) 587-9555
      </p>
      <p>
        <img src="/images/img_company05_text03.gif" alt="팩스" />
        &nbsp; 02) 587-9556
      </p>
    </SubLayout>
  )
}
