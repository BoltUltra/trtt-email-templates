
"use client";
import Button from '@/components/ui/Button';
import React from 'react';
import Image from 'next/image';
import { PiButterflyBold } from 'react-icons/pi';

export default function WelcomeEmail() {
  return (
    <div style={{ margin: 0, padding: 0, backgroundColor: '#f5f5f5' }}>
      <style type="text/css">
        {`
          @media screen and (max-width: 600px) {
            .stack-column {
              display: block !important;
              width: 100% !important;
              max-width: 100% !important;
            }
          }
        `}
      </style>
      {/* Email Container */}
      <table
        cellPadding="0"
        cellSpacing="0"
        border={0}
        style={{
          width: '100%',
          maxWidth: '600px',
          margin: '0 auto',
          backgroundColor: '#ffffff',
          overflow: 'hidden',
        }}
      >
        <tbody>
          {/* Logo */}
          <tr>
            <td style={{ textAlign: 'center', padding: '24px 0 0 0', backgroundColor: '#ffffff', minHeight: '80px', height: '180px' }}>
              <Image
                src="/assets/images/logo.svg"
                alt="TravelRTT"
                width={120}
                height={32}
                style={{ display: 'inline-block', verticalAlign: 'middle' }}
                priority
              />
            </td>
          </tr>

          {/* Hero Section */}
          <tr>
            <td style={{ backgroundColor: '#D45C00', padding: '30px 20px 10px', textAlign: 'center', position: 'relative' }}>
               <Image
                src="/assets/images/Rainbow-Curly-Line-2.png"
                alt="Decorative curly line"
                width={120}
                height={100}
                style={{ position: 'absolute', left: 1, bottom: 0 }}
              />
              <Image
                src="/assets/images/Rainbow-Curly-Line-1.png"
                alt="Decorative curly line"
                width={80}
                height={100}
                style={{ position: 'absolute', right: 1, bottom: 0 }}
              />
              <h2 style={{ margin: '0 0 8px 0', fontSize: '26px', fontWeight: 800, color: '#ffffff', lineHeight: '1.2', textAlign: 'center' }}>
                Welcome aboard, Miracle!
              </h2>
              <p style={{ margin: '0 0 18px 0', fontSize: '16px', color: '#ffffff', opacity: 0.95, textAlign: 'center' }}>
                You&rsquo;ve just unlocked smarter travel savings.
              </p>

              {/* Airplane - overlap between orange and white bg */}
              <div style={{ textAlign: 'center', marginTop: '0px', marginBottom: '-48px', position: 'relative', zIndex: 2 }}>
                <Image
                  src="/assets/images/airplane.svg"
                  alt="Airplane"
                  width={250}
                  height={96}
                  style={{ display: 'inline-block' }}
                  priority
                />
              </div>
            </td>
          </tr>

          {/* Thank You Section */}
          <tr>
            <td style={{ padding: '48px 24px 38px', textAlign: 'center', backgroundColor: '#ffffff' }}>
              <p style={{ margin: 0, fontSize: '16px', color: '#475569', lineHeight: '1.6' }}>
                Thank you for signing up to Travel Pouch.
                <br />
                Your digital wallet for flexible travel savings,
                <br />
                secure payments, and exciting rewards.
              </p>
            </td>
          </tr>

          {/* Hero Visual */}
          <tr>
            <td style={{ padding: 0 }}>
              <Image
                src="/assets/images/welcome-image.svg"
                alt="TravelRTT welcome hero"
                width={600}
                height={260}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                priority
              />
            </td>
          </tr>

          {/* What You Can Do Next */}
          <tr>
            <td style={{ padding: '32px 24px 12px', backgroundColor: '#ffffff' }}>
              <h3
                style={{
                  margin: '0 0 20px 0',
                  fontSize: '24px',
                  fontWeight: 800,
                  color: '#0f172a',
                  textAlign: 'center',
                }}
              >
                What You Can Do Next
              </h3>

              <table cellPadding="0" cellSpacing="0" border={0} style={{ width: '100%', fontSize: '6px', color: '#475569' }}>
                <tbody>
                  {[
                    'Pay for trips in easy installments',
                    'Manage group savings with family or friends',
                    'Keep all your travel funds in one secure place',
                    'Pay for trips in easy installments',
                  ].map((item, index) => (
                    <tr key={index}>
                      <td style={{ padding: '8px 0', verticalAlign: 'top' }}>
                        <table cellPadding="0" cellSpacing="0" border={0} role="presentation">
                          <tbody>
                            <tr>
                              <td style={{ width: '28px', verticalAlign: 'top', paddingTop: '2px' }}>
                                  <PiButterflyBold size={20} color="#2A2A2A" style={{ verticalAlign: 'middle', display: 'inline-block' }} />
                              </td>
                              <td style={{ fontSize: '16px', color: '#475569', paddingLeft: '8px', lineHeight: '1.5' }}>
                                {item}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </td>
          </tr>

          {/* CTA Button */}
          <tr>
            <td style={{ padding: '8px 24px 28px', textAlign: 'center', backgroundColor: '#ffffff' }}>
              <Button
                style={{
                  backgroundColor: '#001F3F',
                  color: '#fff',
                  padding: '14px 32px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-block',
                  cursor: 'pointer',
                }}
                onClick={() => window.location.href = '#'}
              >
                Start Planning My Trip
              </Button>
            </td>
          </tr>

          {/* Help Section */}
          <tr>
            <td style={{  backgroundColor: '#fff' }}>
              <table cellPadding="0" cellSpacing="0" border={0} style={{ width: '100%' }}>
                <tbody>
                  <tr>
                    {/* Left: Image */}
                    <td className="stack-column" style={{ verticalAlign: 'middle', width: '40%', padding: 0 }}>
                      <Image
                        src="/assets/images/welcome-hero.svg"
                        alt="Friendly support"
                        width={150}
                        height={150}
                        style={{
                          width: '100%',
                          height: 'auto',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                        priority
                      />
                    </td>
                    {/* Right: Orange background with content */}
                    <td className="stack-column" style={{ verticalAlign: 'middle', backgroundColor: '#D45C00', textAlign: 'left', padding: '24px' }}>
                      <h4 style={{ margin: '0 0 10px 0', fontSize: '22px', fontWeight: 800, color: '#ffffff' }}>
                        Need Help?
                      </h4>
                      <p style={{ margin: '0 0 16px 0', fontSize: '17px', color: '#ffffff', lineHeight: '1.6' }}>
                        Need help getting started?
                        <br />
                        Our support team is here 
                        <br />
                         24/7.Just hit reply or 
                         <br />
                         [Contact Support].
                      </p>
                      <Button
                        variant="outline"
                        style={{
                          color: '#001F3F',
                          backgroundColor: '#fff',
                          padding: '16px 52px',
                          fontSize: '18px',
                          fontWeight: 700,
                          border: 'none',
                          borderRadius: '10px',
                          cursor: 'pointer',
                        }}
                        onClick={() => window.location.href = '#'}
                      >
                        Reply
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          
        </tbody>
      </table>
    </div>
  );
}