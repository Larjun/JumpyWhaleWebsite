import { SmartLink } from "../components/Actions";
import { LINKS } from "../data/links";

export default function Footer() {
  return (
    <footer className="jw-footer">
      <p className="jw-footer-links">
        <SmartLink href={LINKS.liveries}>Liveries</SmartLink>
        <SmartLink href={LINKS.youtube}>YouTube</SmartLink>
        <SmartLink href={LINKS.resume}>Resume</SmartLink>
        <SmartLink href="/privacy">Privacy</SmartLink>
      </p>
      <p>
        © {new Date().getFullYear()} Jumpy Whale. All liveries designed by
        Arjun.
      </p>
    </footer>
  );
}
