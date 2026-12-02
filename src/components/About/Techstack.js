import React from "react";
import { Col, Row } from "react-bootstrap";
import { SiHtml5, SiCss3, SiSass, SiNextdotjs, SiJquery, SiReacthookform, SiNodedotjs, SiExpress, SiSocketdotio, SiJsonwebtokens, SiMongodb, SiMongoose, SiRedis, SiDocker } from "react-icons/si";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import Typescript from "../../Assets/TechIcons/Typescript.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import Redux from "../../Assets/TechIcons/Redux.svg";
import tanstack from "../../Assets/TechIcons/tanstack.svg";
import Tailwind from "../../Assets/TechIcons/Tailwind.svg";
import bootstrap from "../../Assets/TechIcons/bootstrap.svg";
import MUI from "../../Assets/TechIcons/MUI.svg";
import shadcn from "../../Assets/TechIcons/shadcn.svg";
import zod from "../../Assets/TechIcons/zod.svg";

function Techstack() {
  const iconImgStyle = { width: "30px", height: "30px", objectFit: "contain", marginBottom: "10px" };
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Javascript} alt="JavaScript" style={iconImgStyle} />
        <div className="tech-icons-text">JavaScript</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Typescript} alt="TypeScript" style={iconImgStyle} />
        <div className="tech-icons-text">TypeScript</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={ReactIcon} alt="React.js" style={iconImgStyle} />
        <div className="tech-icons-text">React.js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Redux} alt="Redux" style={iconImgStyle} />
        <div className="tech-icons-text">Redux</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={tanstack} alt="React Query" style={iconImgStyle} />
        <div className="tech-icons-text">React Query</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Tailwind} alt="Tailwind CSS" style={iconImgStyle} />
        <div className="tech-icons-text">Tailwind CSS</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={bootstrap} alt="Bootstrap" style={iconImgStyle} />
        <div className="tech-icons-text">Bootstrap</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={MUI} alt="Material UI" style={iconImgStyle} />
        <div className="tech-icons-text">Material UI</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={shadcn} alt="Shadcn" style={iconImgStyle} />
        <div className="tech-icons-text">Shadcn</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={zod} alt="Zod" style={iconImgStyle} />
        <div className="tech-icons-text">Zod</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiHtml5 style={iconImgStyle} />
        <div className="tech-icons-text">HTML5</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiCss3 style={iconImgStyle} />
        <div className="tech-icons-text">CSS3</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiSass style={iconImgStyle} />
        <div className="tech-icons-text">Sass/SCSS</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiNextdotjs style={iconImgStyle} />
        <div className="tech-icons-text">Next.js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiJquery style={iconImgStyle} />
        <div className="tech-icons-text">jQuery</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiReacthookform style={iconImgStyle} />
        <div className="tech-icons-text">React Hook Form</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiNodedotjs style={iconImgStyle} />
        <div className="tech-icons-text">Node.js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiExpress style={iconImgStyle} />
        <div className="tech-icons-text">Express.js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiSocketdotio style={iconImgStyle} />
        <div className="tech-icons-text">Socket.io</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiJsonwebtokens style={iconImgStyle} />
        <div className="tech-icons-text">JWT Auth</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiMongodb style={iconImgStyle} />
        <div className="tech-icons-text">MongoDB</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiMongoose style={iconImgStyle} />
        <div className="tech-icons-text">Mongoose</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiRedis style={iconImgStyle} />
        <div className="tech-icons-text">Redis</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiDocker style={iconImgStyle} />
        <div className="tech-icons-text">Docker (basics)</div>
      </Col>
    </Row>
  );
}

export default Techstack;
