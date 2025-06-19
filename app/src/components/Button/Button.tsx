// Stylesheets
import './Button.css';

type ButtonProps = {
  type?: 'button' | 'submit' | 'reset';
  additionalClassName?: string;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<'button'>;

export default function Button(props: ButtonProps) {
  const { type = 'button', additionalClassName = '', ...rest } = props;

  return (
    <button type={type} className={`button ${additionalClassName}`} {...rest}>
      {props.children}
    </button>
  );
}
