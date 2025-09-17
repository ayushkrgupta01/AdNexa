import {
  Card,
  CardBody,
  CardFooter,
  Col,
  Row,
  Label,
  FormGroup,
} from "reactstrap";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { Btn } from "../../AbstractElements";
import { useSweetAlert } from "../../Context/SweetAlertContext";
import { RegistrationService } from "../../Service/Registration/RegistrationService";
import { RegisterValidSchema } from "../../Forms/FormsVailidationSchema";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const RegistrationTabs = () => {
  const { registerUser, checkUser, loading } = RegistrationService();
  const { ShowSuccessAlert, showAlert } = useSweetAlert();
  const [isSponsorValid, setIsSponsorValid] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const defaultInitialValues = {
    SponsorUserName: "",
    SponsorName: "",
    PIN: "",
    FirstName: "",
    Gender: "",
    MobileNo: "",
    EmailId: "",
    Password: "",
    ConfirmPassword: "",
    AcceptTerms: false,
  };

  const [initialValues, setInitialValues] = useState(defaultInitialValues);

  useEffect(() => {
    const sponsorId =
      localStorage.getItem("UserName") || localStorage.getItem("UID") || "";
    const sponsorName = localStorage.getItem("MemberName") || "";

    const pinFromState = location.state?.pin;
    const pinFromStorage = localStorage.getItem("selectedPin");

    setInitialValues((prev) => ({
      ...prev,

      SponsorUserName: sponsorId,
      SponsorName: sponsorName,
      PIN: pinFromState || pinFromStorage || "",
    }));
  }, [location.state]);

  const checkSponsor = async (
    sponsorId: string,
    setFieldValue: any,
    setIsSponsorValid: any
  ) => {
    if (!sponsorId.trim()) return;

    try {
      const param = {
        UserName: sponsorId, // 👈 matches your SP
      };

      const obj = {
        procName: "CheckSponsor", // 👈 should match your API route mapping to USP_CheckSponsor
        Para: JSON.stringify(param),
      };

      const res = await checkUser(obj);

      if (res && res.length > 0) {
        const data = res[0];
        if (data.StatusCode === 1) {
          // valid sponsor
          setFieldValue("SponsorName", data.Name);
          setIsSponsorValid(true);
        } else {
          // invalid sponsor
          setFieldValue("SponsorName", data.Msg);
          setIsSponsorValid(false);
        }
      } else {
        setFieldValue("SponsorName", "No record found");
        setIsSponsorValid(false);
      }
    } catch (err) {
      console.error("Error checking sponsor", err);
      setFieldValue("SponsorName", "Error fetching sponsor");
      setIsSponsorValid(false);
    }
  };

  const handleSubmit = async (values: typeof defaultInitialValues) => {
    const { ConfirmPassword, SponsorName, AcceptTerms, ...payload } = values;

    try {
      const resArr = await registerUser(payload);
      const res = Array.isArray(resArr) ? resArr[0] : resArr;
      console.log(payload);
      

      if (res?.StatusCode == 1) {
        ShowSuccessAlert(res.Msg);
        navigate(`${import.meta.env.BASE_URL}/thankyouregister`, {
          state: {
            userName: res.Name,
            userId: res.UserId,
            password: res.Password,
          },
        });
      } else {
        showAlert("Oops!", res?.Msg || "Registration Failed");
      }
    } catch (error) {
      showAlert("Error", "An unexpected error occurred. Please try again.");
      console.error(error);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={RegisterValidSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, setFieldValue }) => (
        <Form>
          <Card className="shadow-none">
            <CardBody>
              <Row>
                <Col sm="6" md="6">
                  <FormGroup>
                    <Label>Sponsor Id *</Label>
                    <Field
                      type="text"
                      name="SponsorUserName"
                      className="form-control"
                      placeholder="Enter Sponsor Id"
                      onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) =>
                        checkSponsor(
                          (e.target as HTMLInputElement).value,
                          setFieldValue,
                          setIsSponsorValid
                        )
                      }
                    />
                    <ErrorMessage
                      name="SponsorUserName"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>
                </Col>

                <Col sm="6" md="6">
                  <FormGroup>
                    <Label>Sponsor Name *</Label>
                    <Field
                      type="text"
                      name="SponsorName"
                      className="form-control"
                      disabled
                    />
                  </FormGroup>
                </Col>

                <Col sm="6" md="6">
                  <FormGroup>
                    <Label>PIN *</Label>
                    <Field
                      type="text"
                      name="PIN"
                      className="form-control"
                      placeholder="Enter PIN"
                    />
                    <ErrorMessage
                      name="PIN"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>
                </Col>

                <Col sm="6" md="6">
                  <FormGroup>
                    <Label>Full Name *</Label>
                    <Field
                      type="text"
                      name="FirstName"
                      className="form-control"
                      placeholder="Enter Full Name"
                    />
                    <ErrorMessage
                      name="FirstName"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>
                </Col>

                <Col sm="6" md="6">
                  <FormGroup>
                    <Label>Mobile Number *</Label>
                    <Field
                      type="text"
                      name="MobileNo"
                      className="form-control"
                      placeholder="Enter Mobile Number"
                    />
                    <ErrorMessage
                      name="MobileNo"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>
                </Col>
                <Col sm="6" md="6">
                  <FormGroup>
                  <Label>Gender *</Label>
                    <Field
                      type="select"
                      as="select"
                      name="Gender"
                      className="btn-square form-select form-control"
                    >
                      <option value="">{"Select Gender"}</option>
                      <option value="Male">{"Male"}</option>
                      <option value="Female">{"Female"}</option>
                      {/* <option value="Other">{"Other"}</option> */}
                    </Field>
                    <ErrorMessage
                      name="Gender"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>
                </Col>

                <Col sm="6" md="6">
                  <FormGroup>
                    <Label>Email Id</Label>
                    <Field
                      type="email"
                      name="EmailId"
                      className="form-control"
                      placeholder="Enter Email"
                    />
                  </FormGroup>
                </Col>

                <Col sm="6" md="6">
                  <FormGroup>
                    <Label>Password *</Label>
                    <Field
                      type="password"
                      name="Password"
                      className="form-control"
                      placeholder="Enter Password"
                    />
                    <ErrorMessage
                      name="Password"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>
                </Col>

                <Col sm="6" md="6">
                  <FormGroup>
                    <Label>Confirm Password *</Label>
                    <Field
                      type="password"
                      name="ConfirmPassword"
                      className="form-control"
                      placeholder="Re-enter Password"
                    />
                    <ErrorMessage
                      name="ConfirmPassword"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>
                </Col>
                <Col sm="12">
                  <FormGroup check>
                    <Label check>
                      <Field
                        type="checkbox"
                        name="AcceptTerms"
                        className="me-2"
                      />
                      I agree to the Terms & Conditions of Sukanya Swastik Care.
                    </Label>
                    <ErrorMessage
                      name="AcceptTerms"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>
                </Col>
              </Row>
            </CardBody>

            <CardFooter className="text-end">
              <Btn
                color="primary"
                type="submit"
                disabled={isSubmitting || loading || !isSponsorValid}
              >
                Register
                {loading && (
                  <div
                    className="spinner-border spinner-border-sm text-dark ms-2"
                    role="status"
                  >
                    <span className="sr-only">Loading...</span>
                  </div>
                )}
              </Btn>
            </CardFooter>
          </Card>
        </Form>
      )}
    </Formik>
  );
};

export default RegistrationTabs;
