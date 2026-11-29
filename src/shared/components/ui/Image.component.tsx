const Logo = ({ src, className }: { src?: string; className?: string }) => {
  return <img src={src} className={`w-10 h-10 ${className}`}></img>;
};

const AvatarImage = (src?: string) => {
  return <img className="ci" src={src}></img>;
};

export { Logo, AvatarImage };
