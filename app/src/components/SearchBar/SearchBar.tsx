import './SearchBar.css';

type SearchBarProps = {
  additionalClassName?: string;
} & React.ComponentPropsWithRef<'input'>;

export default function SearchBar(props: SearchBarProps) {
  const { additionalClassName = '', ...rest } = props;

  return (
    <div className={`search-bar-container ${additionalClassName}`}>
      <input
        className={`search-bar ${additionalClassName}`}
        type='text'
        {...rest}
      />
      <img
        className={`search-icon ${additionalClassName}`}
        src='src/assets/icons/search_24dp_EDCA8E_FILL0_wght400_GRAD0_opsz24-2.svg'
        alt=''
        {...rest}
      />
    </div>
  );
}
