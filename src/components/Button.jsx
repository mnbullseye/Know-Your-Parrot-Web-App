import './ButtonStyle.css';

function Button ({label}) {

  return(
    <button className="btn">{label.trim()}</button>
  )
}
// not sure if this function behaves like it is designed.
export default Button;