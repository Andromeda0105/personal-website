type TagProps = {
  children: React.ReactNode;
  className?: string;
};

export function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`
        inline-flex
        h-[20px]
        min-w-[70px]
        items-center
        justify-center
        rounded-[20px]
        px-[10px]
        bg-of-tag
        text-of-text
        mx-4
        my-2
        ${className}
      `}
    >
      {children}
    </span>
  );
}
