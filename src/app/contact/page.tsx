import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, MapPin, Phone, Mail, Clock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
        <div className="bg-blue-900 text-white py-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <Link href="/" className="inline-flex items-center text-blue-200 hover:text-white mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Link>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
                <p className="text-xl text-blue-100 max-w-2xl">
                    Get in touch with us for any queries, assistance, or feedback.
                </p>
            </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Municipal Headquarters</h2>
                        <p className="text-slate-600">
                             Central administrative building for all civic services and governance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <Card className="p-6 flex items-start space-x-4 border-slate-200 shadow-sm">
                            <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">Address</h3>
                                <p className="text-slate-600 mt-1">
                                    Civic Ward Portal HQ,
                                    Virar West, Dist. Palghar,
                                    Maharashtra - 401303
                                </p>
                            </div>
                        </Card>

                        <Card className="p-6 flex items-start space-x-4 border-slate-200 shadow-sm">
                            <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">Phone Numbers</h3>
                                <p className="text-slate-600 mt-1">
                                    General Enquiry: <span className="font-semibold">022-25012345</span><br />
                                    Toll Free: <span className="font-semibold">1800-233-4567</span>
                                </p>
                            </div>
                        </Card>

                        <Card className="p-6 flex items-start space-x-4 border-slate-200 shadow-sm">
                            <div className="bg-green-100 p-3 rounded-full text-green-600">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">Email</h3>
                                <p className="text-slate-600 mt-1">
                                    info@vvcmc.in<br />
                                    support@vvcmc.in
                                </p>
                            </div>
                        </Card>

                        <Card className="p-6 flex items-start space-x-4 border-slate-200 shadow-sm">
                            <div className="bg-purple-100 p-3 rounded-full text-purple-600">
                                <Clock className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">Office Hours</h3>
                                <p className="text-slate-600 mt-1">
                                    Monday - Saturday: 9:30 AM - 6:00 PM<br />
                                    Sunday: Closed
                                </p>
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Enquiry Form */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 h-fit">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="first-name">First name</Label>
                                <Input id="first-name" placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="last-name">Last name</Label>
                                <Input id="last-name" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" placeholder="john@example.com" type="email" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="subject">Subject</Label>
                             <Input id="subject" placeholder="General Enquiry" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea className="min-h-[150px]" id="message" placeholder="How can we help you?" />
                        </div>
                        <Button className="w-full bg-blue-900 hover:bg-blue-800 h-12 text-lg">
                            Send Message
                        </Button>
                    </form>
                </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="mt-12 rounded-2xl overflow-hidden h-96 bg-slate-200 relative border border-slate-300 shadow-inner">
                 <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-semibold text-lg">
                     <MapPin className="w-8 h-8 mr-2" /> Google Map Embed Placeholder
                 </div>
            </div>
        </div>
    </div>
  )
}
