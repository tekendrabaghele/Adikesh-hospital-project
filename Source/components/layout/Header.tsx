import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { getServerUser } from '@/lib/auth/server-user';

export async function Header() {
  const user = await getServerUser();

  const getRoleLinks = () => {
    if (!user) return [];
    switch (user.role) {
      case 'PATIENT':
        return [
          { href: '/patient/dashboard', label: 'Dashboard' },
          { href: '/book', label: 'Book Appointment' },
          { href: '/patient/reports', label: 'My Reports' },
        ];
      case 'DOCTOR':
        return [{ href: '/doctor/dashboard', label: 'Dashboard' }];
      case 'RECEPTIONIST':
        return [{ href: '/receptionist/dashboard', label: 'Dashboard' }];
      case 'LAB_TECH':
        return [{ href: '/lab/dashboard', label: 'Dashboard' }];
      case 'ADMIN':
        return [{ href: '/admin/dashboard', label: 'Dashboard' }];
      default:
        return [];
    }
  };

  const publicLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/doctors', label: 'Doctors' },
    { href: '/departments', label: 'Departments' },
    { href: '/contact', label: 'Contact' },
  ];

  const links = user ? getRoleLinks() : publicLinks;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <Logo className="w-10 h-10" />
          <span className="font-bold inline-block text-primary hidden sm:inline-block">Adikesh Clinic</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          {user ? (
            <form action="/api/auth/logout" method="POST" className="m-0">
              <Button variant="outline" size="sm" type="submit">
                Logout ({user.name})
              </Button>
            </form>
          ) : (
            <>
              <Link
                href="/book"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-3 py-2"
              >
                Book <span className="hidden sm:inline ml-1">Appointment</span>
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3 py-2"
              >
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
