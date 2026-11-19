import React from "react"
import Meta from "@/components/meta"

const ConfidentialInfo: React.FC = () => {
  return (
    <>
      <Meta page="confidential" />
      <main className="legal-page">
        {/* ================= TOP HEADING ================= */}
        <section className="legal-hero">
          <div className="legal-hero-inner">
            <span className="eyebrow">Legal &amp; Compliance</span>
            <h1>Confidentiality &amp; Non-Disclosure</h1>
            <p>NexGen Market Research Services Pvt. Ltd.</p>
          </div>
        </section>

        {/* ================= CONTENT ================= */}
        <div className="legal-body">
          <div className="legal-content">
            {/* INTRO / RECITALS */}
            <div className="legal-block">
              <p>
                This Confidentiality and Non-Disclosure Policy governs the relationship between <strong>NexGen Market Research Services Pvt. Ltd.</strong> (the “Disclosing Party”) and its Research Partners, Collaborators, or Survey Participants (the “Receiving Party”).
              </p>
              <p>
                In the course of this relationship, the Receiving Party acknowledges that it may have access to certain proprietary research methodologies, unpublished datasets, or sensitive Participant Information belonging to <strong>NexGen Market Research Services Pvt. Ltd.</strong>.
              </p>
              <p>
                It is critical that all Confidential Information be kept secure and used only for the specific research purposes contemplated by the current study or collaboration.
              </p>
            </div>

            {/* DEFINITION */}
            <div className="legal-block">
              <h2>1. Definition of Confidential Information</h2>
              <p>
                “Confidential Information” shall mean any and all information, materials, and/or documents disclosed by <strong>NexGen Market Research Services Pvt. Ltd.</strong> that are non-public, sensitive, or proprietary.
              </p>
              <p>This includes, without limitation:</p>
              <ul>
                <li>
                  Proprietary survey instruments, research frameworks, and experimental designs.
                </li>
                <li>
                  Raw research data, participant responses, and unpublished findings.
                </li>
                <li>
                  Personally Identifiable Information (PII) of research subjects and participants.
                </li>
                <li>
                  Technical algorithms, source code for research tools, and statistical models.
                </li>
              </ul>
            </div>

            {/* OBLIGATIONS */}
            <div className="legal-block">
              <h2>2. Obligations regarding Disclosure and Use</h2>
              <p>
                The Receiving Party agrees that Confidential Information of <strong>NexGen Market Research Services Pvt. Ltd.</strong>:
              </p>
              <ul>
                <li>
                  Will be used exclusively for the intended research purpose and will not be disclosed to unauthorized third parties.
                </li>
                <li>
                  Will be protected using standard industry and digital security protocols to prevent unauthorized access.
                </li>
                <li>
                  Shall not be used for any commercial purpose, reverse-engineered, or published without the express written consent of the Lead Researcher.
                </li>
              </ul>
            </div>

            {/* INTELLECTUAL PROPERTY */}
            <div className="legal-block">
              <h2>3. Intellectual Property &amp; Research Integrity</h2>
              <p>
                All materials, including survey logic and data architectures created by <strong>NexGen Market Research Services Pvt. Ltd.</strong>, remain the exclusive property of the company.
              </p>
              <p>
                Authorship, data ownership, and proprietary findings are governed by these terms. Unauthorized reproduction of research documentation may result in legal action.
              </p>
            </div>

            {/* RETURN OF MATERIALS */}
            <div className="legal-block">
              <h2>4. Return or Destruction of Materials</h2>
              <p>
                Upon conclusion of the research project or upon request, the Receiving Party shall promptly return or securely destroy all materials constituting Confidential Information, in accordance with ethical data retention guidelines.
              </p>
            </div>

            {/* GOVERNING LAW */}
            <div className="legal-block">
              <h2>5. Governing Law</h2>
              <p>
                This Agreement shall be governed by the laws of India. Any disputes arising from a breach of confidentiality will be resolved through mediation or the appropriate legal channels in the relevant jurisdiction.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default ConfidentialInfo
