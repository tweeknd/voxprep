import './globals.css';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/components/AuthProvider';

export const metadata = {
  title: 'VoxPrep — AI-Powered Interview Practice',
  description: 'Practice for real-world interviews with a lifelike AI voice agent. Generate custom questions, converse in real-time, and get comprehensive analytical feedback.',
  keywords: 'interview practice, AI interview, mock interview, voice interview, career preparation',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <main style={{ paddingTop: '72px' }}>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
