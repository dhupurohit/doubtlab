const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}) => {
  const base =
    "px-5 py-2 rounded-lg text-sm font-medium transition duration-200";

  const variants = {
    primary: "bg-[var(--color-primary)] text-white hover:opacity-90",

    secondary:
      "bg-white border border-[var(--color-border)] text-[var(--color-primary)] hover:bg-[var(--color-bg)]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {children}
    </button>
  );
};

export default Button;
