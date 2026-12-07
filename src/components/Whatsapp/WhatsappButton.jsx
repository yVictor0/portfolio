import { Icon } from '../Icons/Icons';

export default function WhatsappButton({ url }) {
  if (!url) return null;
  return (
    <a
      className="wpp-float"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar no WhatsApp"
      title="Conversar no WhatsApp"
    >
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
