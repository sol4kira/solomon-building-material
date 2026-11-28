import React from 'react';
import { 
  Phone, 
  MessageSquare, 
  Send, 
  MapPin, 
  Clock, 
  ExternalLink, 
  CheckCircle2 
} from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import Button from '../components/Button';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { language, t } = useLanguage();
  const bName = businessInfo.name[language] || businessInfo.name.en;
  const street = businessInfo.address.street[language] || businessInfo.address.street.en;
  const city = businessInfo.address.city[language] || businessInfo.address.city.en;
  const country = businessInfo.address.country[language] || businessInfo.address.country.en;
  const cityStateZip = businessInfo.address.cityStateZip[language] || businessInfo.address.cityStateZip.en;
  const note = businessInfo.address.note[language] || businessInfo.address.note.en;

  return (
    <div className="section section-warm" style={{ paddingTop: '3.5rem', minHeight: '80vh' }}>
      <div className="container">
        {/* Page Heading & Guidance */}
        <div style={{ maxWidth: '780px', marginBottom: '3rem' }}>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)' }}>
            {t('contact.title', { name: bName })}
          </h1>
          <p className="section-subtitle">
            {t('contact.subtitle')}
          </p>
        </div>

        {/* 4 Clean Contact Blocks directly on the background */}
        <div className="contact-cards-grid">
          {/* Item 1: Phone Numbers */}
          <div className="contact-card">
            <div className="contact-card-icon">
              <Phone size={22} />
            </div>
            <h2 className="contact-card-title">{t('contact.cardPhoneTitle')}</h2>
            <p className="contact-card-detail">
              {t('contact.cardPhoneDesc')}
            </p>
            <div className="contact-card-actions">
              <a 
                href={`tel:${businessInfo.phone}`} 
                className="btn btn-primary btn-sm"
              >
                <Phone size={14} /> {t('nav.callNumber', { number: businessInfo.phoneDisplay })}
              </a>
              <a 
                href={`tel:${businessInfo.secondaryPhone}`} 
                className="btn btn-ghost btn-sm"
              >
                <Phone size={14} /> {t('nav.callNumber', { number: businessInfo.secondaryPhoneDisplay })}
              </a>
            </div>
          </div>

          {/* Item 2: WhatsApp & Telegram */}
          <div className="contact-card">
            <div className="contact-card-icon" style={{ backgroundColor: '#E7F9EE', color: '#25D366' }}>
              <MessageSquare size={22} />
            </div>
            <h2 className="contact-card-title">{t('contact.cardMessagingTitle')}</h2>
            <p className="contact-card-detail">
              {t('contact.cardMessagingDesc', { whatsapp: businessInfo.whatsappNumber })}
            </p>
            <div className="contact-card-actions">
              <Button
                href={businessInfo.getWhatsAppUrl()}
                variant="whatsapp"
                size="sm"
                target="_blank"
                icon={MessageSquare}
              >
                WhatsApp (+{businessInfo.whatsappNumber})
              </Button>
              <Button
                href={businessInfo.getTelegramUrl()}
                variant="ghost"
                size="sm"
                target="_blank"
                icon={Send}
              >
                Telegram (+{businessInfo.telegramNumber})
              </Button>
            </div>
          </div>

          {/* Item 3: Showroom Location */}
          <div className="contact-card">
            <div className="contact-card-icon">
              <MapPin size={22} />
            </div>
            <h2 className="contact-card-title">{t('contact.cardLocationTitle')}</h2>
            <p className="contact-card-detail">
              <strong>{street} {city}, {country}</strong><br />
              {cityStateZip}<br />
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-light)' }}>
                {note}
              </span>
            </p>
            {businessInfo.address.googleMapsUrl && (
              <div className="contact-card-actions">
                <Button
                  href={businessInfo.address.googleMapsUrl}
                  variant="outline"
                  size="sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={ExternalLink}
                >
                  {t('contact.openMaps')}
                </Button>
              </div>
            )}
          </div>

          {/* Item 4: Operating Hours */}
          <div className="contact-card">
            <div className="contact-card-icon">
              <Clock size={22} />
            </div>
            <h2 className="contact-card-title">{t('contact.cardHoursTitle')}</h2>
            <div style={{ marginTop: '0.25rem' }}>
              <ul className="hours-list">
                {businessInfo.hours.map((h, i) => (
                  <li key={i} className="hours-row">
                    <span className="hours-days">{h.days[language] || h.days.en}</span>
                    <span className="hours-time">{h.time[language] || h.time.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Visit Guidelines directly on background */}
        <div style={{ 
          padding: '1.25rem 0', 
          borderTop: '1px solid var(--color-border)',
          display: 'flex',
          gap: '1rem',
          alignItems: 'flex-start',
          maxWidth: '850px',
          marginTop: '1rem'
        }}>
          <CheckCircle2 size={20} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '0.875rem', lineHeight: '1.6', color: 'var(--color-text-secondary)' }}>
            <strong style={{ color: 'var(--color-text-main)' }}>{t('contact.guidelinesTitle')}</strong> {t('contact.guidelinesDesc')}
          </div>
        </div>
      </div>
    </div>
  );
}
