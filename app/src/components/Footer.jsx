export default function Footer({ onShowPrivacy }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <span>Samskapa Malmö</span>
        <button className="btn-link" onClick={onShowPrivacy}>
          Så hanterar vi dina personuppgifter
        </button>
        <button className="btn-link" onClick={onShowPrivacy}>
          Villkor för medlemmar
        </button>
        <span>Kontakt: [E-POST]</span>
      </div>
    </footer>
  );
}
