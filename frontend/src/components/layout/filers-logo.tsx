const FilersLogo = ({ className = "", isCollapsed = false }) => {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-foreground ${className}`}
      aria-label="Filers"
    >
      <img src="/filers-mark.svg" alt="" className="size-9 shrink-0" />
      {!isCollapsed && <span className="text-xl font-semibold tracking-tight">filers</span>}
    </span>
  );
};

export default FilersLogo;
