import { ReactNode } from "react";
import Image from "next/image";
import { buttonStyles } from "./styles";

interface ButtonProps {
  label: string;
  icon?: any;
  type?: "button" | "submit" | "reset";
  rest?: any;
}

const Button = ({ label, type, icon, rest }: ButtonProps) => {
  return (
    <button className={buttonStyles} type={type} {...rest}>
      {icon && <Image src={icon} alt={label} />}

      {label}
    </button>
  );
};

export default Button;
