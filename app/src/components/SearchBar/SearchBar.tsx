import './SearchBar.css';

type SearchBarProps = {
  additionalClassName?: string;
  additionalIconClassName?: string;
} & React.ComponentPropsWithRef<'input'>;

export default function SearchBar(props: SearchBarProps) {
  const {
    additionalClassName = '',
    additionalIconClassName = '',
    ...rest
  } = props;

  return (
    <div className={`search-bar-container ${additionalClassName}`}>
      <input
        className={`search-bar ${additionalClassName}`}
        type='text'
        {...rest}
      />
      <img
        className={`search-icon ${additionalIconClassName}`}
        src='/src/assets/icons/search_24dp_EDCA8E_FILL0_wght400_GRAD0_opsz24-2.svg'
        alt=''
        {...rest}
      />
    </div>
  );
}
