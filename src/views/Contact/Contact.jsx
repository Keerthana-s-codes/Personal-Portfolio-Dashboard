import { useState } from 'react'
import withFadeIn from '../../hoc/withFadeIn'
import Button from '../../components/Button/Button'
import styles from './Contact.module.scss'

const initialFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const initialErrors = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function ContactContent() {
  const [form, setForm] = useState(initialFormState)
  const [errors, setErrors] = useState(initialErrors)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = { ...initialErrors }
    let valid = true

    if (!form.name.trim()) {
      newErrors.name = 'Name is required'
      valid = false
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
      valid = false
    } else if (!validateEmail(form.email)) {
      newErrors.email = 'Please enter a valid email'
      valid = false
    }

    if (!form.subject.trim()) {
      newErrors.subject = 'Subject is required'
      valid = false
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required'
      valid = false
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
      valid = false
    }

    setErrors(newErrors)
    return valid
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    setForm(initialFormState)
    setErrors(initialErrors)
  }

  return (
    <div className={styles.contact}>
      <h1 className={styles.pageTitle}>Get In Touch</h1>
      <p className={styles.subtitle}>
        Open to internships and full-time opportunities. Reach out at{' '}
        <a href="mailto:keerthanas1824@gmail.com">keerthanas1824@gmail.com</a> or use the form below.
      </p>

      {submitted ? (
        <div className={styles.successMessage}>
          <span className={styles.successIcon}>✓</span>
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. I'll get back to you soon.</p>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className={errors.name ? styles.error : ''}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <span className={styles.errorText}>{errors.name}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className={errors.email ? styles.error : ''}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <span className={styles.errorText}>{errors.email}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder="Project inquiry"
              className={errors.subject ? styles.error : ''}
              aria-invalid={!!errors.subject}
            />
            {errors.subject && (
              <span className={styles.errorText}>{errors.subject}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              rows={5}
              className={errors.message ? styles.error : ''}
              aria-invalid={!!errors.message}
            />
            {errors.message && (
              <span className={styles.errorText}>{errors.message}</span>
            )}
          </div>

          <Button type="submit" variant="primary" size="large" fullWidth>
            Send Message
          </Button>
        </form>
      )}
    </div>
  )
}

const Contact = withFadeIn(ContactContent)
export default Contact
