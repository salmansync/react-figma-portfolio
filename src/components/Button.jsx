import Container from "./Container"
import Flex from "./Flex"


const Button = ({btnName,className}) => {
  return (
      <button className={`py-3.75 px-6.25 bg-third rounded-[10px] text-white hover:text-black hover:bg-Green ${className}`}>{btnName}
      </button>
  )
}

export default Button