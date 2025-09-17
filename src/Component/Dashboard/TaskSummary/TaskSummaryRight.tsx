import { Col } from "reactstrap";
import { H6, H2 } from "../../../AbstractElements";

const TaskSummaryRight = (prop:any) => {
  const {TeamData} = prop;
  return (
    <Col xs="8" sm="8" className="custom-width-2 ">
      <H2 className="font-light mainvalue">
       {TeamData.investmentdata}
      </H2>
      <div className="team-member">
        <H6 className="font-light maintitle">{TeamData.title}</H6>
      </div>
    </Col>
  );
};

export default TaskSummaryRight;
