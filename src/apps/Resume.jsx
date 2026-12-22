import { external, resumeUrl } from '../data/links';

export default function Resume() {
  return (
    <div className="resume">
      <div className="toolbar">
        <a className="button" href={resumeUrl} download>Download PDF</a>
        <a className="button button-soft" href={resumeUrl} {...external}>Open in new tab</a>
      </div>
      <object data={`${resumeUrl}#view=FitH&toolbar=0`} type="application/pdf" aria-label="Resume of Md. Golam Morshed">
        <p className="empty">This browser can't show the PDF here. Use the buttons above to open or download it.</p>
      </object>
    </div>
  );
}
