export const metadata = {
  title: 'NoReachCoin (NRC)',
  description: 'Short arms. Long dreams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}