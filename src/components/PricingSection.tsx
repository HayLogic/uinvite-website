import { useTranslation } from "@/i18n/LanguageProvider";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Eye } from "lucide-react";
import { tiers, tierLabels, tierPrices } from "@/data/pricing";
import "./PricingSection.css";

export function PricingSection() {
  const { tr } = useTranslation();
  return (
    <section id="pricing" className="pricing-section ui-section ui-section-soft">
      <div className="ui-container">
        <div className="ui-section-head">
          <span className="pricing-eyebrow">{tr("ՁԵՐ ՕՐԸ · ՁԵՐ ԸՆՏՐՈՒԹՅՈՒՆԸ")}</span>
          <h2 className="ui-h2">{tr("Մեր փաթեթները")}</h2>
          <p className="ui-muted">
            {tr("Չորս փաթեթ՝ ընտրեք ձեզ հարմարը։")}
          </p>
        </div>
        <div className="pricing-options">
          {tiers.map((tier) => (
            <article key={tier} className="pricing-option">
              <h4>{tierLabels[tier]}</h4>
              <p className="pricing-option-price">{tierPrices[tier]}</p>
              <Link to="/templates" hash={`tier-${tier}`} className="pricing-option-link">
                <Eye size={15} aria-hidden="true" />
                <span>{tr("Դիտել տեսականին")}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <div className="pricing-custom">
          <div>
            <h3>{tr("Ձեր պատմությունը՝ ձեր ձևով")}</h3>
            <p>{tr("Ունե՞ք անհատական դիզայնի գաղափար։ Սիրով կքննարկենք այն ձեզ հետ։")}</p>
          </div>
          <a href="/#order">
            {tr("Քննարկել գաղափարը ")}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
