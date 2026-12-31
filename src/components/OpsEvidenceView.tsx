import type { EvidencePack } from "@/lib/orders/types";

function Row({ label, value }: { label: string; value?: string | boolean | null }) {
  if (value == null || value === "") return null;
  return (
    <p>
      <strong>{label}.</strong> {typeof value === "boolean" ? (value ? "Yes" : "No") : value}
    </p>
  );
}

export function OpsEvidenceView({ evidence }: { evidence: EvidencePack }) {
  return (
    <div className="ops-evidence">
      <section>
        <h3>Company</h3>
        <Row label="Legal name" value={evidence.company?.legal_name} />
        <Row label="Trading name" value={evidence.company?.trading_name} />
        <Row label="ABN" value={evidence.company?.abn} />
        <Row label="ACN" value={evidence.company?.acn} />
        <Row label="Address" value={evidence.company?.address} />
        <Row label="Email" value={evidence.company?.email} />
        <Row label="Phone" value={evidence.company?.phone} />
        <Row label="Website" value={evidence.company?.website} />
        <Row label="About" value={evidence.company?.about} />
      </section>
      <section>
        <h3>Services</h3>
        <Row label="Summary" value={evidence.services?.summary} />
        <Row label="Items" value={evidence.services?.items} />
        <Row label="Geography" value={evidence.services?.geography} />
      </section>
      <section>
        <h3>People</h3>
        {(evidence.people ?? []).length === 0 ? <p className="muted">No people recorded.</p> : null}
        {(evidence.people ?? []).map((person, index) => (
          <article key={`${person.name ?? "person"}-${index}`} className="ops-card">
            <Row label="Name" value={person.name} />
            <Row label="Role" value={person.role} />
            <Row label="Years" value={person.years} />
            <Row label="Tickets" value={person.tickets} />
          </article>
        ))}
      </section>
      <section>
        <h3>Workforce</h3>
        <Row label="Direct" value={evidence.workforce?.direct} />
        <Row label="Subcontract" value={evidence.workforce?.subcontract} />
        <Row label="Apprentices" value={evidence.workforce?.apprentices} />
        <Row label="Period" value={evidence.workforce?.period} />
      </section>
      <section>
        <h3>Plant</h3>
        {(evidence.plant ?? []).map((item, index) => (
          <article key={`${item.type ?? "plant"}-${index}`} className="ops-card">
            <Row label="Type" value={item.type} />
            <Row label="Count" value={item.count} />
            <Row label="Notes" value={item.notes} />
          </article>
        ))}
      </section>
      <section>
        <h3>Projects</h3>
        {(evidence.projects ?? []).map((project, index) => (
          <article key={`${project.client_descriptor ?? "project"}-${index}`} className="ops-card">
            <Row label="Client" value={project.client_descriptor} />
            <Row label="Location" value={project.location} />
            <Row label="Value" value={project.value} />
            <Row label="Start" value={project.start_date} />
            <Row label="End" value={project.end_date} />
            <Row label="Scope" value={project.scope} />
            <Row label="Outcomes" value={project.outcomes} />
            <Row label="Referee consent" value={project.referee_consent} />
            <Row label="Referee" value={project.referee_name} />
          </article>
        ))}
      </section>
      <section>
        <h3>Insurances</h3>
        {(evidence.insurances ?? []).map((policy, index) => (
          <article key={`${policy.type ?? "insurance"}-${index}`} className="ops-card">
            <Row label="Type" value={policy.type} />
            <Row label="Amount" value={policy.amount} />
            <Row label="Expiry" value={policy.expiry} />
            <Row label="Certificate amount" value={policy.certificate_amount} />
            <Row label="Certificate expiry" value={policy.certificate_expiry} />
          </article>
        ))}
      </section>
      <section>
        <h3>Licences</h3>
        {(evidence.licences ?? []).map((licence, index) => (
          <article key={`${licence.name ?? "licence"}-${index}`} className="ops-card">
            <Row label="Name" value={licence.name} />
            <Row label="Number" value={licence.number} />
            <Row label="Expiry" value={licence.expiry} />
          </article>
        ))}
      </section>
      <section>
        <h3>Safety</h3>
        <Row label="Hours worked" value={evidence.safety?.hours_worked} />
        <Row label="Period" value={evidence.safety?.period} />
        <Row label="LTI" value={evidence.safety?.lti} />
        <Row label="MTI" value={evidence.safety?.mti} />
        <Row label="TRI" value={evidence.safety?.tri} />
        <Row label="Notes" value={evidence.safety?.notes} />
      </section>
      <section>
        <h3>Branding and tenders</h3>
        <Row label="Branding notes" value={evidence.branding?.notes} />
        <Row label="Colours" value={evidence.branding?.colours} />
        <Row label="Registers" value={evidence.tenders?.registers} />
        <Row label="Targets" value={evidence.tenders?.targets} />
        <Row label="Unusual requirements" value={evidence.tenders?.unusual_requirements} />
      </section>
    </div>
  );
}
