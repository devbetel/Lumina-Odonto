import { AosProvider } from './components/AosProvider'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { NoticeBar } from './components/layout/NoticeBar'
import { WhatsAppFab } from './components/layout/WhatsAppFab'
import { Clinic } from './components/sections/Clinic'
import { Contact } from './components/sections/Contact'
import { Faq } from './components/sections/Faq'
import { FinalCta } from './components/sections/FinalCta'
import { FirstVisit } from './components/sections/FirstVisit'
import { Gallery } from './components/sections/Gallery'
import { Hero } from './components/sections/Hero'
import { Team } from './components/sections/Team'
import { Testimonials } from './components/sections/Testimonials'
import { Treatments } from './components/sections/Treatments'
import { TrustBar } from './components/sections/TrustBar'

export default function App() {
  return (
    <AosProvider>
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>

      <NoticeBar />
      <Header />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
       <TrustBar />
        <Treatments />
        <Clinic />
        <FirstVisit />
        <Team />
        <Testimonials />
        <Gallery />
        <Faq />
        <Contact />
        <FinalCta />
      </main>

      <Footer />
      <WhatsAppFab />
    </AosProvider>
  )
}
