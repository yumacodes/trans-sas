import type { ReactNode } from 'react'
import { PageHeader } from '@/components/site/layout'
import { COMPANY } from '@/lib/company'
import { usePageMeta } from '@/lib/use-page-meta'

/** The date the text below last changed. Update it with every change to either page. */
const UPDATED = '14 December 2026'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className='space-y-4'>
      <h2 className='text-[22px] font-medium text-ink'>{title}</h2>
      <div className='space-y-4 text-[16px] leading-[1.75] text-ink/85 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2'>{children}</div>
    </section>
  )
}

function Body({ children }: { children: ReactNode }) {
  return (
    <div className='frame max-w-3xl space-y-12 py-16 lg:py-20'>
      {children}
      <p className='text-[14px] text-muted'>Last updated {UPDATED}.</p>
    </div>
  )
}

const contact = (
  <>
    email <a className='text-accent underline' href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>, call {COMPANY.phones[0]}, or write to us at{' '}
    {COMPANY.address}
  </>
)

export function PrivacyPage() {
  usePageMeta({ title: 'Privacy policy', description: `How ${COMPANY.legalName} handles personal information from this website and the Trans-Sas Shop app.` })
  return (
    <>
      <PageHeader eyebrow='Legal' title='Privacy policy' lead={`How ${COMPANY.legalName} collects, uses and protects your information when you use this website or the Trans-Sas Shop mobile app.`} />
      <Body>
        <Section title='Who we are'>
          <p>
            {COMPANY.legalName} ("Trans-Sas", "we") is a medical equipment supplier in Accra, Ghana. We are responsible for the personal
            information described here. To ask about it, {contact}.
          </p>
        </Section>

        <Section title='What we collect'>
          <ul>
            <li>
              <strong>Account details</strong> (app): your email address, and if you choose to give them, your name, phone number,
              organisation, delivery address and tax or Ghana Card number. If you sign in with Apple, we receive an identifier from Apple
              and, if you share it, your name and email (which may be an Apple private relay address).
            </li>
            <li>
              <strong>Orders and requests</strong>: the products and quantities you ask for, delivery or pickup, your chosen payment
              method, your purchase-order reference and any notes. Website quote requests also include the name, email and phone number
              you type in.
            </li>
            <li>
              <strong>Sign-in records</strong> (app): the one-time codes we email you (stored only in scrambled form, and for 10 minutes),
              and for each signed-in device, its name and when it was last used.
            </li>
            <li>
              <strong>Technical logs</strong>: our servers briefly record requests (such as the time and address of a request) to keep the
              service secure and fix faults.
            </li>
          </ul>
          <p>
            Your cart and saved items are kept on your own device and are not sent to us until you place an order. We do not use
            advertising, tracking or analytics tools, and we do not sell or rent your information.
          </p>
        </Section>

        <Section title='How we use it'>
          <ul>
            <li>To sign you in, and to email you sign-in codes.</li>
            <li>To check your order, prepare your proforma invoice, take payment, and deliver or arrange pickup.</li>
            <li>To contact you about your orders and requests.</li>
            <li>To keep accounting and tax records that the law requires.</li>
            <li>To protect the service against misuse.</li>
          </ul>
          <p>We use your information because you ask us to supply you, to meet our legal obligations, and for these legitimate business purposes.</p>
        </Section>

        <Section title='Who we share it with'>
          <p>Only with the service providers that run our systems for us, under their own confidentiality and security terms:</p>
          <ul>
            <li>our hosting and database providers, which store the information on our behalf;</li>
            <li>our email provider, which delivers sign-in codes and order emails;</li>
            <li>Apple, if you choose Sign in with Apple;</li>
            <li>delivery partners, who receive only what they need to deliver your order.</li>
          </ul>
          <p>We may also disclose information where the law requires it, for example to tax authorities.</p>
        </Section>

        <Section title='How long we keep it'>
          <p>
            Your app account stays until you delete it. Sign-in codes expire after 10 minutes, and device sign-ins end after 90 days
            without use. Orders, proforma invoices and payment records are business records: we keep them for as long as accounting
            and tax law requires, even after you delete your account, but they are no longer linked to your app account.
          </p>
        </Section>

        <Section title='Your choices and rights'>
          <ul>
            <li>
              <strong>Delete your account</strong> at any time in the app: Account → Delete account. This removes your account, your
              saved details and your sign-ins straight away.
            </li>
            <li>
              <strong>See or correct</strong> your details in the app under Account → Your details, or ask us for a copy of what we hold.
            </li>
            <li>Ask us to stop using your information, or complain about how we handled it.</li>
          </ul>
          <p>
            Under Ghana's Data Protection Act, 2012 (Act 843) you can also complain to the Data Protection Commission. To use any of these
            rights, {contact}.
          </p>
        </Section>

        <Section title='Security'>
          <p>
            Information travels encrypted between your device and our servers. Access inside Trans-Sas is limited to staff who need it
            for their work, and every staff action on an order is recorded. No system is perfectly secure, but we will tell you and the
            authorities if a breach puts your information at risk.
          </p>
        </Section>

        <Section title='Children'>
          <p>Our shop is for businesses, health professionals and adults. We do not knowingly collect information from children under 18.</p>
        </Section>

        <Section title='Changes'>
          <p>If we change this policy, we will update this page and its date. Important changes will also be shown in the app.</p>
        </Section>
      </Body>
    </>
  )
}

export function TermsPage() {
  usePageMeta({ title: 'Terms of sale', description: `The terms on which ${COMPANY.legalName} sells through this website and the Trans-Sas Shop app.` })
  return (
    <>
      <PageHeader eyebrow='Legal' title='Terms of sale' lead='The terms that apply when you order from Trans-Sas through this website or the Trans-Sas Shop app.' />
      <Body>
        <Section title='Placing an order'>
          <p>
            An order or quote request you send is an offer to buy. It becomes a contract only when we confirm it by sending you a
            proforma invoice. Before then we may change prices, quantities or delivery terms, or decline the order, and we will tell
            you why.
          </p>
        </Section>

        <Section title='Prices'>
          <p>
            Prices are in Ghana cedis and exclude VAT and levies, which are added at the rates in force. Totals shown before
            confirmation are estimates. The proforma invoice states the final price, which holds for the period shown on it.
          </p>
        </Section>

        <Section title='Payment'>
          <p>
            Nothing is charged when you place an order. You pay after we confirm it, by Mobile Money, bank transfer, cheque or on
            delivery, as agreed on the proforma invoice. We supply once payment is received, unless the proforma says otherwise.
          </p>
        </Section>

        <Section title='Delivery and pickup'>
          <p>
            Delivery areas, charges and timing are confirmed on your proforma. {COMPANY.deliveryNote} Please check goods on arrival and
            tell us within 48 hours about anything damaged, missing or wrong.
          </p>
        </Section>

        <Section title='Warranty and returns'>
          <p>
            Equipment carries the warranty stated on the product or the proforma invoice. Consumables and items made or ordered
            specially for you can be returned only if they are faulty or not what you ordered. To report a fault or arrange a return,{' '}
            {contact}.
          </p>
        </Section>

        <Section title='Using the app and website'>
          <p>
            Keep access to your email account secure, since sign-in codes are sent there. Do not misuse the service or place orders you
            do not intend to complete. Product photos and descriptions are a guide; the specification on the proforma invoice applies.
          </p>
        </Section>

        <Section title='Law'>
          <p>These terms are governed by the laws of Ghana. Nothing in them limits rights you have under consumer protection law.</p>
        </Section>
      </Body>
    </>
  )
}
