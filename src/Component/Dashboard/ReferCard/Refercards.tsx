import { Card, CardBody, Col, Input } from "reactstrap";
import { H4, H6, Image } from "../../../AbstractElements";
import { toast } from "react-toastify";

const CopyCallBack = (t: any, r: any) => {
  if (r == true) {
    toast.success("Copied");
  }
};

const Refercards = (props: any) => {
  const { cardData } = props;
  console.log(cardData);
  return (
    <>
      {cardData.map((itm: any) => (
        <div className="totalBal" key={itm?.id}>
            <Image src={itm.img} className="copy-icon" alt="Copy Icon"></Image>
          <div className="referblock">
            <span className="ValueData">₹{itm?.value}</span>
            <H6 className="mt-0">{itm?.title}</H6>
          </div>
        </div>
      ))}
    </>
  );
};

export default Refercards;
