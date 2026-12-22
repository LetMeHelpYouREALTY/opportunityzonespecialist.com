import { getGoogleMapsApiKey, getOfficeMapEmbedUrl } from "@/lib/site";

type MapEmbedProps = {
  title?: string;
  className?: string;
};

export function MapEmbed({
  title = "Office location",
  className = "",
}: MapEmbedProps) {
  const embedUrl = getOfficeMapEmbedUrl();
  const hasKey = Boolean(getGoogleMapsApiKey());
  const canEmbed =
    Boolean(embedUrl) &&
    (!embedUrl.includes("embed/v1/place") || hasKey);

  if (!canEmbed) {
    return null;
  }

  return (
    <iframe
      title={title}
      src={embedUrl}
      className={`min-h-[320px] w-full rounded-lg border-0 ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
