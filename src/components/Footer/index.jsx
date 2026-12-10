import './styles.scss';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__text">
        Designed &amp; built by Ethan Schmidt &middot; &copy; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
