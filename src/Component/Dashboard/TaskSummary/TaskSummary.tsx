import { Card, CardBody, Col, Row } from "reactstrap";
import CardHeaderCommon from "../../../CommonElements/CommonCardHeader/CardHeaderCommon";
import { Monthly, TaskSummaryHeading, Weekly, Yearly } from "../../../utils/Constant";
import TaskSummaryLeft from "./TaskSummaryLeft";
import TaskSummaryRight from "./TaskSummaryRight";
import { useState } from "react";
//import { dashboarddata } from "../../../Data/Dashboard/Dashboard";

const TaskSummary = (props: any) => {
  const [dataArray, setdataArray] = useState<any>([])
  const {dashboardBox} = props

  
  // let responseString = '[{"title":"Total Income","investmentdata":"0","icon":"Icons/income.png"},{"title":"TotalTeam","investmentdata":"0","icon":"Icons/myteam.png"},{"title":"Total My Direct","investmentdata":"0","icon":"Icons/team.png"},{"title":"Current Rank","investmentdata":"No Rank","icon":"Icons/rank.png"}]';
// debugger
//   console.log('Data:'+dashboardBox)
  // Step 2: Parse the JSON string into an array
  if(dashboardBox?.length > 0 && dataArray?.length == 0 ){
    let data = JSON.parse(dashboardBox);
    // console.log(data);
    setdataArray(data);
  }
  
   
  
  return (
  <>
     {dataArray.length > 0 && dataArray.map((itm:any, idx:number)=> <Col xl="3" md="4" key={idx}>
      <Card className="summary-card boxshadow">
        <CardBody>
          <Row className="align-items-center justify-content-between">
            <TaskSummaryLeft TeamData={itm} />
            <TaskSummaryRight TeamData={itm} />
          </Row>
        </CardBody>
      </Card>
    </Col>)}
  </>
   
  )
};

export default TaskSummary;
