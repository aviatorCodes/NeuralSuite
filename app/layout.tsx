import "../styles/globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Neural Hive",
  description: "Neural-inspired minimal website",
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <div className="layout">
          <Navbar />
          <main className="page-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
