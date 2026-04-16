import Link from 'next/link'

export default function Breadcrumb({ section, page }) {
  return (
    <p className="ar homelink">
      <Link href="/">홈</Link> &gt; {section} &gt; <span className="red b">{page}</span>
    </p>
  )
}
