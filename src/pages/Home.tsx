import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import PhoneImage from '../components/PhoneImage'
import FactCard, { yearsSinceInvention } from '../components/FactCard'
import oldPhone from '../assets/early-telephone.svg'

function Home() {
  return (
    <main className="container">
      <PageHeader title="The Invention of the Telephone" subtitle="An invention that changed the way people communicate" />
      <section className="two-columns">
        <PhoneImage src={oldPhone} caption="Illustration of an early telephone" />
        <div>
          <h2>What is the telephone?</h2>
          <p>The telephone is an invention that allows people to speak to each other over a distance. Before telephones became common, people often had to send letters or telegraph messages.</p>
          <p>Alexander Graham Bell is widely credited with the telephone. He received a patent in <strong>1876</strong>, and he successfully sent speech to his assistant Thomas Watson that same year.</p>
          <Link className="button" to="/history">Read the history</Link>
        </div>
      </section>
      <section className="facts" aria-label="Telephone facts">
        <FactCard heading="Year patented" value="1876" />
        <FactCard heading="Inventor credited" value="A. G. Bell" />
        <FactCard heading="Years since 1876" value={String(yearsSinceInvention(1876))} />
      </section>
    </main>
  )
}

export default Home