
import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageHero, CtaBand } from '@/components/ui';
import { supabase } from '@/lib/supabase';

type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  service: string;
  message: string;
};

const initialForm: ContactFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  role: '',
  service: '',
  message: '',
};

const roles = [
  'Landlord / Property Owner',
  'Tenant',
  'Investor',
  'Diaspora Property Owner',
  'Property Developer',
  'Other',
];

const services = [
  'Property Management',
  'Leasing & Tenant Placement',
  'Landlord Advisory',
  'Tenant Advisory',
  'International Client Services',
  'Takeover Management',
  'Property Audit & Valuation',
  'General Enquiry',
];

export function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    try {
      const fullName =
        `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();

      // Store role and service in the existing objectives field.
      const objectives = [
        `Enquiry type: ${formData.role}`,
        `Service of interest: ${formData.service}`,
      ].join('\n');

      // Submit to the existing Murivest Public Website database.
      if (!supabase) {
        throw new Error('Supabase client is not configured');
      }

      const { data, error: submissionError } = await supabase.rpc(
        'submit_inquiry',
        {
          p_country_code: 'KE',
          p_name: fullName,
          p_email: formData.email.trim().toLowerCase(),
          p_phone: formData.phone.trim() || null,
          p_message: formData.message.trim(),
          p_investment_range: null,
          p_property_type: null,
          p_budget: null,
          p_objectives: objectives,
          p_page_url: window.location.href,
          p_referrer: document.referrer || null,
          p_source: 'lettings.murivest.com',
          p_medium: 'website',
          p_campaign: null,
        }
      );

      if (submissionError) {
        throw submissionError;
      }

      const result = data as {
        id?: string;
        reference?: string;
      } | null;

      setReference(result?.reference || '');
      setSubmitted(true);
      setFormData(initialForm);

    } catch (err) {
      console.error('Lettings contact submission failed:', err);

      setError(
        'We could not submit your enquiry. Please try again or contact our team directly.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo
        title="Contact Murivest Lettings"
        description="Contact Murivest Lettings for property management, leasing, landlord advisory and tenant placement services in Nairobi and Kenya."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <PageHero
        label="Contact"
        title="Speak with our team"
        subtitle="Whether you are a landlord, tenant, property owner or investor, we welcome the opportunity to discuss your property requirements."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <section className="section-padding py-20 bg-ivory-50">
        <div className="max-w-9xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-2xl text-navy-900 mb-6">
                Send us an enquiry
              </h2>

              {submitted ? (
                <div className="bg-white border border-gold-400/30 p-8 text-center">
                  <CheckCircle className="w-14 h-14 text-gold-500 mx-auto mb-5" />

                  <h3 className="font-serif text-2xl text-navy-900 mb-4">
                    Thank you for contacting us.
                  </h3>

                  <p className="text-stone-600 leading-relaxed mb-5">
                    Your enquiry has been successfully received by
                    Murivest Lettings. Our team will review your
                    requirements and contact you.
                  </p>

                  {reference && (
                    <p className="text-sm text-gold-600 font-medium mb-6">
                      Enquiry Reference: {reference}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setReference('');
                    }}
                    className="btn-primary"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="label-text text-stone-500 mb-2 block">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="John"
                        maxLength={60}
                        autoComplete="given-name"
                        required
                      />
                    </div>

                    <div>
                      <label className="label-text text-stone-500 mb-2 block">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Mwangi"
                        maxLength={60}
                        autoComplete="family-name"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="label-text text-stone-500 mb-2 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="john@example.com"
                        maxLength={254}
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div>
                      <label className="label-text text-stone-500 mb-2 block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="+254 700 000 000"
                        maxLength={40}
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label-text text-stone-500 mb-2 block">
                      I am a... *
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="">Select your category</option>
                      {roles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="label-text text-stone-500 mb-2 block">
                      Service of Interest *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="label-text text-stone-500 mb-2 block">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="input-field min-h-[150px] resize-y"
                      placeholder="Tell us about your property, location, requirements or the assistance you need..."
                      maxLength={5000}
                      required
                    />
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 text-sm">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Submitting Enquiry...' : 'Send Enquiry'}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-stone-400 text-center">
                    Your information will be handled confidentially.
                    Submitting an enquiry does not subscribe you to marketing
                    communications.
                  </p>
                </form>
              )}
            </div>

            {/* Contact Details */}
            <div>
              <h2 className="font-serif text-2xl text-navy-900 mb-6">
                Contact details
              </h2>

              <div className="space-y-6 mb-10">

                <div className="border-l border-gold-400/40 pl-5">
                  <div className="label-text text-gold-500 mb-1 flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" />
                    Phone
                  </div>
                  <a
                    href="tel:+254115277610"
                    className="text-lg text-navy-900 hover:text-navy-700"
                  >
                    +254 115 277 610
                  </a>
                </div>

                <div className="border-l border-gold-400/40 pl-5">
                  <div className="label-text text-gold-500 mb-1 flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </div>
                  <a
                    href="mailto:capital@murivest.com"
                    className="text-lg text-navy-900 hover:text-navy-700"
                  >
                    capital@murivest.com
                  </a>
                </div>

                <div className="border-l border-gold-400/40 pl-5">
                  <div className="label-text text-gold-500 mb-1 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" />
                    Office
                  </div>
                  <div className="text-lg text-navy-900">
                    Nairobi, Kenya
                  </div>
                </div>

                <div className="border-l border-gold-400/40 pl-5">
                  <div className="label-text text-gold-500 mb-1 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    Hours
                  </div>
                  <div className="text-lg text-navy-900">
                    Monday – Friday, 8:00 AM – 5:00 PM EAT
                  </div>
                </div>

              </div>

              <div className="bg-[#123D2B] p-8">
                <h3 className="font-serif text-xl text-ivory-50 mb-4">
                  Prefer to speak directly?
                </h3>

                <p className="text-sm text-ivory-200/70 leading-relaxed mb-6">
                  Our team is available during business hours to discuss
                  your property management, leasing or advisory needs.
                  Contact us directly for assistance.
                </p>

                <a href="tel:+254115277610" className="btn-gold w-full">
                  Call Now
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <CtaBand
        title="Need assistance with your property?"
        description="Speak with our team about property management, leasing and landlord advisory services."
        primaryLabel="Call Now"
        primaryLink="tel:+254115277610"
        secondaryLabel="Browse Services"
        secondaryLink="/services"
      />
    </>
  );
}

export default ContactPage;
