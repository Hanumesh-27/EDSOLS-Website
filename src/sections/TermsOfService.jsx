import Navbar from '../components/Navbar'
import Footer from './Footer'
import '../styles/TermsOfService.css'

const terms = [
  {
    title: 'Acceptance of Terms',
    description:
      'By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.',
  },
  {
    title: 'Description of Service',
    description:
      'EDSOLS INNOVATIONS PRIVATE LIMITED provides users with access to a rich collection of resources, including various communications tools, forums, shopping services, and personalized content, which may be accessed through any various medium or device now known or hereafter developed.',
  },
  {
    title: 'Privacy Policy',
    description:
      'Registration data and certain other information about you are subject to our applicable privacy policy. For more information, please see our full Privacy Policy on the Privacy Policy page.',
  },
  {
    title: 'User Conduct',
    description:
      'You understand that all information, data, text, software, music, sound, photographs, graphics, video, messages, tags, or other materials, whether publicly posted or privately transmitted, are the sole responsibility of the person from whom such Content originated.',
  },
  {
    title: 'Modifications to Service',
    description:
      'EDSOLS reserves the right at any time and from time to time to modify or discontinue, temporarily or permanently, the Service (or any part thereof) with or without notice.',
  },
]

function TermsOfService() {
  return (
    <main className="terms-page">
      <Navbar />

      <section className="terms-content">
        <div className="terms-container">
          <span className="terms-eyebrow">LEGAL</span>
          <h1>Terms of Service</h1>

          <div className="terms-list">
            {terms.map((term, index) => (
              <article className="terms-item" key={term.title}>
                <h2>
                  <span>{index + 1}.</span> {term.title}
                </h2>
                <p>{term.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default TermsOfService
