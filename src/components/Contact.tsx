import React, { useState } from 'react';
import '../assets/styles/Contact.scss';
import emailjs from '@emailjs/browser';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';

// Fill these in from your EmailJS dashboard. The public key is meant to be
// used in the browser; restrict it to your site's domain in the dashboard.
const EMAILJS_SERVICE_ID = 'service_qwzp2yd';
const EMAILJS_TEMPLATE_ID = 'template_mm2mg69';
const EMAILJS_PUBLIC_KEY = '5jYbcytfwEPjnA8e8';

type Status = 'idle' | 'sending' | 'success' | 'error';

function Contact() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const [status, setStatus] = useState<Status>('idle');

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nameMissing = name.trim() === '';
    const emailMissing = email.trim() === '';
    const messageMissing = message.trim() === '';

    setNameError(nameMissing);
    setEmailError(emailMissing);
    setMessageError(messageMissing);

    if (nameMissing || emailMissing || messageMissing) return;

    setStatus('sending');
    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { name: name.trim(), email: email.trim(), message: message.trim() },
        EMAILJS_PUBLIC_KEY,
      )
      .then(
        () => {
          setStatus('success');
          setName('');
          setEmail('');
          setMessage('');
        },
        () => {
          setStatus('error');
        },
      );
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Contact Me</h1>
          <p>I'm open to roles in process digitalization, data engineering and BI. Send me a message and I'll get back to you.</p>
          <Box
            component="form"
            noValidate
            autoComplete="off"
            className='contact-form'
            onSubmit={sendEmail}
          >
            <div className='form-flex'>
              <TextField
                required
                id="contact-name"
                label="Your Name"
                placeholder="What's your name?"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                error={nameError}
                helperText={nameError ? "Please enter your name" : ""}
              />
              <TextField
                required
                id="contact-email"
                label="Email / Phone"
                placeholder="How can I reach you?"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                error={emailError}
                helperText={emailError ? "Please enter your email or phone number" : ""}
              />
            </div>
            <TextField
              required
              id="contact-message"
              label="Message"
              placeholder="Send me any inquiries or questions"
              multiline
              rows={10}
              className="body-form"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
              }}
              error={messageError}
              helperText={messageError ? "Please enter the message" : ""}
            />
            <Button
              type="submit"
              variant="contained"
              endIcon={<SendIcon />}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending...' : 'Send'}
            </Button>
            {status === 'success' && (
              <Alert severity="success">Thanks! Your message has been sent.</Alert>
            )}
            {status === 'error' && (
              <Alert severity="error">Something went wrong. Please try again or email me directly.</Alert>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;