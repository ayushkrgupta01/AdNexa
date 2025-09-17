import { useEffect, useRef, useState } from "react";
import "./AchieversList.scss";
import { Card, CardBody, Col } from "reactstrap";
import { Monthly, TopAchivers, Weekly, Yearly } from "../../../utils/Constant";
import CardHeaderCommon from "../../../CommonElements/CommonCardHeader/CardHeaderCommon";
import { FaTrophy } from "react-icons/fa";
import { dynamicImage } from "../../../Service";
import { decryptData } from "../../../utils/helper/Crypto";
import { useCommonService } from "../../../Service/CommonService/Commonservice";

interface Achiever {
  SrNo: number;
  RewardName: string;
  Status: string;
  Reward: string;
}

const AchieversList = () => {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [achievers, setAchievers] = useState<Achiever[]>([]);
  const [loading, setLoading] = useState(false);
  const { ApiCalling } = useCommonService();

  const [memberID, setMemberID] = useState(
    decryptData(localStorage.getItem("clientId") as string)
  );

  useEffect(() => {
    setMemberID(decryptData(localStorage.getItem("clientId") as string));
  }, []);

  useEffect(() => {
    const fetchAchievers = async () => {
      setLoading(true);
      try {
        const param = {
          procName: "GetRewardLevelTopAchievers",
          Para: JSON.stringify({ MemberId: memberID }),
        };

        const res = await ApiCalling(param);

        if (Array.isArray(res) && res.length > 0) {
          // if backend returns SrNo properly use it, else assign index+1
          const data = res.map((item, index) => ({
            ...item,
            SrNo: item.SrNo ?? index + 1,
          }));
          setAchievers(data);
        } else {
          setAchievers([]);
        }
      } catch (err) {
        console.error("Error fetching achievers:", err);
        setAchievers([]);
      } finally {
        setLoading(false);
      }
    };

    if (memberID) {
      fetchAchievers();
    }
  }, [memberID]);

  // Auto-scroll effect
  useEffect(() => {
    if (!achievers.length) return;

    const list = bodyRef.current;
    let scrollInterval: NodeJS.Timeout;

    if (list) {
      list.innerHTML += list.innerHTML;
    }

    const startScroll = () => {
      scrollInterval = setInterval(() => {
        if (list) {
          list.scrollTop += 1;
          if (list.scrollTop >= list.scrollHeight / 2) {
            list.scrollTop = 0;
          }
        }
      }, 40);
    };

    const stopScroll = () => clearInterval(scrollInterval);

    startScroll();
    list?.addEventListener("mouseenter", stopScroll);
    list?.addEventListener("mouseleave", startScroll);

    return () => {
      stopScroll();
      list?.removeEventListener("mouseenter", stopScroll);
      list?.removeEventListener("mouseleave", startScroll);
    };
  }, [achievers]);

  return (
    <Col sm="12" md="8" xl="8">
      <Card className="notification-card text-center boxshadow">
        <CardHeaderCommon
          headClass="pb-0 cardHeaderCustom"
          title={TopAchivers}
          firstItem={Weekly}
          secondItem={Monthly}
          thirdItem={Yearly}
        />
        <CardBody className="text-center p-0">
          <div className="achievers-card">
            <div className="achievers-table">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Profile</th>
                    <th>Reward Name</th>
                    <th>Status</th>
                    <th>Reward</th>
                  </tr>
                </thead>
              </table>
              <div className="achievers-body" ref={bodyRef}>
                <table>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={5}>Loading...</td>
                      </tr>
                    ) : achievers.length > 0 ? (
                      [...achievers].reverse().map((achiever, index) => (
                        <tr key={index}>
                          <td className="rank">
                            <FaTrophy
                              color={
                                index === 0
                                  ? "gold"
                                  : index === 1
                                  ? "silver"
                                  : index === 2
                                  ? "#cd7f32"
                                  : "#999"
                              }
                            />
                            {index + 1}
                          </td>
                          <td>
                            <img
                              src={dynamicImage("default_user2.png")}
                              alt="Achiever"
                              className="profile-img"
                            />
                          </td>
                          <td>{achiever.RewardName}</td>
                          <td
                            dangerouslySetInnerHTML={{
                              __html: achiever.Status,
                            }}
                          />
                          <td>{achiever.Reward}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5}>No Achievers Found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AchieversList;
