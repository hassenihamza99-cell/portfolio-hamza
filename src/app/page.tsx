import Hero from '@/components/Hero'
import Nav from '@/components/Nav'
import Philosophy from '@/components/Philosophy'
import Expertise from '@/components/Expertise'
import Results from '@/components/Results'
import Content from '@/components/Content'
import Approach from '@/components/Approach'
import Tools from '@/components/Tools'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Nav />
      <Philosophy />
      <Expertise />
      <Results />
      <Content />
      <Approach />
      <Tools />
      <CTA />
      <Footer />
    </main>
  )
}
