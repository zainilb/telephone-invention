import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import PhoneImage from '../components/PhoneImage'
import modernPhone from '../assets/modern-phone.svg'

function Importance() {
  return (
    <main className="container">
      <PageHeader title="Why the Telephone Is Important" subtitle="A simple idea that shaped the modern world" />
      <section className="two-columns">
        <PhoneImage src={modernPhone} caption="Illustration of a modern smartphone" />
        <div>
          <h2>How did it change our lives?</h2>
          <p>Telephones made communication faster. Instead of waiting for a letter, people could hear another person's voice right away, even from far away.</p>
          <ul className="benefits">
            <li><strong>Families:</strong> People can stay connected across cities and countries.</li>
            <li><strong>Emergencies:</strong> People can quickly call for help.</li>
            <li><strong>Businesses:</strong> Employees and customers can communicate more easily.</li>
            <li><strong>Modern technology:</strong> Telephones eventually developed into mobile phones and smartphones.</li>
          </ul>
          <p>Today, the telephone is still one of the most important ways we communicate.</p>
          <Link className="button" to="/">Back to Home</Link>
        </div>
      </section>
    </main>
  )
}

export default Importance