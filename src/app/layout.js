import './globals.css'

export const metadata = {
  title: '㈜대덕휴비즈',
  description: '30년의 신뢰, 최고의 서비스. 방역·청소·경비·영선관리 전문기업 대덕휴비즈입니다.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
