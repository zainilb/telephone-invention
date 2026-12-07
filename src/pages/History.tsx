import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import PhoneImage from '../components/PhoneImage'
import oldPhone from '../assets/rotary-telephone.svg'

function History() {
  return (
    <main className="container">
      <PageHeader title="History of the Telephone" subtitle="From Bell's first experiments to everyday phone calls" />
      <section className="two-columns">
        <PhoneImage src={oldPhone} caption="Illustration of a rotary dial telephone" />
        <div>
          <h2>How did it begin?</h2>
          <p>Many inventors worked on ways to send sound through wires. Alexander Graham Bell received a U.S. telephone patent on <strong>March 7, 1876</strong>.</p>
          <p>On <strong>March 10, 1876</strong>, Bell made a successful telephone call to Thomas Watson. The experiment showed that a person's voice could travel through a wire as an electrical signal.</p>
          <h2>Important moments</h2>
          <ul className="timeline">
            <li><b>1876:</b> Bell's patent and successful experiment.</li>
            <li><b>Late 1800s:</b> Telephone networks began connecting more homes and businesses.</li>
            <li><b>1900s:</b> Rotary and push-button telephones became familiar household devices.</li>
            <li><b>Today:</b> Smartphones can make calls, send messages, and access the internet.</li>
          </ul>
          <Link className="button" to="/importance">Why it matters</Link>
        </div>
      </section>
    </main>
  )
}

export default History