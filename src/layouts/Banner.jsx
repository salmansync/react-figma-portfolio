
import { GoDotFill } from "react-icons/go";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";
import Image from "../components/Image";
import HeroVisul from "../assets/heroVisul.png"
const Banner = () => {
    return (
        <div className={`py-27.5 bg-main font-Inter`}>
            <Container>
                <Flex>
                    <div className="">
                        <h5 className="text-Green flex items-center gap-2.5 pb-7 ">
                            <GoDotFill className="drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                            Available for freelance & full-time roles
                        </h5>
                        <h2 className="text-white font-Space font-bold text-[68px] leading-[108%] tracking-[-0.03em] w-lg pb-7">Hi, I'm Al-Amin. <br />I build full-stack <span className="text-Green">MERN</span> web apps.
                        </h2>
                        <p className="text-[#94A3B8] text-[19px] leading-[165%] w-150 pb-7">
                            Full-Stack Developer crafting fast, scalable and beautiful products with MongoDB, Express.js, React & Node.js — from pixel-perfect <br /> UI to secure REST/GraphQL APIs and cloud deployment.
                        </p>
                        <Button className={"mr-4"} btnName={"View My Work "}></Button>
                        <Button btnName={"Let's Talk"}></Button>
                    </div>
                    <div className="">
                        <Image imgSrc={HeroVisul}></Image>
                    </div>
                </Flex>
            </Container>
        </div>
  )
}

export default Banner