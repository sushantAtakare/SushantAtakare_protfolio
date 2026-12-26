const variants = {
  primary: "bg-ink text-canvas hover:bg-ink/85",
  secondary: "glass text-ink hover:border-line-strong",
};

export default function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <a
      className={`group inline-flex h-12 items-center justify-center gap-2.5 rounded-control px-5 text-control transition-colors duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
