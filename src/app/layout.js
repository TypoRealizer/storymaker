import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata = {
  title: 'StoryMaker',
  description: 'Collaborative storytelling app',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  )
}
