import SpotlightText from "@/components/animations/SpotlightText";

/**
 * Section title. By default it also places a marker on the scroll path at its
 * height. Turn that off for sticky headings, whose position isn't fixed.
 */
export default function SectionHeading({ id, children, marker = true, className = "" }) {
  return (
    <h2
      id={id}
      data-path-node={marker ? "" : undefined}
      className={`text-heading ${className}`}
    >
      <SpotlightText>{children}</SpotlightText>
    </h2>
  );
}
