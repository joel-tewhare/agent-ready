export default function SandboxedEvidence({ html }: { html: string }) {
  return (
    <iframe
      className="evidence-frame"
      title="Form & Field research note"
      sandbox=""
      srcDoc={html}
    />
  )
}
