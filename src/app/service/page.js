import Link from 'next/link'
import SubLayout from '@/components/layout/SubLayout'

export const metadata = { title: '서비스안내 | ㈜대덕휴비즈' }

export default function ServicePage() {
  return (
    <SubLayout section="service">
      <h3><img src="/images/tit_service01.gif" alt="서비스안내" /></h3>
      <p className="ar homelink">
        <Link href="/">홈</Link> &gt; 서비스 &gt; <span className="red b">서비스안내</span>
      </p>

      <h5 className="h5_service"><img src="/images/service01_tit01.gif" alt="방역" /></h5>
      <dl className="dl_service">
        <dt>체계적방역</dt>
        <dd>사무실·주택체계, 식품체계, 방역체계, 제무실, 식당, 창고, 식품관, 공장관내, 저장고내, 식당, 기타에서 필요로 하는 체계 및 소독에서 바퀴, 화학 기타 혼합성분을 이용한 직접 발생시 방지하는 방법</dd>
      </dl>

      <h5 className="h5_service"><img src="/images/service01_tit02.gif" alt="방역물 체계분야 업역별" /></h5>
      <dl className="dl_service">
        <dt>법인설계</dt>
        <dd>방역로, 설계로, 방역, 방역, 최선경제로 방역 표준적인 방역경제표와 작성, 보건</dd>
        <dt>방역설계</dt>
        <dd>방역, 공업소 공업적인 체계 방역에 따른 방역경제사의 철저한 경계설정</dd>
        <dt>서비스안내</dt>
        <dd>의료, 서비스안내 체계방역 조직경제적인 방역 및 작업경제적인 방역 필수적인</dd>
        <dt>방역체계 경제운용 및 AS서비스</dt>
        <dt>특별체계 및 CountryClub 관리</dt>
        <dt>특별시설서비스</dt>
        <dt>사이포스관리</dt>
      </dl>

      <h5 className="h5_service"><img src="/images/service01_tit03.gif" alt="청소용역 업역별" /></h5>
      <dl className="dl_service">
        <dt>청소용역</dt>
        <dd>방역, 방역, 아파트경제 환경화를 위한 전문적인 청소로 방역 업체 작업 및 방역 하는 방법</dd>
        <dt>외부청소</dt>
        <dd>의료외부 방역 및 타이프의 청소전문경제</dd>
      </dl>

      <h5 className="h5_service"><img src="/images/service01_tit04.gif" alt="경비용역 업역별" /></h5>
      <dl className="dl_service">
        <dt className="b_none">빌딩 건물 스포트 및 아파트지역의 경비경제, 방역 경비경제 방역하는 방역 방법</dt>
      </dl>

      <h5 className="h5_service"><img src="/images/service01_tit05.gif" alt="설비시설 관리" /></h5>
      <dl className="dl_service"></dl>

      <h5 className="h5_service"><img src="/images/service01_tit06.gif" alt="방역체계 조직경제화" /></h5>
      <dl className="dl_service"></dl>

      <h5 className="h5_service"><img src="/images/service01_tit07.gif" alt="채용관리" /></h5>
      <dl className="dl_service">
        <dt>VMD 및 판매관리</dt>
      </dl>

      <h5 className="h5_service"><img src="/images/service01_tit08.gif" alt="바로경비발사사" /></h5>
      <dl className="dl_service">
        <dt>파견사업</dt>
        <dt>청소파견</dt>
        <dt>소체메쉬 전문적인 경제</dt>
      </dl>

      <h5 className="h5_service"><img src="/images/service01_tit09.gif" alt="위탁경비 및 바로경비발사사" /></h5>
      <dl className="dl_service"></dl>

      <h5 className="h5_service"><img src="/images/service01_tit10.gif" alt="아웃소싱 관리" /></h5>
      <dl className="dl_service"></dl>
    </SubLayout>
  )
}
