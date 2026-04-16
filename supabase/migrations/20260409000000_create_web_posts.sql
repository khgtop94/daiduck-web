-- 공개 홈페이지 게시판 통합 테이블 (공지사항 | 홍보자료 | 기타)
CREATE TABLE IF NOT EXISTS public.web_posts (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category      text NOT NULL CHECK (category IN ('notice', 'media', 'etc')),
  title         text NOT NULL,
  slug          text UNIQUE,                        -- 상세 URL 식별자 (없으면 id 사용)
  summary       text,                               -- 목록/OG 용 요약
  content       text,                               -- 본문 (plain text or HTML)
  thumbnail_url text,                               -- 홍보자료 썸네일
  attachments   jsonb NOT NULL DEFAULT '[]',        -- [{name, url, size}]
  is_pinned     boolean NOT NULL DEFAULT false,     -- 고정글 여부
  is_published  boolean NOT NULL DEFAULT false,     -- 공개 여부
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- 목록 조회 인덱스
CREATE INDEX IF NOT EXISTS web_posts_category_published_idx
  ON public.web_posts (category, is_published, is_pinned DESC, created_at DESC);

CREATE INDEX IF NOT EXISTS web_posts_slug_idx
  ON public.web_posts (slug) WHERE slug IS NOT NULL;

-- updated_at 자동 갱신
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

DROP TRIGGER IF EXISTS web_posts_updated_at ON public.web_posts;
CREATE TRIGGER web_posts_updated_at
  BEFORE UPDATE ON public.web_posts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- RLS
ALTER TABLE public.web_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "공개글 읽기"
  ON public.web_posts FOR SELECT
  USING (is_published = true);

CREATE POLICY "관리자 전체 접근"
  ON public.web_posts FOR ALL
  USING (auth.role() = 'authenticated');
