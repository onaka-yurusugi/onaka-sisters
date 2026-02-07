import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  title: "尾仲姉妹 | Onaka Sisters",
  description:
    "5人の姉妹が贈る、お兄ちゃんのためだけのプロダクト開発チーム。べ、別にあんたのために作ったんじゃないんだからね！",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} antialiased`}>
      <body className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="fixed top-0 z-50 w-full border-b border-foreground/5 bg-background/80 backdrop-blur-md transition-all duration-300">
          <div className="mx-auto flex h-14 max-w-6xl items-center px-4">
            <span className="group cursor-default text-sm font-bold tracking-wider text-foreground/70 transition-colors duration-300 hover:text-foreground">
              <span className="inline-block transition-transform duration-300 group-hover:scale-105">尾仲姉妹</span>
            </span>
          </div>
        </header>

        {/* Main */}
        <main className="pt-14">{children}</main>

        {/* Footer */}
        <footer className="border-t border-foreground/5 py-8 text-center text-xs text-foreground/30">
          <p className="animate-fade-in">&copy; 2026 Onaka Sisters. All rights reserved.</p>
          <p className="mt-1 animate-fade-in [animation-delay:0.2s] transition-colors duration-300 hover:text-foreground/50">
            ……お兄ちゃんが見てくれるなら……作った甲斐が、ある。
          </p>
        </footer>
      </body>
    </html>
  );
}
