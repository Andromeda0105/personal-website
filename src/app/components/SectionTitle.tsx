type SectionTitleProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionTitle({ children, className = "" }: SectionTitleProps) {
  return (
    <div className={`mx-auto relative h-[58px] w-[800px] ${className}`}
    >
      <h2
        className="absolute left-0 top-0 font-cute text-section text-of-text"
      >
        {children}
      </h2>

      <span
        aria-hidden="true"
        className="absolute left-0 h-[2px] w-[800px] bg-of-stroke"
        style={{
          top: 44,
        }}
      />
    </div>
  );
}
