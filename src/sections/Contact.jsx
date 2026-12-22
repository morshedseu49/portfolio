import { contactInfo } from '../data/contact';

const [email, ...others] = contactInfo;

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="plaid" aria-hidden="true" />
      <div className="wrap">
        <h2>Let's work together</h2>
        <p className="lede">Have a project in mind or a role to fill? I'd love to hear from you.</p>
        <a className="contact-email" href={email.href}>{email.value}</a>
        <dl className="contact-list">
          {others.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>
                <a
                  href={item.href}
                  {...(item.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {item.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
