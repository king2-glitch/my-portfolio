
function Button({
  children,
  href,
  variant = "primary",
  className = "",
}) {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 text-sm font-semibold transition-colors duration-200";

  const variants = {
    primary: "bg-vermilion text-white hover:bg-ink rounded",
    secondary:
      "border border-ink text-ink rounded hover:bg-ink hover:text-white",
  };

  return (
    <a
      href={href}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export default Button;
