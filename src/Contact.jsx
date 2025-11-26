import React from "react";
import PageLayout from "./components/PageLayout.jsx";

export default function ContactPage() {
  return (
    <PageLayout activePath="/contact">
      <section className="contact-page">
      
        <div className="contact-card big">
          <p>Phone Number: 09099665866</p>
          <p>Email: romel.premacio@email.com</p>
          <p>Location: Datag Buagsog, Cordova, Cebu</p>
          <a
            className="social-link"
            href="https://m.facebook.com/Def3ndurs3lf/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="icon-circle" aria-hidden="true">
              f
            </span>
            facebook.com
          </a>
        </div>
      </section>
    </PageLayout>
  );
}

