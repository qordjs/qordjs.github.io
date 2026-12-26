import Link from 'next/link';
import { profile } from '@/content/profile';

const MENU = [
  { href: '/#experience', label: '경력' },
  { href: '/#projects', label: '프로젝트' },
  { href: '/#skills', label: '기술' },
  { href: '/#education', label: '학력·자격' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1104px] items-center justify-between px-6 sm:h-[76px]">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-ink">
          {profile.name}
        </Link>
        <nav
          aria-label="주요 메뉴"
          className="flex gap-4 text-sm font-medium sm:gap-8 sm:text-base"
        >
          {MENU.map(({ href, label }) => (
            <Link key={href} href={href} className="py-2 hover:text-accent">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
