'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav(){
  const pathname = usePathname();
  const Item = ({href,label}:{href:string,label:string}) => (
    <Link href={href} className={`px-3 py-2 rounded-xl ${pathname===href?'bg-neutral-200 dark:bg-neutral-800':'hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}>{label}</Link>
  );
  return (
    <nav className="flex items-center gap-2 p-2 border-b border-neutral-200 dark:border-neutral-800">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Item href="/" label="Dashboard" />
          <Item href="/vehicles" label="Vehicles" />
          <Item href="/inspections" label="Inspections" />
          <Item href="/repairs" label="Repairs" />
        </div>
        <a href="/login" className="px-3 py-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800">Log in</a>
      </div>
    </nav>
  );
}
