import './globals.css';
import Navbar from './components/NavBar';

export const metadata = {
  title: 'McDonalds Menu',
  description: 'Assignment website',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />   {/* Always visible on all pages */}
        <main>{children}</main>
      </body>
    </html>
  );
}
