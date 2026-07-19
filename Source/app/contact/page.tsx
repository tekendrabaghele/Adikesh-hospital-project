import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Adikesh Multispeciality Hospital",
  description: "Get in touch with us for queries and support.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-xl text-muted-foreground">We are here to help you 24/7.</p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Phone className="w-6 h-6 text-primary" />
              <CardTitle>Phone & Emergency</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-2">
              <p>Emergency: +91 98765 43210</p>
              <p>Ambulance: +91 98765 43211</p>
              <p>General Enquiries: +91 80000 00000</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <MapPin className="w-6 h-6 text-primary" />
              <CardTitle>Location</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>Adikesh Healthcare Campus,</p>
              <p>Medical Center Road, Phase 1,</p>
              <p>Mumbai, Maharashtra 400001, India</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Mail className="w-6 h-6 text-primary" />
              <CardTitle>Email</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>support@adikesh-hospital.com</p>
            </CardContent>
          </Card>
        </div>

        <Card className="h-full">
          <CardHeader>
            <CardTitle className="text-2xl">Send us a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-medium">Full Name</label>
                <Input id="contact-name" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-medium">Email Address</label>
                <Input id="contact-email" type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
                <textarea 
                  id="contact-message"
                  className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="How can we help you?"
                />
              </div>
              <Button type="button" className="w-full">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
