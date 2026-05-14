import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export function TermsOfUse() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary px-6 py-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl text-white">Terms of Use</h1>
      </div>

      <div className="p-6">
        <div className="bg-card rounded-2xl p-6 space-y-6">
          <section>
            <h2 className="text-lg mb-3">1. Acceptance of Terms</h2>
            <p className="text-sm text-muted-foreground">
              By accessing and using ODB (Open Digital Bank) services, you
              agree to be bound by these Terms of Use and all applicable laws
              and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-3">2. Account Security</h2>
            <p className="text-sm text-muted-foreground mb-2">
              You are responsible for maintaining the confidentiality of your
              account credentials. Please:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• Keep your password secure</li>
              <li>• Never share your login credentials</li>
              <li>• Report any unauthorized access immediately</li>
              <li>• Use strong, unique passwords</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg mb-3">3. Transaction Policies</h2>
            <p className="text-sm text-muted-foreground">
              All transactions are subject to verification and approval.
              Transfer limits may apply based on your account type and
              verification level. Fraudulent transactions will be reported to
              appropriate authorities.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-3">4. Loan Terms</h2>
            <p className="text-sm text-muted-foreground">
              Loan approval is subject to credit verification and internal
              policies. Interest rates and repayment terms are disclosed before
              loan approval. Late payment fees may apply for missed payments.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-3">5. Privacy Policy</h2>
            <p className="text-sm text-muted-foreground">
              We take your privacy seriously. Your personal information is
              encrypted and securely stored. We will never sell or share your
              data with third parties without your consent, except as required
              by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-3">6. Service Availability</h2>
            <p className="text-sm text-muted-foreground">
              While we strive for 24/7 availability, services may be
              temporarily unavailable due to maintenance or technical issues. We
              are not liable for any losses resulting from service
              interruptions.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-3">7. Fees and Charges</h2>
            <p className="text-sm text-muted-foreground">
              Certain services may incur fees. All applicable fees will be
              clearly disclosed before you complete a transaction. Fee schedules
              are subject to change with prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-3">8. Dispute Resolution</h2>
            <p className="text-sm text-muted-foreground">
              In case of disputes, please contact our customer support team
              first. We are committed to resolving issues fairly and promptly.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-3">9. Modifications to Terms</h2>
            <p className="text-sm text-muted-foreground">
              We reserve the right to modify these terms at any time. Continued
              use of our services constitutes acceptance of updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-3">10. Contact Information</h2>
            <p className="text-sm text-muted-foreground">
              For questions about these terms, please contact us at
              support@odb.com or call our customer service hotline.
            </p>
          </section>

          <div className="bg-accent/30 p-4 rounded-xl mt-6">
            <p className="text-sm">
              <strong>Last Updated:</strong> March 6, 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
