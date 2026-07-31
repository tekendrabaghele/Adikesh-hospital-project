import Link from "next/link"
import { Activity, Phone, Mail, MapPin } from "lucide-react"
import prisma from "@/utils/db"
import { unstable_cache } from "next/cache"
import { Logo } from "@/components/ui/Logo"

const getCachedDepartments = unstable_cache(
  async () => {
    return prisma.department.findMany({
      orderBy: { name: 'asc' },
      take: 4,
    });
  },
  ['footer-departments'],
  { revalidate: 3600 }
);

export async function Footer() {
  const departments = await getCachedDepartments();

  return (
    <footer className="border-t bg-muted/40">
      <div className="container px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 outline-none">
              <Logo size="sm" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Providing world-class healthcare with compassion. Multi-speciality services equipped with state-of-the-art technology.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/doctors" className="hover:text-primary transition-colors">Find a Doctor</Link></li>
              <li><Link href="/appointments" className="hover:text-primary transition-colors">Book Appointment</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Departments</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {departments.length > 0 ? (
                departments.map(dept => (
                  <li key={dept.id}>
                    <Link href="/departments" className="hover:text-primary transition-colors">
                      {dept.name}
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li><Link href="/departments" className="hover:text-primary transition-colors">Cardiology</Link></li>
                  <li><Link href="/departments" className="hover:text-primary transition-colors">Neurology</Link></li>
                  <li><Link href="/departments" className="hover:text-primary transition-colors">Orthopedics</Link></li>
                  <li><Link href="/departments" className="hover:text-primary transition-colors">Pediatrics</Link></li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>123 Health Avenue, Medical District, City - 400001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>contact@adikesh.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Adikesh Multispeciality Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
