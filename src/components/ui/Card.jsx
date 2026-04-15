const Card = ({
  children,
  className = "",
  hover = true,
}) => {
  return (
    <div
      className={`
        bg-(--color-card)
        border border-(--color-border)
        rounded-xl p-5
        transition-all duration-200
        shadow-sm

        ${hover ? "hover:-translate-y-1 hover:shadow-lg hover:border-(--color-primary-light) cursor-pointer" : ""}

        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;