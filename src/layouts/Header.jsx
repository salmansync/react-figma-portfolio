import Container from "../components/Container"
import Flex from "../components/Flex"
import Image from "../components/Image"
import Logo from "../assets/logo.png"
import { Link } from "react-router-dom"
import Button from "../components/Button"

const Header = () => {
  return (
    <div className="py-6 bg-main text-white border-b-2 border-b-second font-Inter">
      <Container>
        <Flex>
          <div className="">
            <Image imgSrc={Logo}></Image>
        </div>
          <div className="">
            <ul className="flex gap-x-10 items-center text-[#94A3B8] ">
              <li className="hover:text-white cursor-pointer"><Link to={"/"}>Home</Link></li>
              <li className="hover:text-white cursor-pointer"><Link to={"/about"}>About</Link></li>
              <li className="hover:text-white cursor-pointer">Skills</li>
              <li className="hover:text-white cursor-pointer">Projects</li>
              <li className="hover:text-white cursor-pointer">Experience</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
        </div>
          <div className="">
            <Button btnName={"Download CV"}></Button>
        </div>
      </Flex>
      </Container>
    </div>
  )
}

export default Header