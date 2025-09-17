import { Card, CardBody, Col } from "reactstrap";
import CardHeaderCommon from "../../../CommonElements/CommonCardHeader/CardHeaderCommon";
import { MyWallet, TotalDispatch, Monthly, Weekly, Yearly } from "../../../utils/Constant";
import { H4, Image } from "../../../AbstractElements";
import { dynamicImage } from "../../../Service";
interface walletI {
  BalanceInWallet: number;
  TotalWithdrawal: number;

}
const Wallet = (props: walletI) => {
  
  return (
    <>
      <Col sm="3" md="2" xl="2" className="col-6">
        <Card className="bgWrapper income-card boxshadow pt-0">
          <CardHeaderCommon
            headClass="pb-0 cardHeaderCustom"
            title={MyWallet}
            firstItem={Weekly}
            secondItem={Monthly}
            thirdItem={Yearly}
          />
          <CardBody className="text-center manage-order">
            <Image
              src={dynamicImage("Icons/wallet-coins.png")}
              className="income-icon"
              alt="Income Icon"
            ></Image>
            <H4 className="mt-3">₹{props.walletdata.BalanceInWallet}</H4>
            <p>Commision Wallet</p>
          </CardBody>
        </Card>
      </Col>
      <Col sm="3" md="2" xl="2" className="col-6">
        <Card className="bgWrapper income-card boxshadow pt-0">
          <CardHeaderCommon
            headClass="pb-0 cardHeaderCustom"
            title={TotalDispatch}
            firstItem={Weekly}
            secondItem={Monthly}
            thirdItem={Yearly}
          />
          <CardBody className="text-center manage-order">
            <Image
              src={dynamicImage("Icons/dispatch.png")}
              className="income-icon"
              alt="Income Icon"
            ></Image>
            <H4 className="mt-3">₹{props.walletdata.TotalWithdrawal}</H4>
               <p>Total Dispatch</p>
          </CardBody>
        </Card>
      </Col>
    </>
  );
};

export default Wallet;
