import { ButtonProps } from "../../utils/props/components/Button";

const Button = (props: ButtonProps) => {
  const { label, type, className, onClick, imgSrc, disable } = props;

  return (
    <button
      type={type}
      className={`${className ? className : "text-sm"
        } max-w-full text-white focus:ring-4 focus:outline-none font-medium rounded-lg px-5 py-2.5 text-center whitespace-nowrap`}
      onClick={onClick}
      disabled={disable}
    >
      {imgSrc && (
        <span style={{ width: "24px" }}>
          <img src={imgSrc} />
        </span>
      )}
      {label}
    </button>
  );
};

export default Button;
