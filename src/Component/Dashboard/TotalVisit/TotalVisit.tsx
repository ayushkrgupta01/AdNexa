import { Col, Row } from "reactstrap";
import TotalVisitCard from "./TotalVisitCard";
import TotalEarning from "./TotalEarning";

const TotalVisit = (props:any) => {
  return (
    <Col xl="2" sm="12" >
      <Row>
        <TotalVisitCard />
        <TotalEarning FXSTTOKEN= {props?.TotalEarned}/>
      </Row>
    </Col>
  );
};

export default TotalVisit;
