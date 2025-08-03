import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { PhoneIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/outline'

export default function Home() {
  return (
    <>
      <Head>
        <title>Jolaba Police Department - Miami, FL | (407) 792-0536</title>
        <meta name="description" content="Create your own website from scratch and attract clients! Join Jolaba Police Department in Miami, Florida." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Image 
                src="/images/miami_logo.png" 
                alt="Miami Logo" 
                width={180} 
                height={60}
                className="h-12 w-auto"
              />
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="#home" className="text-gray-700 hover:text-blue-600 font-medium">HOME</Link>
              <Link href="#career" className="text-gray-700 hover:text-blue-600 font-medium">YOUR CAREER</Link>
              <Link href="#recruiting" className="text-gray-700 hover:text-blue-600 font-medium">RECRUITING</Link>
              <Link href="#contacts" className="text-gray-700 hover:text-blue-600 font-medium">CONTACTS</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-gray-900">
        <div className="absolute inset-0 bg-black/40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/main_bg.png')"
          }}
        ></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-6xl md:text-7xl font-bold uppercase mb-6 text-white">
            Jolaba Police Department
          </h1>
          <div className="text-lg md:text-xl mb-8 opacity-80">
            <p>191 NE 75th St, Miami, FL 33138, US</p>
            <p>(407) 792-0536</p>
          </div>
          <Link 
            href="#contacts"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 text-lg uppercase tracking-wide transition-colors"
          >
            Consultation
          </Link>
        </div>
      </section>

      {/* Career Section */}
      <section id="career" className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold uppercase mb-8 text-center md:text-left">
                Accelerate Your Career
              </h2>
              <ul className="space-y-4 text-gray-200">
                <li>• Receive up to $6,000 for 5+ years of sworn law enforcement experience. Cash incentives for less experience as well</li>
                <li>• We offer competitive salaries and benefits, and incentives</li>
                <li>• Take home vehicle for officers who live in town and within 40 miles of headquarters</li>
                <li>• HPD invests in our recruits, and pays officers-in-training a full-time salary while they attend the Police Academy</li>
                <li>• Cost of Living Comparison Calculator</li>
              </ul>
            </div>
            <div>
              <Image 
                src="/images/police_car.jpg" 
                alt="Police Car" 
                width={600} 
                height={400}
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-blue-600 text-5xl mb-4">🏠</div>
              <h3 className="font-bold text-sm uppercase mb-2">#16 OF 181</h3>
              <p className="text-sm font-bold text-blue-600">Best suburbs to Live in Miami</p>
            </div>
            <div className="p-6">
              <div className="text-blue-600 text-5xl mb-4">👨‍👩‍👧‍👦</div>
              <h3 className="font-bold text-sm uppercase mb-2">#11 OF 52</h3>
              <p className="text-sm font-bold text-blue-600">Best suburbs to Raise a Family in Miami</p>
            </div>
            <div className="p-6">
              <div className="text-blue-600 text-5xl mb-4">🎓</div>
              <h3 className="font-bold text-sm uppercase mb-2">#12 OF 181</h3>
              <p className="text-sm font-bold text-blue-600">Best suburbs for Young Professionals in Miami</p>
            </div>
            <div className="p-6">
              <div className="text-blue-600 text-5xl mb-4">🏫</div>
              <h3 className="font-bold text-sm uppercase mb-2">#9 OF 532</h3>
              <p className="text-sm font-bold text-blue-600">Best high school in FL: Miami</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recruiting Section */}
      <section id="recruiting" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold uppercase mb-8">Recruiting</h2>
              <div className="space-y-4 text-gray-700">
                <p>We are looking for service-minded, diverse, problem solvers with a desire to affect positive change within our community. We offer a wealth of training opportunities in areas such as traffic enforcement, narcotics investigation, crime scene processing, community affairs, law, investigations, crime prevention and much more.</p>
                <p>Many of our officers and detectives participate in specialized units or operations such as criminal investigations, drug interdiction, traffic enforcement, K-9 operations, SWAT, Crisis Negotiations, School Resource Officers, Federal Task Force Officers, family violence work, and targeted crimes such as retail theft. Our career advancement opportunities allow HPD officers to go as far as their determination will take them.</p>
              </div>
            </div>
            <div>
              <Image 
                src="/images/court_rules.jpg" 
                alt="Court Rules" 
                width={600} 
                height={400}
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold uppercase mb-8 border-b-4 border-blue-600 inline-block pb-2">
            Start Your Journey to Wear the HPD Badge
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto">
            Ready to be part of a Police Academy comprised of one team of professionals pursuing excellence and continuous improvement, striving to make a positive difference to achieve a safer Miami?
          </p>
        </div>
      </section>

      {/* Career Paths Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-4">New to Law Enforcement?</h3>
              <h2 className="text-3xl font-bold mb-6 border-b-4 border-blue-600 inline-block pb-2">Police Cadet</h2>
              <p className="text-gray-700">Are you ready to make a difference in your community?</p>
            </div>
            <div className="text-center">
              <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-4">Already a Sworn Officer?</h3>
              <h2 className="text-3xl font-bold mb-6 border-b-4 border-blue-600 inline-block pb-2">Lateral Entry</h2>
              <p className="text-gray-700">Are you ready to work alongside officers with honor, professionalism and dedication?</p>
            </div>
            <div className="text-center">
              <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-4">Already Have Your BLET?</h3>
              <h2 className="text-3xl font-bold mb-6 border-b-4 border-blue-600 inline-block pb-2">Intermediate</h2>
              <p className="text-gray-700">Are you ready to take the next step in your law enforcement career?</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacts" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <PhoneIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-sm uppercase mb-2">Phone Number</h3>
              <a href="tel:+14077920536" className="text-blue-600 font-bold hover:underline">
                +1 407 792 0536
              </a>
            </div>
            <div className="p-6">
              <MapPinIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-sm uppercase mb-2">Address</h3>
              <p className="text-blue-600 font-bold">191 NE 75th St, Miami, FL 33138</p>
            </div>
            <div className="p-6">
              <ClockIcon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-sm uppercase mb-2">Working Hours</h3>
              <p className="text-blue-600 font-bold">24/7 - Always Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-8 bg-white text-center">
        <div className="container mx-auto px-4">
          <p className="text-gray-700">Community Supported. Community Focused.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-blue-900 text-center">
        <div className="container mx-auto px-4">
          <p className="text-gray-200">© 2023 All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}