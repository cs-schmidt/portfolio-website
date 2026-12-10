import { useState } from 'react';
import { FaCommentDots, FaPaperPlane } from 'react-icons/fa6';

import contactGraphic from './contact-graphic.svg';

import './styles.scss';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  // 'idle' | 'submitting' | 'success' | 'error'
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('submitting');

    // TODO: Confirm if access key is present.

    const formData = new FormData(event.target);
    formData.append('access_key', process.env.WEB3FORM_ACCESS_KEY);
    formData.append('name', name.trim());
    formData.set('email', email.trim());
    formData.set('message', message.trim());

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const responseData = await response.json();

      if (responseData.success) {
        setStatus('success');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__content">
        <h2 className="contact__heading">
          <FaCommentDots className="contact__heading-icon" aria-hidden="true" />
          <span className="contact__heading-text">
            <span className="accent">Con</span>tact
          </span>
        </h2>

        <div className="contact__form-wrapper">
          <h3 className="contact__form-heading">Have a project in mind?</h3>

          <div className="contact__form-body">
            <img className="contact__form-graphic" src={contactGraphic} alt="" />

            <form className="contact__form" onSubmit={handleSubmit}>
              {/* Honeypot spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                style={{ display: 'none' }}
              />

              <div className="contact__form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={status === 'submitting'}
                  required
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === 'submitting'}
                  required
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={status === 'submitting'}
                  required
                />
              </div>

              <button
                className="contact__form-button"
                type="submit"
                disabled={status === 'submitting'}
              >
                <span>{status === 'submitting' ? 'Sending...' : 'Submit'}</span>
                <FaPaperPlane aria-hidden="true" />
              </button>

              {status === 'success' && (
                <p className="contact__form-feedback success" role="status">
                  Thanks! Your message has been sent.
                </p>
              )}

              {status === 'error' && (
                <p className="contact__form-feedback error" role="alert">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
