



// Styled button. Most uses sit inside a <Link>, where a real <button> would be
// invalid (a button inside a link confuses screen readers and keyboards), so a
// plain "button" type renders a span with the same look. Form submit and reset
// buttons still render a real <button>.
export default function Button ({color, text, type = "button", disabled = false}){

    const className = `hover:cursor-pointer active:scale-95 duration-200 ${color} px-2 py-1 jomol text-lg disabled:cursor-not-allowed disabled:active:scale-100`;

    if (type === "button") {
      return <span className={`inline-block ${className}`}>{text}</span>;
    }

    return(
        <>
        <button
          type={type}
          disabled={disabled}
          className={className}
        >
          {text}
        </button>
        </>

    );
}
