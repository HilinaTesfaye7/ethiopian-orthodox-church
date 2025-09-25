import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Church,
  Heart,
  Users,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Clock,
  Cross,
  HandIcon as Hands,
  BookOpen,
  Music,
  Baby,
  GraduationCap,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function EthiopianOrthodoxChurch() {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Cross className="h-8 w-8 text-amber-600" />
            <div>
              <h1 className="text-lg font-bold text-gray-900">St. Mary Ethiopian Orthodox Church</h1>
              <p className="text-xs text-gray-600">ቅድስት ማርያም ኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#about" className="text-sm font-medium hover:text-amber-600 transition-colors">
              About
            </Link>
            <Link href="#services" className="text-sm font-medium hover:text-amber-600 transition-colors">
              Services
            </Link>
            <Link href="#teams" className="text-sm font-medium hover:text-amber-600 transition-colors">
              Ministries
            </Link>
            <Link href="#charity" className="text-sm font-medium hover:text-amber-600 transition-colors">
              Charity
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-amber-600 transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200">
                  Welcome to Our Church Family
                </Badge>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl text-gray-900">
                  St. Mary Ethiopian Orthodox Church
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  A spiritual home where ancient traditions meet modern community. Join us in worship, fellowship, and
                  service to God and our neighbors.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
                  <Calendar className="mr-2 h-5 w-5" />
                  Service Times
                </Button>
                <Button size="lg" variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-50">
                  <Heart className="mr-2 h-5 w-5" />
                  Support Our Mission
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/cross.png?height=500&width=600"
                alt="Ethiopian Orthodox Church Interior"
                width={600}
                height={500}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">About Our Church</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rooted in ancient Christian traditions, we serve our community with love, faith, and dedication.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <Church className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Our Heritage</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  The Ethiopian Orthodox Tewahedo Church is one of the oldest Christian churches in the world, with a
                  rich history dating back to the 4th century.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Our Community</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We are a diverse community united in faith, supporting each other through worship, fellowship, and
                  shared commitment to serving God.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Heart className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  To spread the Gospel of Jesus Christ, preserve our Orthodox traditions, and serve our community
                  through acts of love and charity.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Service Times</h2>
            <p className="text-xl text-gray-600">Join us for worship and fellowship</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <Clock className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <CardTitle>Sunday Liturgy</CardTitle>
                <CardDescription>Main worship service</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-semibold text-lg">9:00 AM - 12:00 PM</p>
                <p className="text-gray-600 mt-2">Divine Liturgy in Ge'ez and Amharic</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="text-center">
                <BookOpen className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <CardTitle>Bible Study</CardTitle>
                <CardDescription>Weekly study sessions</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-semibold text-lg">Wednesday 7:00 PM</p>
                <p className="text-gray-600 mt-2">Interactive Bible study and discussion</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="text-center">
                <Cross className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <CardTitle>Evening Prayer</CardTitle>
                <CardDescription>Daily prayers</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-semibold text-lg">Daily 6:00 PM</p>
                <p className="text-gray-600 mt-2">Traditional evening prayers</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Teams/Ministries Section */}
      <section id="teams" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Our Ministry Teams</h2>
            <p className="text-xl text-gray-600">Dedicated servants working together to serve God and community</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Music className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Choir Ministry</CardTitle>
                <CardDescription>Leading worship through traditional hymns</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Our choir preserves and performs ancient Ethiopian Orthodox chants and hymns, enhancing our worship
                  experience with beautiful sacred music.
                </p>
                <Button variant="outline" size="sm">
                  Join Choir
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <GraduationCap className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Sunday School</CardTitle>
                <CardDescription>Teaching children and youth</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Dedicated teachers providing religious education to children and youth, helping them grow in faith and
                  understanding of Orthodox traditions.
                </p>
                <Button variant="outline" size="sm">
                  Volunteer
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Baby className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Women's Ministry</CardTitle>
                <CardDescription>Supporting mothers and families</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  A supportive community of women focused on spiritual growth, family support, and community outreach
                  programs.
                </p>
                <Button variant="outline" size="sm">
                  Get Involved
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Youth Ministry</CardTitle>
                <CardDescription>Engaging young adults in faith</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Dynamic programs for teenagers and young adults, including Bible study, fellowship activities, and
                  community service projects.
                </p>
                <Button variant="outline" size="sm">
                  Join Youth
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Hands className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Deacons</CardTitle>
                <CardDescription>Serving the liturgy and community</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Ordained servants assisting in liturgical services, pastoral care, and various church administrative
                  duties.
                </p>
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="h-10 w-10 text-amber-600 mb-2" />
                <CardTitle>Outreach Team</CardTitle>
                <CardDescription>Serving the broader community</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Coordinating community service projects, food drives, and support for those in need within and beyond
                  our congregation.
                </p>
                <Button variant="outline" size="sm">
                  Volunteer
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Charity Section */}
      <section id="charity" className="py-16 lg:py-24 bg-amber-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Charity & Outreach</h2>
            <p className="text-xl text-gray-600">Following Christ's call to serve those in need</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 mb-12">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-6 w-6 text-red-500" />
                  Food Assistance Program
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  We provide weekly food distributions to families in need, ensuring no one in our community goes
                  hungry.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Weekly food pantry every Saturday</li>
                  <li>• Emergency food assistance</li>
                  <li>• Holiday meal programs</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-blue-500" />
                  Education Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Supporting education through scholarships, school supplies, and tutoring programs for children in our
                  community.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Back-to-school supply drives</li>
                  <li>• Scholarship fund for higher education</li>
                  <li>• After-school tutoring programs</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">Support Our Mission</h3>
              <p className="text-gray-600">
                Your generous donations help us continue serving our community and spreading God's love.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3 mb-8">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-amber-600 mb-2">$25</div>
                <p className="text-sm text-gray-600">Feeds a family for a week</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-amber-600 mb-2">$50</div>
                <p className="text-sm text-gray-600">School supplies for a child</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-amber-600 mb-2">$100</div>
                <p className="text-sm text-gray-600">Monthly scholarship support</p>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
                Donate Online
              </Button>
              <Button size="lg" variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-50">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Contact Us</h2>
            <p className="text-xl text-gray-600">We'd love to hear from you and welcome you to our church family</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Get in Touch</CardTitle>
                  <CardDescription>Reach out to us for any questions or to learn more about our church</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-gray-600">123 Church Street, Your City, State 12345</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-600">(555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">info@stmaryeoc.org</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription>We'll get back to you as soon as possible</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="first-name" className="block text-sm font-medium mb-2">
                        First Name
                      </label>
                      <Input id="first-name" placeholder="Your first name" />
                    </div>
                    <div>
                      <label htmlFor="last-name" className="block text-sm font-medium mb-2">
                        Last Name
                      </label>
                      <Input id="last-name" placeholder="Your last name" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea id="message" placeholder="How can we help you?" rows={4} />
                  </div>
                  <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Cross className="h-6 w-6 text-amber-400" />
                <span className="font-bold">St. Mary EOC</span>
              </div>
              <p className="text-gray-400 text-sm">
                A spiritual home rooted in ancient Orthodox traditions, serving our community with love and faith.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="hover:text-white transition-colors">
                    Service Times
                  </Link>
                </li>
                <li>
                  <Link href="#teams" className="hover:text-white transition-colors">
                    Ministries
                  </Link>
                </li>
                <li>
                  <Link href="#charity" className="hover:text-white transition-colors">
                    Charity Work
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Ministries</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Choir Ministry</li>
                <li>Sunday School</li>
                <li>Women's Ministry</li>
                <li>Youth Ministry</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>123 Church Street</p>
                <p>Your City, State 12345</p>
                <p>(555) 123-4567</p>
                <p>info@stmaryeoc.org</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} St. Mary Ethiopian Orthodox Church. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
