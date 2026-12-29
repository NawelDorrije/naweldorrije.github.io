import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from '../components/ContactForm';
import { I18nProvider } from '../i18n/I18nProvider';
import { validate, buildSubject, EMPTY } from '../lib/contact';

const setup = (props: Parameters<typeof ContactForm>[0] = {}) =>
  render(
    <I18nProvider>
      <ContactForm minFillMs={0} {...props} />
    </I18nProvider>,
  );

async function fill(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Full name'), 'Ada Recruiter');
  await user.type(screen.getByLabelText('Email'), 'ada@cloudcorp.example');
  await user.click(screen.getByRole('radio', { name: 'Job Opportunity' }));
  await user.type(screen.getByLabelText('Message'), 'Hello Nawel, we would like to talk about a PFE position.');
}

afterEach(() => vi.restoreAllMocks());

describe('contact form validation', () => {
  it('requires name, email and a real message — four fields only', () => {
    expect(Object.keys(EMPTY)).toEqual(['name', 'email', 'type', 'message']);
    expect(validate(EMPTY)).toMatchObject({ name: 'errRequired', email: 'errRequired', message: 'errRequired' });
    expect(validate({ ...EMPTY, name: 'A', email: 'nope', message: 'short' })).toMatchObject({ email: 'errEmail', message: 'errShort' });
    expect(validate({ ...EMPTY, name: 'A', email: 'a@b.co', message: 'x'.repeat(30) })).toEqual({});
    expect(validate({ ...EMPTY, name: 'A', email: 'a@b.co', type: 'spam', message: 'x'.repeat(30) })).toEqual({ type: 'errRequired' });
  });

  it('generates the email subject from the opportunity type and the name', () => {
    expect(buildSubject({ ...EMPTY, name: '  Ada Recruiter ' })).toBe('[Portfolio] PFE Internship — Ada Recruiter');
    expect(buildSubject({ ...EMPTY, name: 'Ada', type: 'job' })).toBe('[Portfolio] Job Opportunity — Ada');
  });
});

describe('contact form', () => {
  it('says so and never pretends to send when Formspree is not configured', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    setup({ formspreeId: '' });
    expect(screen.getByRole('note')).toHaveTextContent('not active yet');
    expect(screen.getByRole('button', { name: /Send message/ })).toBeDisabled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('shows field errors and does not submit invalid data', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    setup({ formspreeId: 'testform' });
    await user.type(screen.getByLabelText('Email'), 'not-an-email');
    await user.click(screen.getByRole('button', { name: /Send message/ }));
    expect(screen.getAllByText('This field is required.').length).toBeGreaterThan(0);
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByLabelText('Full name')).toHaveAttribute('aria-invalid', 'true');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('posts to Formspree and confirms success', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{"ok":true}', { status: 200 }));
    setup({ formspreeId: 'testform' });
    await fill(user);
    await user.click(screen.getByRole('button', { name: /Send message/ }));
    expect(await screen.findByRole('status')).toHaveTextContent('your message has been sent');
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe('https://formspree.io/f/testform');
    const body = JSON.parse(String((init as RequestInit).body));
    expect(body).toMatchObject({ name: 'Ada Recruiter', email: 'ada@cloudcorp.example', opportunity: 'job' });
    expect(body).not.toHaveProperty('company');
    expect(body).not.toHaveProperty('subject');
    expect(screen.getByLabelText('Full name')).toHaveValue('');
  });

  it('reports a failure and offers the direct email', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}', { status: 500 }));
    setup({ formspreeId: 'testform' });
    await fill(user);
    await user.click(screen.getByRole('button', { name: /Send message/ }));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('could not be sent');
    expect(alert.querySelector('a')).toHaveAttribute('href', 'mailto:dorrijenawel@gmail.com');
    expect(screen.getByLabelText('Full name')).toHaveValue('Ada Recruiter');
  });

  it('shows a loading state while sending and blocks double submission', async () => {
    const user = userEvent.setup();
    let resolve!: (r: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockReturnValue(new Promise<Response>((r) => (resolve = r)));
    setup({ formspreeId: 'testform' });
    await fill(user);
    await user.click(screen.getByRole('button', { name: /Send message/ }));
    const busy = screen.getByRole('button', { name: /Sending/ });
    expect(busy).toBeDisabled();
    expect(screen.getByLabelText('Full name')).toHaveAttribute('readonly');
    await user.click(busy);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    resolve(new Response('{"ok":true}', { status: 200 }));
    expect(await screen.findByRole('status')).toHaveTextContent('your message has been sent');
    const body = JSON.parse(String((fetchSpy.mock.calls[0]![1] as RequestInit).body));
    expect(body).toMatchObject({ _replyto: 'ada@cloudcorp.example', _gotcha: '', _subject: '[Portfolio] Job Opportunity — Ada Recruiter' });
  });

  it('maps a Formspree email rejection to the email field', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ errors: [{ field: 'email', code: 'TYPE_EMAIL', message: 'should be an email' }] }), { status: 422 }),
    );
    setup({ formspreeId: 'testform' });
    await fill(user);
    await user.click(screen.getByRole('button', { name: /Send message/ }));
    expect(await screen.findByRole('alert')).toHaveTextContent('could not be sent');
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  });

  it('shows the French messages when the language is French', async () => {
    localStorage.setItem('nd-lang', 'fr');
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{"ok":true}', { status: 200 }));
    setup({ formspreeId: 'testform' });
    await user.click(screen.getByRole('button', { name: /Envoyer le message/ }));
    expect(screen.getAllByText('Ce champ est obligatoire.').length).toBeGreaterThan(0);
    localStorage.removeItem('nd-lang');
  });

  it('silently drops bot submissions caught by the honeypot', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const { container } = setup({ formspreeId: 'testform' });
    await fill(user);
    (container.querySelector('input[name="_gotcha"]') as HTMLInputElement).value = 'http://spam.example';
    await user.click(screen.getByRole('button', { name: /Send message/ }));
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
