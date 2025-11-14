import Image from "next/image";
import { buttonStyles } from "./styles";

interface ButtonProps {
  label: string;
  icon?: string;
  type?: "button" | "submit" | "reset";
}

const Button = ({ label, type, icon }: ButtonProps) => {
  return (
    <button className={buttonStyles} type={type}>
      {icon && <Image src={icon} alt={label} />}

      {label}
    </button>
  );
};

export default Button;
