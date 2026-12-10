const Button = ({
  btnName,
  children,
  className = "",
  variant = "secondary",
  type = "button",
  onClick,
}) => {
  const variantClasses =
    variant === "primary"
      ? "bg-Green text-[#05110A] font-semibold hover:bg-Green/90"
      : "bg-third text-white border border-[#243049] hover:text-[#05110A] hover:bg-Green hover:border-Green";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-[10px] text-[14px] sm:text-[15px] font-medium transition-colors duration-200 cursor-pointer ${variantClasses} ${className}`}
    >
      {btnName || children}
    </button>
  );
};

export default Button;
