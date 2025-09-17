import { Col,  } from "reactstrap";
import { H4, H5, H6, LI, SVG, UL, Image } from "../../../AbstractElements";
import { taskSummaryLeftData } from "../../../Data/Dashboard/Dashboard";
import TaskBottom from "./TaskBottom";
import { dynamicImage } from "../../../Service";

const TaskSummaryLeft = (prop:any) => {
  const {TeamData} = prop;
  return (
    <Col xs="3" sm="3" className="custom-width-1">
      <div className="project-cost">
      <Image src={dynamicImage(`${TeamData.icon}`)} className="team-icon" alt="Income Icon"></Image>
      </div>
    </Col>
  );
};


export default TaskSummaryLeft;
